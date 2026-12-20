// Chạy bằng Node.js trong thư mục ứng dụng. Không cần cài thư viện.
const fs=require('node:fs'),vm=require('node:vm'),check=require('node:assert/strict');
const get=file=>fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
const put=(name,text)=>fs.writeFileSync(name,text,'utf8');
const strokes=JSON.parse(get('strokes.json'));
put('Strokes.js','window.strokeData='+get('strokes.json')+';');
const ctx=vm.createContext({window:{},btoa});
for(const file of ['data.js','data2.js','Ink.js','Pedagogy.js','PedagogyV2.js','ContentPro.js','SpeechCoach.js','Lessons.js','Guide.js','Course.js'])vm.runInContext(get(file),ctx);
const {course,HSKDATA:D,Ink,HSKPedagogy:Ped,HSKPedagogyV2:Ped2,HSKPro:Pro,HSKSpeechCoach:SC}=ctx.window;
ctx.window.strokeData=strokes;
// Đối chiếu hướng dẫn với bộ phân tích âm tiết và lịch học mà ứng dụng sử dụng.
const src=get('index.html'),guide=ctx.window.HSKGuide,X=ctx.window.HSKDATA2;
for(const item of Ped.EXTRA_GRAMMAR){D.grammar.push(item.g);X.GX.push(item.gx)}
D.sentences.push(...Ped.EXTRA_SENTENCES);
D.qa.push(...Ped.EXTRA_QA);
if(Pro && Pro.EXTRA_LONG_DIALOGUES)D.dialogues.push(...Pro.EXTRA_LONG_DIALOGUES);
const api=new Function('X',src.slice(src.indexOf('const TONES ='),src.indexOf('const PYC ='))+src.slice(src.indexOf('const INI ='),src.indexOf('function markTone('))+';return {segWord,parseSyl,baseCh,RE_TOK,RE_L,sayBtn:()=>""}')(X);
const days = new Function('D','byId','MODES',src.slice(src.indexOf('const TOP ='),src.indexOf('const WEEKS ='))+';return PLAN56')(D,Object.fromEntries(D.words.map(w=>[w.id,w])),[]);
check.equal(days.length,56);
for(const w of D.words){
 check(!/undefined|NaN/.test(guide.wordGuide(w,api)),w.h);
 check(guide.wordPath(w,days).includes('data-jump="d'),w.h);
}
const all=[...D.words.map(w=>[w.h,w.p]),...course.flatMap(b=>[b.reading,b.model,...b.l.map(a=>a.slice(1))]),...D.grammar.flatMap(g=>g.ex),...D.sentences.map(s=>[s.z,s.p]),...D.qa.flatMap(q=>[[q.q,q.qp],[q.a,q.ap]]),...X.EXTRA,...Ped.PIC_BANK.map(x=>[x.z,x.p]),...Ped.STAR_BANK.flatMap(x=>[[x.s,x.sp],[x.star,x.starp]]),...Ped.READERS.flatMap(r=>r.lines.map(l=>[l[0],l[1]])),...Ped2.WORD_BANK_BLOCKS.flatMap(b=>b.items.map(it=>[it.full,it.fp])),...Ped2.HSK30_BRIDGE.flatMap(w=>[[w.h,w.p],[w.ez,w.ep]]),...Pro.EXTRA_LONG_DIALOGUES.flatMap(d=>d.l.map(l=>[l[1],l[2]])),...Pro.TRANSLATION_TASKS.map(t=>[t.zh,t.py]),...Pro.SANDHI_SENTENCES.map(s=>[s.z,s.py]),...Pro.SURVIVAL_PHRASES.flatMap(c=>c.items.map(it=>[it[0],it[1]]))];
for(const [z,p] of all){
 const bits=guide.segment(p,api);
 check.equal(bits.length+bits.filter(x=>x.r).length,z.replace(/[^\p{Script=Han}]/gu,'').length,z+' | '+p);
 check(bits.every(x=>x.vowel && (x.onset==='∅'||guide.initials[x.onset])),z+' '+p);
}
check.equal(Ped.CULTURE_NOTES.length,24);
check(Ped.MINIMAL_PAIRS.length>=5);
check(Ped.CONFUSABLE_CHARS.length>=16);
check(Ped.POLYPHONES.length>=8);
check.equal(Ped.READERS.length,36);
check.equal(Ped.PIC_BANK.length,48);
check(Ped.LISTEN_DIALOG_BANK.length>=52 && Ped.STAR_BANK.length>=45 && Ped2.WORD_BANK_BLOCKS.length>=12,'Expanded mock banks');
check(Pro.PHONETIC_FAMILIES.length===20 && Pro.TRANSLATION_TASKS.length===36 && Pro.SURVIVAL_PHRASES.length===8 && Pro.FREE_TALK_SCENES.length===10,'ContentPro G2-G3 datasets');
const extraPacks=Pro.buildExtraWordPacks(D,course);
const cov=new Set(course.flatMap(b=>b.words));
for(const arr of Object.values(extraPacks))for(const w of arr)cov.add(w.h);
check.equal(cov.size,D.words.length,'100% 307/307 word coverage in weekly path');
for(let gi=0;gi<D.grammar.length;gi++)check(Pro.buildGrammarDrill(gi,D,X).length>=5,'Grammar drill '+gi);
const rdCheck=Pro.computeReadiness({srs:{},gram:{},gramDrill:{},wr:{},tests:[]},D,Ped);
check(rdCheck.hsk1.pillars.length===6 && rdCheck.hsk2.pillars.length===6,'6-pillar readiness');
check(Object.keys(strokes).every(ch=>Ped.MNEMONICS[ch]),'Missing character mnemonic');
check(Ped2.MOUTH_SVG.length===6 && Ped2.WORD_BANK_BLOCKS.length>=4 && Ped2.PLACEMENT_QS.length===10);
check(Ped2.BEGINNER_GUIDE && Ped2.BEGINNER_GUIDE.pillars.length===4 && Ped2.WEEK_GUIDES.length===8 && Ped2.WEEK1_WHY.length===7,'Missing beginner guide data');
check.equal(guide.topics.length,21);
check.equal(guide.grammarTips.length,D.grammar.length);
for(const i of D.grammar.keys())check(guide.grammarCard(i,false,days).includes('data-jump="d'),D.grammar[i].t);
check.equal(guide.composition.length,X.RADS.length);
for(const [i,r] of X.RADS.entries())for(const ch of r[3].split(' ')){
 check(guide.findExample(ch,D),ch);
 check(guide.field(i,ch,strokes).includes('var(--red)'),ch);
}
console.log({pronunciations:all.length,days:days.length,grammar:D.grammar.length,concepts:guide.topics.length,components:X.RADS.length});
const medianPaths=Object.values(strokes).flatMap(ch=>ch.medians);
for(const m of medianPaths){
  check(Ink.matches(m,m));
  check(!Ink.matches([...m].reverse(),m));
}
for(const word of D.words)for(const ch of word.h)if(/\p{Script=Han}/u.test(ch))check(strokes[ch],ch);
for(const lv of [1,2])check.equal(course.filter(b=>b.lv===lv).length,12);
for(const b of course){
  check.equal(b.l.length,4);check.equal(b.model.length,3);check.equal(b.reading.length,8);
  check.equal(new Set(b.reading.slice(4,7)).size,3);
  check.equal(new Set(b.words).size,6);check.equal(b.opts.length,3);
  check.equal(b.parts.length,b.gloss.length);
  check.equal(b.parts.join(''),b.l[b.k][1].replace(/[。？！]/g,''));
  check(D.grammar[b.g] && b.blank.includes('＿'));
  check(b.words.every(h=>D.words.some(w=>w.h===h&&w.lv<=b.lv)&&b.l.some(l=>l[1].includes(h))));
  check(b.l.every(row=>row.length===4&&row.every(Boolean)));
}
// Chạy mô phỏng luồng bài học và chấm toàn bộ câu hỏi, không dùng tiến độ thật.
const nodes=new Map();
const $=selector=>{
 if(!nodes.has(selector))nodes.set(selector,{addEventListener(type,f){this[type]=f},scrollIntoView(){},setAttribute(){}});
 return nodes.get(selector);
};
ctx.window.scrollTo=()=>{};
const S={srs:{}};
let last,app;
app=ctx.createCourse({D,S,$,$$:()=>[],save(){},goTo:()=>app.lesson(),lvOk:()=>true,py:x=>x,sayBtn:()=>'',shuffle:a=>a.slice().reverse(),renderQ:(q,el,cb)=>{last={q,cb}},addXP(){},esc:s=>s,voice:()=>false});
const hit=dataset=>$('#courseBody').click({target:{closest:()=>({dataset})}});
for(const b of course){
 app.openUnit(b.i,0);
 for(let n=0;n<6;n++){
  hit({stage:String(n)});
  check(!/undefined|NaN/.test($('#unitArea').innerHTML),b.title);
 }
 for(let j=0;j<5;j++){
  const {q,cb}=last;
  if(q.kind==='order'){check.equal(q.toks.slice().reverse().join(''),q.ans);q.right=true;cb.onOrder(true)}
  else{
   check.equal(q.opts.filter(o=>o.ok).length,1);
   check.equal(new Set(q.opts.map(o=>o.h)).size,3);
   cb.onPick(q.opts.findIndex(o=>o.ok));
  }
  hit({act:'next'});
 }
 check.equal(S.course.scores[b.i],5);
}
// Kiểm tra module chấm phát âm Cấp 1 & Cấp 2 (SpeechCoach.js)
check(SC && typeof SC.evaluateText==='function' && typeof SC.gradeWithGemini==='function','Missing SpeechCoach');
const scCtx={D,X,Guide:guide,api};
const rExact=SC.evaluateText('你好！','Nǐ hǎo!','你好',scCtx);
check.equal(rExact.score,100,'Exact match should score 100');
const rHomo=SC.evaluateText('他是老师。','Tā shì lǎoshī.','她是老师',scCtx);
check(rHomo.score>=95 && rHomo.items[0].status==='near','Homophone 他/她 should be near');
const rShS=SC.evaluateText('我是学生。','Wǒ shì xuésheng.','我四学生',scCtx);
check(rShS.items[1].status==='warn' && rShS.advice.some(a=>a.includes('sh')&&a.includes('s')),'Should detect sh/s confusion');
const rMiss=SC.evaluateText('你叫什么名字？','Nǐ jiào shénme míngzi?','你叫名字',scCtx);
check(rMiss.items.filter(x=>x.status==='miss').length===2,'Should detect 2 missing chars');
const wavSample=SC.pcmToWavBase64(new Float32Array(1600),16000);
check(wavSample.startsWith('UklGR'),'WAV base64 must start with RIFF header');
// Kiểm tra cấu hình iOS PWA (manifest, Service Worker, icons PNG)
const manifest=JSON.parse(get('manifest.webmanifest'));
check.equal(manifest.display,'standalone');
check(fs.existsSync('sw.js'),'Missing sw.js');
for(const ic of ['icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png'])check(fs.existsSync(ic),'Missing '+ic);
const css=get('Course.css').replaceAll('Lake.svg','data:image/svg+xml;base64,'+fs.readFileSync('Lake.svg').toString('base64'));
const page=get('index.html')
  .replace(/<link rel="manifest"[^>]*>\r?\n?/,'')
  .replace(/<link rel="(?:apple-touch-icon|icon)"[^>]*href="([^"]+)"[^>]*>/g,(m,href)=>m.replace(href,'data:image/png;base64,'+fs.readFileSync(href).toString('base64')))
  .replace('<link rel="stylesheet" href="Course.css">',()=>'<style>'+css+'</style>')
  .replace(/<script src="(.*?\.js)"><\/script>/g,(_,file)=>'<script>\n'+get(file)+'\n</script>');
check(!/<script src=|<link [^>]*href="(?!data:)/.test(page));
for(const item of page.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(item[1]);
put('HocHSK.html',page);
console.log({lessons:course.length,readings:course.length,readers:Ped.READERS.length,pics:Ped.PIC_BANK.length,mnemonics:Object.keys(Ped.MNEMONICS).length,sentences:D.sentences.length,qa:D.qa.length,grammar:D.grammar.length,questions:course.length*5,dialogues:D.dialogues.length,words:D.words.length,characters:Object.keys(strokes).length,strokes:medianPaths.length});

