const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {JSDOM}=require('./dom/node_modules/jsdom');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(saved={}){
 const dom=new JSDOM(html.replace(/<script>[\s\S]*?<\/script>/g,''),{url:'http://127.0.0.1:4312/',runScripts:'outside-only'}),w=dom.window,calls=[],downloads=[];
 for(const [key,value] of Object.entries(saved))w.localStorage.setItem(key,value);
 w.fetch=async()=>{calls.push('network');throw Error('Network forbidden')};w.scrollTo=()=>{};w.confirm=()=>true;w.alert=()=>{};
 w.Blob=Blob;w.URL.createObjectURL=blob=>{downloads.push(blob);return 'blob:backup-test'};w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
 w.eval(source);w.show('Phone Backup');return {dom,w,calls,downloads,close:()=>w.close()};
}
function snapshot(w){return JSON.parse(w.phoneBackupText());}
async function choose(w,text){await w.choosePhoneBackup({files:[{size:Buffer.byteLength(text),text:async()=>text}],value:'test.json'});}
test('phone backup round trip retains profile, messages, reports and directories without touching another app',async()=>{
 const first=setup({'rigwatch':JSON.stringify({handle:'Test Driver',friends:['Example'],sleep:true,messages:{'Channel 19':['Example: hello']},reports:[{page:'RoadWatch',place:'Test exit',kind:'Road hazard',detail:'Synthetic',time:'test time'}]}),'rw-offline-fuel':JSON.stringify([{name:'Example fuel',lat:40,lon:-76,brand:'Example'}]),'rw-federal-parking':JSON.stringify([{name:'Example parking',lat:41,lon:-77,spots:12}])});
 const second=setup({'firebase:authUser:other-app':'private account','rw-map-example':'cached map'});
 try{
  const text=first.w.phoneBackupText();await choose(second.w,text);
  assert.equal(second.w.document.getElementById('rwRestoreBackup').disabled,false);
  assert.match(second.w.document.getElementById('rwBackupPreview').textContent,/1 friends, 1 messages, 1 reports, 1 fuel locations and 1 parking/);
  second.w.restorePhoneBackup();
  assert.deepEqual(snapshot(second.w).data,JSON.parse(text).data);
  assert.equal(second.w.localStorage.getItem('firebase:authUser:other-app'),'private account');
  assert.equal(second.w.localStorage.getItem('rw-map-example'),'cached map');
  second.w.show('Home');assert.match(second.w.document.querySelector('main').textContent,/Test Driver/);
  second.w.show('Digital CB');assert.match(second.w.document.getElementById('messages').textContent,/Example: hello/);
  assert.deepEqual(first.calls,[]);assert.deepEqual(second.calls,[]);
 }finally{first.close();second.close()}
});
test('invalid, foreign, malformed and prototype-polluting files cannot change saved data',async()=>{
 const h=setup({'rigwatch':JSON.stringify({handle:'Keep this profile'})});
 try{
  const good=snapshot(h.w),before=h.w.localStorage.getItem('rigwatch');
  const bad=[];
  bad.push('{broken');bad.push(JSON.stringify({...good,app:'Stickyfrog'}));bad.push(JSON.stringify({...good,format:99}));
  bad.push(JSON.stringify({...good,data:{...good.data,'firebase:authUser:other-app':'attacker'}}));
  bad.push(JSON.stringify({...good,data:{...good.data,rigwatch:JSON.stringify({handle:'Bad',friends:{},messages:{},reports:[]})}}));
  bad.push(JSON.stringify({...good,data:{...good.data,'rw-offline-fuel':JSON.stringify([{name:'bad',lat:400,lon:0}])}}));
  bad.push(JSON.stringify(good).replace('"app":"RigWatch"','"__proto__":{"polluted":true},"app":"RigWatch"'));
  for(const text of bad){await choose(h.w,text);h.w.restorePhoneBackup();assert.equal(h.w.localStorage.getItem('rigwatch'),before);assert.equal(h.w.document.getElementById('rwRestoreBackup').disabled,true);}
  assert.equal({}.polluted,undefined);assert.deepEqual(h.calls,[]);
 }finally{h.close()}
});
test('canceling restore leaves current state and all saved values intact',async()=>{
 const h=setup();try{
  const selected=snapshot(h.w);const p=JSON.parse(selected.data.rigwatch);p.handle='Different';selected.data.rigwatch=JSON.stringify(p);
  const before=h.w.phoneBackupText();await choose(h.w,JSON.stringify(selected));h.w.confirm=()=>false;h.w.restorePhoneBackup();
  assert.deepEqual(snapshot(h.w).data,JSON.parse(before).data);assert.match(h.w.document.getElementById('rwBackupStatus').textContent,/canceled/);
 }finally{h.close()}
});
test('partial quota failure rolls back all three values and keeps the in-memory profile',async()=>{
 const oldFuel=JSON.stringify([{name:'Old fuel',lat:10,lon:20}]);
 const h=setup({'rigwatch':JSON.stringify({handle:'Original'}),'rw-offline-fuel':oldFuel,'rw-federal-parking':'[]','firebase:session':'untouched'});
 try{
  const chosen=snapshot(h.w);const p=JSON.parse(chosen.data.rigwatch);p.handle='Replacement';chosen.data.rigwatch=JSON.stringify(p);
  chosen.data['rw-offline-fuel']=JSON.stringify([{name:'New fuel',lat:30,lon:40}]);
  const before=Object.fromEntries(Object.keys(chosen.data).map(k=>[k,h.w.localStorage.getItem(k)]));await choose(h.w,JSON.stringify(chosen));
  const proto=h.w.Storage.prototype,original=proto.setItem;let injected=false;
  proto.setItem=function(key,value){if(key==='rw-offline-fuel'&&!injected){injected=true;throw new h.w.DOMException('Full','QuotaExceededError')}return original.call(this,key,value)};
  h.w.restorePhoneBackup();proto.setItem=original;
  assert.equal(injected,true);for(const [key,value] of Object.entries(before))assert.equal(h.w.localStorage.getItem(key),value);
  assert.equal(h.w.localStorage.getItem('firebase:session'),'untouched');
  assert.equal(JSON.parse(snapshot(h.w).data.rigwatch).handle,'Original');
  assert.match(h.w.document.getElementById('rwBackupStatus').textContent,/previous saved data was kept/);
 }finally{h.close()}
});
test('download produces a portable JSON backup and reports a request rather than a completed save',async()=>{
 const h=setup();try{
  h.w.downloadPhoneBackup();assert.equal(h.downloads.length,1);
  const text=await h.downloads[0].text();assert.equal(JSON.parse(text).app,'RigWatch');
  assert.deepEqual(Object.keys(JSON.parse(text).data).sort(),['rigwatch','rw-federal-parking','rw-offline-fuel'].sort());
  assert.match(h.w.document.getElementById('rwBackupStatus').textContent,/download requested/);assert.deepEqual(h.calls,[]);
 }finally{h.close()}
});
test('a stale file read cannot replace the file chosen more recently',async()=>{
 const h=setup();try{
  const a=snapshot(h.w),b=snapshot(h.w);let finish;
  const pa=JSON.parse(a.data.rigwatch);pa.handle='Older choice';a.data.rigwatch=JSON.stringify(pa);
  const pb=JSON.parse(b.data.rigwatch);pb.handle='Latest choice';b.data.rigwatch=JSON.stringify(pb);
  const waiting=h.w.choosePhoneBackup({files:[{size:100,text:()=>new Promise(resolve=>finish=resolve)}],value:'old'});
  await choose(h.w,JSON.stringify(b));finish(JSON.stringify(a));await waiting;h.w.restorePhoneBackup();
  assert.equal(JSON.parse(snapshot(h.w).data.rigwatch).handle,'Latest choice');
 }finally{h.close()}
});
test('oversized files are refused before reading or changing saved data',async()=>{
 const h=setup();try{
  let read=false;const before=snapshot(h.w).data;
  await h.w.choosePhoneBackup({files:[{size:13*1024*1024,text:async()=>{read=true;return '{}'}}],value:'large'});
  assert.equal(read,false);assert.deepEqual(snapshot(h.w).data,before);assert.equal(h.w.document.getElementById('rwRestoreBackup').disabled,true);
 }finally{h.close()}
});
