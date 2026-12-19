const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const nodes=new Map();const events={};
const stub=()=>({innerHTML:'',textContent:'',style:{},classList:{add(){},remove(){}},focus(){},setAttribute(){},querySelector(){return stub()}});
const document={documentElement:{className:''},querySelector(s){if(!nodes.has(s))nodes.set(s,stub());return nodes.get(s)},addEventListener(n,f){events[n]=f}};
const vibrations=[],voices=[];const synth={cancel(){},resume(){},pause(){},getVoices(){return []},speak(u){voices.push(u.text)}};const ctx=vm.createContext({navigator:{vibrate:p=>{vibrations.push(p);return true}},window:{scrollTo(){},speechSynthesis:synth},speechSynthesis:synth,SpeechSynthesisUtterance:class{constructor(t){this.text=t}},document,localStorage:{getItem(){return null},setItem(){}},MutationObserver:class{observe(){}},structuredClone,console,setTimeout:()=>1,clearTimeout(){},Date,FormData:class{constructor(f){this.x=f.values||{}}get(k){return this.x[k]}has(k){return k in this.x}},confirm:()=>true});
vm.runInContext(fs.readFileSync(__dirname+'/icons.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(__dirname+'/seed.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx);
const run=code=>vm.runInContext(code,ctx);
const form=(id,classes,values)=>({id,dataset:{id:'M01'},values,matches:()=>true,classList:{contains:s=>classes.includes(s)}});
async function submit(f){await events.submit({target:f,preventDefault(){}})}
(async()=>{
const staffForbidden=/data-action="(?:assistant|go:access|go:haptic|speakhome|testvoice|speakpanel|readpart|readsummary|visualdesc|pause|resume|stop|mic|cmd:[^"]*|remind:[^"]*|haptictry:[^"]*)"/;
for(const r of ['student','lecturer','volunteer','uld']){
 run('changeRole('+JSON.stringify(r)+')');
 const pages=run('menu().map(x=>x[0])');
 for(const p of [...pages,'reader']){
   run('page='+JSON.stringify(p)+';render()');const html=nodes.get('#app').innerHTML;
   assert(html.includes('id="pagetitle"'));
   assert(html.includes('Basolang National Essay Competition 2026'));
   assert(html.includes('assets/akademi-basolang.webp'));
   assert(html.includes('assets/aksarela-logo.webp'));
   assert(html.includes('alt="AKSARELA, Accessible Learning Ecosystem"'));
   if(p==='home'){
     assert(html.includes('assets/aksarela-hero.webp'));
     assert(html.includes('assets/aksarela-notice-'+(r==='student'?'student':'staff')+'.webp'));
     assert(html.includes(r==='student'?'Navigasi audio mahasiswa disabilitas netra':'Informasi penggunaan'));
     assert(!html.includes('assets/aksarela-notice-'+(r==='student'?'staff':'student')+'.webp'));
   }
   if(r==='student'&&p==='settings'){
     for(const value of ['Dimas Pratama','24040444','S1 Sosiologi','Fakultas Ilmu Sosial dan Ilmu Politik','Universitas Riau','dimaspratama@gmail.com'])assert(html.includes(value),value);
   }
   if(r==='lecturer')assert(html.includes('Robi Armilus'));
   assert(html.includes('Mahasiswa Disabilitas Netra'));
   if(r!=='student'){assert(!staffForbidden.test(html),r+' '+p+' '+html.match(staffForbidden));assert(!html.includes('id="voiceform"'));assert(!html.includes('class="audio-panel"'));}
 }
 if(r!=='student'){
   const n=voices.length;let v=vibrations.length;
   run("say('uji');action('speakhome');action('assistant');action('testvoice');action('mic');feedback('select',true);go('access');go('haptic')");
   assert.equal(voices.length,n);assert.equal(vibrations.length,v);assert(!run('panel'));assert(!run('menu().some(x=>x[0]==="access"||x[0]==="haptic")'));assert(run('menu().some(x=>x[0]==="profile")'));
 }
}
run("role='student';page='settings';render()");
for(const value of ['Dimas Pratama','24040444','S1 Sosiologi','Fakultas Ilmu Sosial dan Ilmu Politik','Universitas Riau','dimaspratama@gmail.com'])assert(nodes.get('#app').innerHTML.includes(value),value);
console.log('PASS final logo, hero, role-specific notices, lecturer name and student profile');
console.log('PASS render all menus and reader for all roles; competition mark; student label; staff absence of audio controls, assistant, accessibility & haptic; profile replacement; staff speech/vibration guard (DOM stub)');
assert.equal(run('catalog.length'),48);assert.equal(run('new Set(catalog.map(d=>d.course)).size'),6);
console.log('PASS 48 materials across 6 courses');
run("role='student'; action('requestdoc:'+word.id)");
assert(nodes.get('#app').innerHTML.includes('Konfirmasi pengajuan'));
run("action('confirmrequest:'+word.id)");assert.equal(run('doc(word.id).request'),true);
const before=run('logs.length');run("action('confirmrequest:'+word.id)");assert.equal(run('logs.length'),before);
console.log('PASS no-input assistance request and duplicate prevention');
run("role='student';page='home';prefs.haptic=true;render()");
assert(!nodes.get('#app').innerHTML.includes('Aktifkan mode audio'));
assert(!run('access()').includes('Mode navigasi'));assert(nodes.get('#app').innerHTML.includes('Navigasi audio mahasiswa disabilitas netra'));assert(!run('scan()').includes('Pemeriksaan teks bukan sertifikasi aksesibilitas WCAG'));
function element(text,{action,tag='SPAN',label=null}={}){
 const isControl=!!action||['BUTTON','SELECT','INPUT','TEXTAREA'].includes(tag);
 const el={tagName:tag,textContent:text,dataset:action?{action}:{},getAttribute(k){return k==='aria-label'?label:null},matches(s){return s==='select,input,textarea'?['SELECT','INPUT','TEXTAREA'].includes(tag):s==='[aria-label],img[alt]'?!!label:isControl},classList:{add(){},remove(){}},closest(s){if(s==='#app')return this;if(s.includes('#app')||s==='.skip,#toast')return this;if(s==='label')return null;if(s===run('controlSelector'))return isControl?this:null;if(s===run('readingSelector'))return this;return null}};
 return el;
}
function tap(el,detail=1){let prevented=false;events.click({target:el,detail,preventDefault(){prevented=true},stopImmediatePropagation(){}});return prevented}
const title=element('Beranda',{tag:'H1'}),count=element('48'),body=element('Materi siap diakses'),control=element('Mata Kuliah',{action:'go:courses',tag:'BUTTON'}),iconControl=element('',{action:'go:notifications',tag:'BUTTON',label:'Notifikasi'});
tap(title);assert.equal(voices.at(-1),'Beranda');
tap(count);assert.equal(voices.at(-1),'48');
tap(body);assert.equal(voices.at(-1),'Materi siap diakses');
tap(control);assert.equal(run('page'),'home');assert.equal(voices.at(-1),'Mata Kuliah');assert.deepEqual(Array.from(vibrations.at(-1)),[80]);
tap(title);tap(control);assert.equal(run('page'),'home');
tap(control);assert.equal(run('page'),'courses');assert.deepEqual(Array.from(vibrations.at(-1)),[100,100,100]);
tap(iconControl);assert.equal(voices.at(-1),'Notifikasi');assert.equal(run('page'),'courses');
tap(iconControl,0);assert.equal(run('page'),'notifications');
for(const r of ['lecturer','volunteer','uld']){
 run('changeRole('+JSON.stringify(r)+')');const n=voices.length;tap(title);assert.equal(voices.length,n);
 tap(element('Notifikasi',{action:'go:notifications',tag:'BUTTON'}));assert.equal(run('page'),'notifications');assert.equal(voices.length,n);
}
run("changeRole('student');page='home';render()");
const sel=element('Mahasiswa Dosen',{tag:'SELECT'});sel.selectedOptions=[{textContent:'Mahasiswa Disabilitas Netra'}];sel.labels=[{textContent:'Pilih peran'}];
let prevented=false;events.pointerdown({target:sel,preventDefault(){prevented=true}});assert.equal(prevented,true);events.pointerup({target:sel});assert.equal(voices.at(-1),'Pilih peran. Mahasiswa Disabilitas Netra');assert.equal(tap(sel),true);
prevented=false;events.pointerdown({target:sel,preventDefault(){prevented=true}});assert.equal(prevented,false);assert.equal(tap(sel),false);
console.log('PASS fixed student audio, title/number/body/icon speech, two-tap, keyboard activation, staff single-tap, native control first-tap guard (DOM stub)');
for(const k of ['notice','error','warning','ready']){run('feedback('+JSON.stringify(k)+')');assert.deepEqual(Array.from(vibrations.at(-1)),Array.from(run('PATTERNS['+JSON.stringify(k)+']')))}
run("prefs.haptic=false");const cnt=vibrations.length;run("feedback('notice')");assert.equal(vibrations.length,cnt);
console.log('PASS all six haptic pattern requests with stub');
run("role='student';action('open:M02');action('nextpart')");assert.equal(run("getPosition(doc('M02'))"),1);
run("action('prevpart')");assert.equal(run("getPosition(doc('M02'))"),0);
console.log('PASS segmented reader position and resume state');
run("role='uld'; action('prioritize:M01')");assert.equal(run("doc('M01').stage"),1);
await submit(form('', ['matchform'], {volunteer:'Nadia Putri'}));assert.equal(run("doc('M01').stage"),2);
run("role='volunteer'");
await submit(form('', ['adaptform'], {text:'Materi uji terstruktur'}));assert.equal(run("doc('M01').stage"),3);
run("role='uld'");run("action('revise:M01')");assert.equal(run("doc('M01').stage"),4);
run("role='volunteer'");await submit(form('', ['adaptform'], {text:'Materi uji terstruktur final'}));assert.equal(run("doc('M01').stage"),3);
run("role='uld'");await submit(form('', ['verifyform'], {structure:'on',content:'on',visual:'on'}));assert.equal(run("doc('M01').stage"),5);
run("role='student'; action('open:M01')");assert(nodes.get('#app').innerHTML.includes('Materi uji terstruktur final'));
console.log('PASS priority → match → adapt → revision → re-adapt → verify → reader');
run("role='student'; action('prioritize:M03')");assert.equal(run("doc('M03').stage"),1);
console.log('PASS role guard priority');
run("role='student'; action('reset')");assert.equal(run("doc('M01').stage"),0);
console.log('PASS reset; priority score M01='+run("score(doc('M01'))"));
})().catch(e=>{console.error(e);process.exitCode=1});
