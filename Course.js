function createCourse({D,S,$,$$,save,goTo,lvOk,wordSheet,runTask,py,sayBtn,shuffle,renderQ,addXP,esc,voice,refresh}) {
  const guide=window.HSKGuide, ped=window.HSKPedagogy;
  const all=window.course, dictionary=Object.fromEntries(D.words.map(w=>[w.h,w]));
  const start=D.dialogues.length;
  all.forEach(b=>{b.vocab=b.words.map(z=>dictionary[z]);D.dialogues.push({t:b.title,lv:b.lv,l:b.l})});
  S.course ||= {scores:{},mistakes:{},steps:{}};
  const c=S.course, catalog=()=>all.filter(b=>lvOk(b.lv)), done=b=>c.scores[b.i]>=4;
  const errors=()=>Object.keys(c.mistakes).filter(key=>lvOk(all[parseInt(key)].lv));
  const two=n=>String(n).padStart(2,'0');
  const label=b=>`HSK ${b.lv} · Bài ${two(b.num)}`;
  const resume=()=>{
    const list=catalog(), prev=all[c.last];
    return prev && list.includes(prev)&&!done(prev)?prev:list.find(b=>!done(b))||list[0]
  };
  const icons=[
    'M4 5h12v9H9l-5 4zm15 4h2v12l-4-3h-6m-3-8h.1m3 0h.1',
    'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m3-1v6',
    'M2 11 12 3l10 8M5 10v11h14V10m-9 11v-7h4v7',
    'M3 21v-9h18v9zm0-5q2 3 5 0 4 3 8 0 3 3 5 0M7 12V8m5 4V8m5 4V8M7 5V4m5 1V3m5 2V4',
    'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
    'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-2 5 7 7',
    'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v5l4 2',
    'M3 9h14v4a7 7 0 0 1-14 0zm14 1h2a3 3 0 0 1 0 6h-3M6 5V3m4 2V2m4 3V3M2 21h17',
    'M4 7h16l1 14H3zm4 2V6a4 4 0 0 1 8 0v3',
    'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    'M5 3h14v15H5zm0 8h14m-7 0V3M8 18l-3 4m11-4 3 4M8 14v.2m8 0v.2',
    'M3 5h18v15H3zM3 9h18M8 5 5 9m9-4-3 4m9-4-3 4m-7 3 5 2.5-5 2.5z'
  ];
  const symbols=[...'你是家岁书在点喝钱热车看忙过离比得完因虽着要帮给'];
  const pict=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>`;
  const arrow='<span aria-hidden="true">→</span>';
  const card=b=>`<button class="unitCard accent${b.i%4}" data-unit="${b.i}"><span class="unitIcon zh">${symbols[b.i]}</span><span><small>${label(b)}${done(b)?' · ✓':c.steps[b.i]!=null?' · Đang học':''}</small><strong>${b.title}</strong><span class="mut">${b.words.slice(0,4).join(' · ')}</span></span>${arrow}</button>`;
  const countBar=list=>`<span class="mut">${list.filter(done).length}/${list.length} bài đạt</span>`;
  function home(){
    const b=resume(),list=catalog(),i=list.indexOf(b),er=errors().length;
    const preview=[b,...list.slice(i+1),...list.slice(0,i)].slice(0,3);
    $('#newHome').innerHTML=`<article class="lake"><div class="lakeText"><div class="eyebrow">${label(b)} <span>·</span> 15 phút</div>
      <h1>${b.title}</h1><p>${b.goal}</p>
      <div class="row"><button class="btn p" data-unit="${b.i}">${done(b)?'Ôn lại bài':c.steps[b.i]!=null?'Tiếp tục học':'Bắt đầu học'} ${arrow}</button><a class="textLink" href="#bai-hoc">Tất cả bài học</a></div></div></article>
      <div class="shortcuts">${[['lo-trinh',6,'Lộ trình 56 ngày',Object.values(S.plan).filter(Boolean).length+' việc đã xong'],['the-nho',4,'Ôn thẻ nhớ',Object.keys(S.srs).length+' từ đã học'],['so-loi',5,'Sổ lỗi của tôi',er+' câu cần ôn'],['hoi-thoai',0,'Luyện hội thoại',D.dialogues.filter(d=>lvOk(d.lv)).length+' tình huống']].map(([href,ic,t,s],n)=>`<a class="accent${n}" href="#${href}"><span class="unitIcon">${pict(ic)}</span><span><b>${t}</b><small>${s}</small></span></a>`).join('')}</div>
      <div class="spread"><h2>Bài học theo chủ đề</h2><a class="textLink" href="#bai-hoc">Xem ${list.length} bài ${arrow}</a></div>
      <div class="unitGrid">${preview.map(card).join('')}</div>`;
  }
  const root=$('#courseBody'),bank=$('#errorBody');
  const steps=['Từ vựng','Hội thoại','Mẫu câu','Đọc hiểu','Tự nói','Kiểm tra'];
  let current=null,stage=0,round=null,conceal=false,phon=true,vi=true;
  const example=([z,p,v])=>`<div class="phrase"><div class="zh">${z} ${sayBtn(z)}</div><div>${py(p)}</div><span class="mut">${v}</span>${guide.phraseTools(z,p)}</div>`;
  function openUnit(i,s){
    const b=all[i]; current=b; c.last=i;
    stage=s??c.steps[i]??0;round=null;conceal=false;
    if(!lvOk(b.lv))return;
    goTo('bai-hoc');
  }
  function listPage(){
    current=null;round=null;
    const list=catalog();
    root.innerHTML=`<div class="spread"><h2>Bài học theo chủ đề</h2>${countBar(list)}</div>
      <p class="mut">Mỗi bài có 6 từ trọng tâm, 4 lượt thoại, 1 đoạn đọc và 5 câu kiểm tra. Đúng từ 4 câu trong một lượt để đạt bài.</p>
      <div class="row"><input id="findUnit" type="search" placeholder="Tìm chủ đề, chữ Hán, pinyin…" aria-label="Tìm bài học"><select id="statusUnit" aria-label="Tiến độ"><option value="">Mọi bài</option><option value="new">Chưa học</option><option value="active">Đang học</option><option value="ok">Đã đạt</option></select><a href="#so-loi" class="textLink">Sổ lỗi (${errors().length})</a></div><div class="unitGrid" id="units"></div>`;
    const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
    const filter=()=>{
      const q=norm($('#findUnit').value.trim()), state=$('#statusUnit').value;
      $('#units').innerHTML=list.filter(b=>(!state||state===(done(b)?'ok':c.steps[b.i]!=null?'active':'new')) && norm([b.title,b.goal,b.rule,...b.reading,...b.l.flat(),...b.vocab.flatMap(w=>[w.p,w.h,w.v])].join(' ')).includes(q)).map(card).join('')||'<p>Không tìm thấy bài phù hợp.</p>';
    };
    $('#findUnit').oninput=$('#statusUnit').onchange=filter;filter();
  }
  function lesson() {
    const b=current;
    if(!b||!lvOk(b.lv))return listPage();
    c.steps[b.i]=stage;save();
    const f=b.l[b.k].slice(1), grammar=D.grammar[b.g];
    root.innerHTML=`<div class="spread"><button class="textLink" data-act="list">← Danh sách bài</button><span class="mut">${label(b)} · ${c.scores[b.i]!=null?'Cao nhất '+c.scores[b.i]+'/5':'15 phút'}</span></div>
    <h2>${b.title}</h2><p class="mut">${b.goal}</p><details class="courseMap"><summary>Học gì ở bài này? · ${guide.grammarTips[b.g][0]}</summary><p>${guide.grammarTips[b.g][1]}</p><p>Đầu tiên, chọn một từ và bấm “Cách đọc”. Sau đó nghe hội thoại, phân tích mẫu câu rồi áp dụng qua bài đọc và tự nói. Khi đã sẵn sàng, thử 5 câu kiểm tra.</p><div class="row"><button class="guideLink" data-stage="2">Học ngay ở bước 3 →</button><button class="guideLink" data-jump="nm-terms">Tra khái niệm →</button>${b.num<12?`<span>Tiếp theo · ${all[b.i+1].title}</span>`:''}</div></details>
    <div class="stepBar">${steps.map((s,i)=>`<button data-stage="${i}" aria-pressed="${stage===i}"><b>${i+1}</b> ${s}</button>`).join('')}</div>
    <article class="panel unitArea" id="unitArea"></article>
    ${stage<5?`<div class="spread"><button class="btn" data-act="${stage?'back':'list'}">← Quay lại</button><button class="btn p" data-stage="${stage+1}">${steps[stage+1]} →</button></div>`:''}`;
    const body=$('#unitArea');
    if(stage===0){
      body.innerHTML=`<div class="spread"><h3>Nhận mặt chữ</h3><button class="textLink" data-act="hide">${conceal?'Hiện đáp án':'Che phiên âm và nghĩa'}</button></div>
        <div class="wordGrid">${b.vocab.map((w,j)=>`<div class="miniWord"><button data-word="${j}" class="zh">${w.h}</button>${sayBtn(w.h)}<div>${conceal?`<button class="btn sm" data-reveal="${j}">Lật thẻ</button>`:wordFace(w)}</div></div>`).join('')}</div>
        <p class="mut">Chạm chữ Hán để xem từng nét, ví dụ và thêm thẻ ôn.</p><button class="btn" data-act="add">Thêm từ mới vào thẻ nhớ</button><span role="status" id="added"></span>`;
    }else if(stage===1){
      const culture=ped&&ped.CULTURE_NOTES[b.i];
      body.innerHTML=`<div class="spread"><h3>Nghe và đọc theo</h3><div class="row"><label><input type="checkbox" id="showP" ${phon?'checked':''}> Pinyin</label><label><input type="checkbox" id="showV" ${vi?'checked':''}> Nghĩa</label></div></div>
      ${b.l.map(([r,z,p,v],j)=>`<div class="speech accent${j%2}"><span class="unitIcon">${r}</span><div><div class="zh">${z} ${sayBtn(z)}<button class="textLink" data-say="${z}" data-slow="1">Chậm</button></div>${phon?py(p):''}${vi?`<div class="mut">${v}</div>`:''}${guide.phraseTools(z,p)}</div></div>`).join('')}
      ${culture?`<div class="cultureBox"><b>Góc văn hóa giao tiếp (30 giây)</b><p>${esc(culture)}</p></div>`:''}
      <button class="btn" data-act="role">Luyện nhại và đóng vai →</button>`;
      $('#showP').onchange=e=>{phon=e.target.checked;lesson()};
      $('#showV').onchange=e=>{vi=e.target.checked;lesson()};
    }else if(stage===2){
      body.innerHTML=`<h3>${grammar.t}</h3>${guide.grammarCard(b.g,true)}${example(f)}<div class="segments">${b.parts.map((z,j)=>`<button class="accent${j%4}" data-say="${z}"><span class="zh">${z}</span>${b.gloss[j]}</button>`).join('')}</div>
        <p>${b.rule}</p><p class="note"><b>Lưu ý</b> · ${b.tip}</p>
        <details><summary>Thêm ví dụ cùng cấu trúc</summary>${grammar.ex.map(example).join('')}</details>`;
     }else if(stage===3){
      const [z,p,v,q,a,alt1,alt2,reason]=b.reading;
      const picks=shuffle([a,alt1,alt2]);
      body.innerHTML=`<h3>Đọc và tìm manh mối</h3>
      <p class="reader zh">${z} ${sayBtn(z)}</p>
      <details><summary>Gợi ý pinyin</summary><p>${py(p)}</p></details>${guide.phraseTools(z,p)}
      <p><b>${q}</b></p><div class="row" id="readPicks">${picks.map((x,j)=>`<button class="btn" data-read="${j}">${x}</button>`).join('')}</div>
      <div role="status" id="readFb"></div>`;
      $('#readPicks').onclick=e=>{
        const btn=e.target.closest('[data-read]');if(!btn)return;
        const ok=picks[+btn.dataset.read]===a;
        $$('[data-read]',body).forEach(x=>{x.disabled=true;if(picks[+x.dataset.read]===a)x.style.borderColor='var(--ok)'});
        $('#readFb').innerHTML=`<p class="note"><b>${ok?'Chính xác!':'Đáp án đúng là '+a+'.'}</b> ${reason}</p><p>${v}</p><button class="textLink" data-stage="3">Thử lại ↻</button>`;
      };
    }else if(stage===4){
      const prof=S.profile||{};
      const personal=prof.name?`<p class="note"><b>Gợi ý cá nhân hóa cho ${esc(prof.name)}</b> · Thử lồng tên thật của bạn (“我叫${esc(prof.name)}”${prof.job?`, nghề nghiệp “${esc(prof.job)}”`:''}) vào câu trả lời thay cho nhân vật mẫu.</p>`:'';
      body.innerHTML=`<h3>Đến lượt bạn</h3><p class="challenge">${b.say}</p>${personal}<p>Hãy nói thành tiếng trước khi xem câu gợi ý. Sau đó nghe lại và so sánh trật tự từ, thanh điệu.</p>
      <details><summary>Xem một cách trả lời</summary>${example(b.model)}</details>
      <p class="note"><b>Mẹo tự kiểm tra</b> · ${b.tip}</p><button class="btn" data-act="role">Thử đóng vai B →</button>`;
    }else {
      if(!round||round.review||round.idx===round.keys.length)round=makeRound([0,1,2,3,4].map(n=>b.i+':'+n),false);
      showRound(body);
    }
  }
  function wordFace(w){return `<b>${py(w.p)}</b><div class="mut">${esc(w.v)}</div><button class="guideLink" data-lookup="${w.h}">Cách đọc →</button>`}
  function question(key) {
    const [id,n]=key.split(':').map(Number),b=all[id], f=b.l[b.k].slice(1),ws=b.vocab;
    const mc=(label,prompt,arr,expl,audio)=>({kind:'mc',label,prompt,opts:shuffle(arr.map((h,j)=>({h:esc(h),ok:j===0}))),expl,audio});
    const w=ws[n===0?1:3];
    if(n===0)return mc('Chọn nghĩa phù hợp',`<span class="zh">${w.h}</span>`,[w.v,ws[0].v,ws[4].v],example([w.h,w.p,w.v]));
    if(n===1)return mc('Chọn cách đọc của từ',`<span class="zh">${w.h}</span>`,[w.p,ws[2].p,ws[5].p],example([w.h,w.p,w.v]));
    if(n===2)return mc('Điền vào chỗ trống',`<span class="zh">${b.blank}</span>`,b.opts,`<b>${b.blank.replace('＿',b.opts[0])}</b><p>${b.rule}</p>${b.tip}`);
    if(n===3){
      const [z,p,v]=b.l[2].slice(1);
      return mc('Nghe hoặc đọc rồi chọn nghĩa',`<details ${voice()?'':'open'}><summary>Xem lời thoại</summary><span class="zh">${z}</span></details>`,[v,b.l[0][3],b.l[3][3]],example([z,p,v]),z);
    }
    const toks=shuffle(b.parts),ans=b.parts.join('');
    if(toks.join('')===ans)toks.reverse();
    return {kind:'order',label:'Ghép lại đúng câu mẫu',hint:f[2],toks,ans,expl:example(f)+`<p>${b.rule}</p>`};
  }
  function makeRound(keys,review){return {keys,review,qs:keys.map(question),idx:0,score:0,chosen:null,answered:false}}
  function showRound(body){
    const r=round,i=r.idx,key=r.keys[i],q=r.qs[i],n=r.keys.length;
    if(i===n){
      const b=current, next=b&&all[b.i+1];
      if(!r.review){
        c.scores[b.i]=Math.max(c.scores[b.i]||0,r.score);c.steps[b.i]=0;
        let autoAdded=0;
        for(const w of b.vocab)if(!S.srs[w.id]){S.srs[w.id]={e:2.5,i:0,r:0,l:0,d:Date.now()};autoAdded++}
        if(autoAdded&&refresh)refresh();
        save();
      }
      body.innerHTML=`<h2>${r.score}/${n} câu đúng</h2>
      <p>${r.review?'Còn '+errors().length+' câu cần ôn ở cấp đang chọn.':r.score>=4?'Bạn đã đạt bài này. Các từ mới của bài đã được tự động đồng bộ vào Thẻ nhớ SRS để ôn đúng hạn.':'Hãy xem lại các câu sai rồi thử lại để đạt 4/5.'}</p>
      <div class="row">${!r.review?`<button class="btn" data-act="retry">Làm lại bài</button>`:''}
      ${errors().length?`<button class="btn" data-act="bank">Ôn ${errors().length} câu sai</button>`:''}
      ${!r.review&&next&&lvOk(next.lv)&&r.score>=4?`<button class="btn p" data-unit="${next.i}">Bài tiếp theo →</button>`:'<button class="btn p" data-act="list">Danh sách bài</button>'}</div>`;
      return;
    }
    const b=all[parseInt(key)];
    body.innerHTML=`<div class="spread"><b>${r.review?b.title:'Kiểm tra cuối bài'}</b><span>${i+1} / ${n}</span></div><div class="bar"><i style="width:${(i+Number(r.answered))*100/n}%"></i></div><div id="cq"></div><div class="row" id="courseNext"></div>`;
    function mark(ok,j){
      if(r.answered)return;
      r.answered=true;r.chosen=j;
      if(ok){r.score++;delete c.mistakes[key];addXP(2)}
      else{c.mistakes[key]=(c.mistakes[key]||0)+1;save()}
      showRound(body);
    }
    renderQ(q,$('#cq'),{answered:r.answered,chosen:r.chosen,reveal:r.answered,onPick:j=>mark(q.opts[j].ok,j),onOrder:check=>check?mark(q.right,null):showRound(body)});
    const play=$('#qPlay',body);if(play)play.setAttribute('data-say',q.audio);
    if(r.answered){
      $('#courseNext').innerHTML=`<button class="btn p" data-act="next">${i+1===n?'Xem kết quả':'Câu tiếp theo'} →</button><span role="status">${c.mistakes[key]?'Đã lưu vào sổ lỗi':'Đúng · +2 điểm'}</span>`;
      $('#courseNext').scrollIntoView({block:'nearest'});
    }
  }
  function errorPage(){
    const keys=errors();
    const wrongWords=Object.keys(S.wrongWords||{}).map(id=>D.words.find(w=>w.id===id)).filter(w=>w&&lvOk(w.lv));
    round=null;
    bank.innerHTML=`<h2>Sổ lỗi thống nhất</h2><p class="mut">Tập hợp toàn bộ câu sai trong 24 bài học theo chủ đề và từ hay sai ở Luyện tập / Thi thử. Trả lời đúng để đưa ra khỏi sổ.</p>
    <h3 style="margin-top:20px">1. Câu sai trong bài học theo chủ đề (${keys.length})</h3>
    ${keys.length?`<button class="btn p" data-act="review">Ôn ${keys.length} câu sai ngay →</button><div class="unitGrid">${catalog().filter(b=>keys.some(k=>parseInt(k)===b.i)).map(card).join('')}</div>`:`<div class="panel">Chưa có câu sai ở cấp độ đang chọn. <a href="#bai-hoc" class="textLink">Chọn bài học →</a></div>`}
    <h3 style="margin-top:26px">2. Từ cần ôn lại từ Luyện tập &amp; Thi thử (${wrongWords.length})</h3>
    ${wrongWords.length?`<div class="row" style="margin-bottom:10px"><button class="btn p" data-act="reviewWords">Ôn ${wrongWords.length} từ này trong Thẻ nhớ →</button><button class="btn sm" data-act="clearWords">Xóa danh sách đã nhớ</button></div><div class="vgrid">${wrongWords.map(w=>`<button class="vc" data-errw="${esc(w.id)}"><span class="zh">${esc(w.h)}</span><span class="py">${py(w.p)}</span><span class="vi">${esc(w.v)}</span><span class="hv">Sai ${S.wrongWords[w.id]} lần</span></button>`).join('')}</div>`:`<div class="panel">Chưa có từ nào bị sai ở Luyện tập hoặc Thi thử.</div>`}`;
  }
  function handle(e){
    const btn=e.target.closest('button'); if(!btn)return;
    const {act,unit,stage:s,word,reveal,errw}=btn.dataset;
    if(errw){const w=D.words.find(x=>x.id===errw);if(w)wordSheet(w);return}
    if(unit!=null)return openUnit(+unit);
    if(word!=null)return wordSheet(current.vocab[word]);
    if(reveal!=null){btn.parentElement.innerHTML=wordFace(current.vocab[reveal]);return}
    if(s!=null||act==='back'||act==='retry'){
      stage=s!=null?+s:act==='retry'?5:stage-1;
      if(act==='retry')round=null;
      lesson();window.scrollTo(0,0);return;
    }
    if(act==='list'){current=null;round=null;goTo('bai-hoc')}
    if(act==='role')runTask({lv:String(current.lv)},{k:'dlg',i:start+current.i,role:stage===4?1:0});
    if(act==='hide'){conceal=!conceal;lesson()}
    if(act==='add'){
      let n=0;
      for(const w of current.vocab)if(!S.srs[w.id]){S.srs[w.id]={e:2.5,i:0,r:0,l:0,d:Date.now()};n++}
      save();$('#added').textContent=n?` Đã thêm ${n} từ.`:' Tất cả đã có trong thẻ nhớ.';
    }
    if(act==='bank')goTo('so-loi');
    if(act==='reviewWords'){
      const ids=Object.keys(S.wrongWords||{}).filter(id=>{const w=D.words.find(x=>x.id===id);return w&&lvOk(w.lv)});
      for(const id of ids)S.srs[id]=Object.assign({e:2.5,i:0,r:0,l:0},S.srs[id],{d:Date.now()});
      save();if(refresh)refresh();goTo('the-nho');return;
    }
    if(act==='clearWords'){
      for(const id of Object.keys(S.wrongWords||{})){const w=D.words.find(x=>x.id===id);if(w&&lvOk(w.lv))delete S.wrongWords[id]}
      save();errorPage();return;
    }
    if(act==='review'){round=makeRound(shuffle(errors()),true);bank.innerHTML='<article class="panel unitArea" id="reviewArea"></article>';showRound($('#reviewArea'))}
    if(act==='next'){round.idx++;round.answered=false;round.chosen=null;const body=$(round.review?'#reviewArea':'#unitArea');showRound(body);body.scrollIntoView({block:'start'})}
  }
  [root,bank,$('#newHome')].forEach(x=>x.addEventListener('click',handle));
  return {home,lesson,errorPage,openUnit,reset:()=>{current=null;round=null}};
}

