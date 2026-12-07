const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {JSDOM}=require('./dom/node_modules/jsdom');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(saved) {
 const dom=new JSDOM(html.replace(/<script>[\s\S]*?<\/script>/g,''),{url:'http://127.0.0.1:4312/',runScripts:'outside-only'});
 const w=dom.window,calls=[];
 if(saved!==undefined)w.localStorage.rigwatch=saved;
 w.fetch=async()=>{calls.push('network');throw Error('Network forbidden in test')};
 w.confirm=()=>false;w.alert=()=>{};w.scrollTo=()=>{};
 w.eval(source);
 return {dom,w,calls};
}
test('home renders offline; core navigation returns home without losing saved preferences',()=>{
 const h=setup(JSON.stringify({handle:'Road Test',friends:['Example'],reports:[],messages:{}}));
 try {
  assert.match(h.w.document.querySelector('main').textContent,/Road Test/);
  for(const page of ['Digital CB','Driver Network','Sleeper Mode','My Rig','RoadWatch','Fuel Finder','ParkWatch']) {
   h.w.show(page);assert.match(h.w.document.querySelector('main').textContent,new RegExp(page));
   h.w.show('Home');assert.equal(h.w.document.getElementById('rwHome').hidden,true);
  }
  assert.equal(JSON.parse(h.w.localStorage.rigwatch).handle,'Road Test');
  assert.deepEqual(h.calls,[]);
 }finally{h.dom.window.close()}
});
test('malformed saved profile recovers; profile names are rendered as text',()=>{
 for(const saved of ['{broken',JSON.stringify({handle:'<img src=x onerror=alert(1)>',friends:[],reports:[],messages:{}})]) {
  const h=setup(saved);
  try{assert.equal(h.w.document.querySelector('main img'),null);assert.match(h.w.document.querySelector('main').textContent,/Welcome/);assert.deepEqual(h.calls,[])}finally{h.dom.window.close()}
 }
});
test('local CB message persists in localStorage and has no server request',()=>{
 const h=setup();try {
  h.w.show('Digital CB');h.w.document.getElementById('msg').value='Workshop offline test';h.w.send();
  assert.match(h.w.document.getElementById('messages').textContent,/Workshop offline test/);
  assert.match(h.w.localStorage.rigwatch,/Workshop offline test/);assert.deepEqual(h.calls,[]);
 }finally{h.dom.window.close()}
});
