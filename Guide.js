// Cùng một bộ hướng dẫn cho thẻ từ, câu đọc và bài nhập môn.
window.HSKGuide=(()=>{
const initials={
 b:'Khép hai môi rồi mở như âm p nhẹ. Không đẩy luồng hơi mạnh.',
 p:'Khép hai môi rồi bật mở. Giữ mảnh giấy trước miệng để thấy giấy rung.',
 m:'Khép môi, để hơi đi qua mũi như m trong “mẹ”.',
 f:'Chạm răng trên vào môi dưới, thổi nhẹ như ph trong “phở”.',
 d:'Đặt đầu lưỡi ở lợi sau răng trên rồi nhả nhẹ, gần t trong “ta”.',
 t:'Đặt lưỡi như khi đọc d của pinyin, rồi bật hơi rõ, gần th trong “thơ”.',
 n:'Đầu lưỡi chạm lợi ngay sau răng trên. Để hơi qua mũi như n trong “na”.',
 l:'Đầu lưỡi chạm lợi trên, hơi đi hai bên lưỡi như l trong “lá”.',
 g:'Nâng phần sau lưỡi rồi nhả nhẹ, gần c trong “ca”. Tránh đọc như g trong “ga”.',
 k:'Nâng phần sau lưỡi như khi đọc c trong “ca”, rồi bật hơi mạnh.',
 h:'Nâng nhẹ phần sau lưỡi. Đẩy hơi qua khe hẹp, nghe hơi giống kh trong “kho”.',
 j:'Giữ đầu lưỡi sau răng dưới, nâng mặt lưỡi về phía vòm cứng, chặn rồi nhả nhẹ. Âm hơi gần ch.',
 q:'Giữ đầu lưỡi sau răng dưới, nâng mặt lưỡi như khi phát j rồi bật hơi mạnh. Thử với mảnh giấy.',
 x:'Đầu lưỡi sau răng dưới, mặt lưỡi nâng gần vòm cứng. Để hơi đi liên tục qua khe hẹp, hơi giống x.',
 zh:'Nhấc đầu lưỡi về phía sau lợi trên, chặn rồi nhả nhẹ, không bật hơi mạnh.',
 ch:'Nhấc đầu lưỡi như khi phát zh, rồi bật hơi. Hãy để mảnh giấy trước miệng rung lên.',
 sh:'Nâng đầu lưỡi hơi lùi về sau lợi trên. Giữ một khe nhỏ cho hơi thoát đều.',
 r:'Nâng đầu lưỡi hơi lùi về sau, cho dây thanh rung nhẹ. Không rung đầu lưỡi.',
 z:'Đầu lưỡi ở sát mặt sau răng cửa dưới. Chặn rồi nhả thành âm ts ngắn, ít hơi.',
 c:'Giữ lưỡi giống khi phát z rồi bật hơi rõ. Đọc liền âm ts, không tách thành hai tiếng.',
 s:'Đầu lưỡi gần răng dưới. Thổi qua khe nhỏ như âm x trong “xa”.'
};
const finals={
 a:'Mở miệng rộng như a trong “ba”.',o:'Tròn môi. Sau b, p, m, f thường có âm lướt u rất ngắn trước o.',
 e:'Lùi lưỡi nhẹ, giữ môi tự nhiên, gần ơ nhưng âm phát lùi hơn. Không đọc thành e trong “em”.',
 i:'Giữ môi hơi dẹt, nâng phần trước lưỡi như i trong “đi”.',
 u:'Tròn môi, nâng phần sau lưỡi như u trong “thu”.',
 ü:'Giữ lưỡi như khi nói i, rồi tròn môi như u. Giữ nguyên tư thế lưỡi, không trượt từ u sang i.',
 ai:'Từ a lướt sang i như vần ai trong “mai”.',ei:'Miệng hơi mở rồi khép dần về i, gần vần ây trong “mây”.',
 ao:'Mở rộng ở a rồi tròn môi dần, gần ao trong “sao”.',ou:'Từ nguyên âm tròn môi lướt về u, gần âu trong “đâu”.',
 an:'Gần an trong “lan”. Kết thúc bằng đầu lưỡi chạm lợi trên.',
 en:'Gần ân trong “sân”. Kết thúc bằng n, đầu lưỡi chạm lợi trên.',
 ang:'Gần ang trong “sang”. Nâng phần sau lưỡi khi khép âm ng.',
 eng:'Bắt đầu gần ơ, rồi nâng phần sau lưỡi để kết thúc bằng ng.',
 ong:'Giữ môi tròn, gần ung trong “sung”. Khép âm bằng phần sau lưỡi.',
 er:'Mở miệng vừa phải, nâng đầu lưỡi lên và hơi lùi lại ngay trong âm. Không rung lưỡi.',
 ia:'Lướt nhanh từ i sang a trong một nhịp.',ie:'Từ i mở ra âm gần ê nhưng miệng mở hơn một chút.',
 iao:'Bắt đầu với i rất ngắn, mở ra ao rồi tròn môi lại. Chỉ đọc một nhịp.',
 iu:'Dạng viết gọn của iou. Lướt từ i qua âm tròn môi rồi khép về u, hơi gần iêu.',
 ian:'Lướt từ i sang âm gần ê rồi khép bằng n, gần iên trong “tiên”.',
 in:'Đọc i rồi chạm đầu lưỡi vào lợi trên để kết thúc bằng n như trong “tin”.',
 iang:'Lướt từ i sang ang. Hơi thoát qua mũi ở cuối.',
 ing:'Bắt đầu bằng i rồi nâng phần sau lưỡi để khép âm ng. Phân biệt với in ở vị trí lưỡi.',
 iong:'Lướt từ i sang âm gần ung. Tròn môi và kết thúc bằng ng.',
 ua:'Tròn môi rồi mở ra a, gần oa trong “hoa”.',uo:'Từ u mở ra o tròn môi trong một nhịp. Gần uô, không kết thúc bằng a.',
 uai:'Lướt từ u sang ai, gần oai trong “khoai”.',ui:'Dạng viết gọn của uei. Lướt từ u sang ei, hơi gần uây.',
 uan:'Lướt từ u sang an, gần oan trong “loan”. Kết thúc bằng n.',
 un:'Dạng viết gọn của uen. Gần uân trong “xuân”, đầu lưỡi chạm lợi trên ở cuối.',
 uang:'Lướt từ u sang ang, gần oang trong “hoang”.',ueng:'Bắt đầu bằng u, mở ra âm gần ơ rồi khép bằng ng.',
 üe:'Giữ lưỡi ở vị trí i, tròn môi thành ü rồi mở ra âm gần ê trong một nhịp.',
 üan:'Giữ lưỡi ở vị trí i, tròn môi thành ü rồi mở ra âm gần ên. Khép bằng n.',
 ün:'Phát i với môi tròn thành ü, sau đó khép bằng n ở lợi trên.'
};
const contour=['','Cao và đều','Đi lên','Hạ thấp rồi nhấc','Rơi nhanh','Ngắn và nhẹ'];
const toneHint=['','Đưa giọng lên cao vừa sức rồi giữ ngang.','Bắt đầu ở tầm giữa rồi nâng giọng liên tục.','Hạ giọng xuống thấp. Khi đọc riêng, nhấc nhẹ lên ở cuối.','Bắt đầu cao, hạ nhanh và dứt khoát. Tránh kéo dài như dấu huyền.','Đọc ngắn và nhẹ hơn âm chính. Độ cao phụ thuộc âm trước.'];
const paths=['','M5 6H65','M5 23Q26 25 65 5','M5 27Q36 52 65 11','M5 5L65 37','M26 22h12','M5 25Q24 36 65 36'];
const pitches=[[],[245,245],[165,180,250],[162,123,120,212],[252,122],[170,155],[160,125,122]];
const special={
 '你':'Ghép n trong “na” với i trong “đi” thành một nhịp “ni”. Khi đứng riêng, hạ thấp rồi nhấc nhẹ. Âm Hán Việt “nhĩ” chỉ giúp nhớ mặt chữ.',
 '我':'Bắt đầu với môi tròn như u rồi mở ra o. Hạ giọng xuống thấp. Đọc gọn trong một nhịp.',
 '好':'Lấy vần ao của “sao”, thêm h hơi xát ở đầu và hạ giọng. Thử đặt tay ngang cằm rồi đưa tay xuống và lên theo giọng.',
 '叫':'Tập riêng iao trong một nhịp, sau đó thêm j và hạ giọng nhanh. Chú ý phân biệt với qiào có luồng hơi bật mạnh.',
 '什么':'Nhấn vào shén. Môi khép nhẹ để bắt đầu me, rồi mở lỏng. Đọc liền, tiếng sau ngắn hơn tiếng đầu.',
 '名字':'Giữ đuôi ng của míng ở sau lưỡi. Đọc zi thật gọn, đừng kéo i như trong nǐ.',
 '呢':'Trong 你呢？(Nǐ ne? – Còn bạn?), ne rất ngắn. Hãy đọc gọn sau nǐ, không nhấn cả hai tiếng như nhau.',
 '不':'Đọc riêng là bù. Trước thanh 4, đổi thành bú như trong 不是 (bú shì).',
 '一':'Đọc riêng hoặc khi nói số thứ tự là yī. Trước thanh 4 đọc yí, trước thanh 1, 2 hoặc 3 thường đọc yì.',
 '女儿':'Dấu nháy tách nǚ và ér thành hai tiếng. Khác với 哪儿 (nǎr), ở đây 儿 có một nhịp riêng.',
 '妈妈':'Cả hai chữ đều là 妈. Giữ âm đầu cao và ngang, rồi thả nhẹ âm sau, như một tiếng vỗ mạnh và một tiếng vỗ nhẹ.',
 '谢谢':'Đọc xiè đầu rõ và dứt khoát. Tiếng xie sau ngắn, nhẹ hơn.',
 '是':'Nâng đầu lưỡi khi phát sh và giữ tư thế đó khi phát phần còn lại. Tránh đọc thành “si”.',
 '学习':'Cả hai tiếng đều đi lên. Sau xué, đưa giọng về tầm giữa trước khi đọc xí.',
 '去':'Chữ u sau q được đọc là ü. Hãy tròn môi khi lưỡi còn ở vị trí i, bật hơi và hạ giọng nhanh.',
 '鱼':'Trong yú, u là cách viết của ü. Giữ lưỡi ở vị trí i và tròn môi trong suốt âm đi lên.',
 '的':'Khi chỉ sở hữu, de là nhịp nhẹ giữa người và vật. Thử nói 我的书 (wǒ de shū) rồi rút ngắn de.',
 '了':'Trong bài này 了 là trợ từ le, đọc nhẹ. Nghe cả câu để bắt đúng nhịp.',
 '得':'Ở mẫu 跑得快 (pǎo de kuài), 得 đọc nhẹ là de. Cùng mặt chữ có thể có cách đọc khác khi đổi nghĩa.',
 '着':'Trong 穿着 (chuānzhe), 着 đọc nhẹ là zhe. Các nghĩa khác của chữ này có thể đọc khác.',
 '过':'Khi chỉ trải nghiệm, guo thường đọc nhẹ, như trong 去过 (qùguo).',
 '吗':'Đặt ma ngắn và nhẹ sau câu kể để hỏi có hay không. So sánh với 妈 mā trong 妈妈.',
 '哪儿':'Gộp 儿 vào cuối nǎ. Giữ một nhịp, hơi nâng đầu lưỡi ở cuối.',
 '一点儿':'Có hai nhịp yì và diǎnr. 儿 chỉ làm thay đổi âm cuối của diǎn, không tạo thêm một nhịp.'
};
function segment(p,api){
 const {RE_TOK,RE_L,baseCh,segWord,parseSyl}=api;
 return (p.match(RE_TOK)||[]).filter(t=>RE_L.test(t)).flatMap(t=>segWord(t)||[[t,0]]).map(([text,t])=>{
   const base=[...text].map(c=>baseCh(c)[0]).join(''),r=base.endsWith('r')&&base!=='er';
   const syl=r?base.slice(0,-1):base;
   const [onset,fin]=parseSyl(syl)||['∅',syl];
   const spec=/^(zh|ch|sh|r|z|c|s)i$/.test(syl);
   const vowel=spec?(syl.length===3||syl==='ri'?'Giữ đầu lưỡi hơi nâng và lùi sau lợi trên':'Giữ đầu lưỡi gần răng dưới')+' khi chuyển sang phần có tiếng. Chữ i ở đây không đọc như i trong “đi”.':!t&&fin==='e'?'Thả lỏng miệng, bật một âm rất ngắn gần ơ.':finals[fin];
   return {text,base,onset,fin,r,t:t||5,vowel};
 });
}
function graph(t){return `<svg class="toneCurve" viewBox="0 0 70 44" aria-hidden="true"><path d="M4 6H66M4 22H66M4 38H66" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="3 3"/><path d="${paths[t]}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`}
let ctx;
function playContour(t,el){
 try{
  ctx ||= new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
  const osc=ctx.createOscillator(),gain=ctx.createGain(),time=ctx.currentTime+.03,len=t===5?.23:.75;
  pitches[t].forEach((v,i,a)=>osc.frequency.linearRampToValueAtTime(v,time+len*i/(a.length-1)));
  gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(.12,time+.03);
  gain.gain.setValueAtTime(.12,time+len-.05);gain.gain.linearRampToValueAtTime(0,time+len);
  osc.connect(gain).connect(ctx.destination);osc.start(time);osc.stop(time+len);
  el.classList.add('playing');osc.onended=()=>el.classList.remove('playing');
 }catch{el.textContent='Hãy đọc theo đường cao độ bên trên.'}
}
function describe(a,next){
 let pitch=a.t, hint=toneHint[a.t];
 if(a.t===3&&next?.t===3){pitch=2;hint='Trước thanh 3 tiếp theo, đọc tiếng này đi lên như thanh 2. Pinyin vẫn ghi thanh 3.'}
 else if(a.t===3&&next&&next.t!==5){pitch=6;hint='Trước thanh '+next.t+', hạ thấp rồi chuyển thẳng sang âm sau, không cần nhấc giọng lên.'}
 return {pitch,hint}
}
function soundCard(bits,k,ch=''){
 const a=bits[k],{pitch,hint}=describe(a,bits[k+1]);
 const short=a.base.replace(/r$/,'');
 const intro=a.onset==='∅'?'Bắt đầu thẳng ở phần vần.'+(short.startsWith('y')||short.startsWith('w')?' Chữ '+short[0]+' ở đầu giúp ghi cách bắt đầu âm tiết.':''):initials[a.onset];
 const end=a.r?' Cuối âm hơi nâng đầu lưỡi để thêm âm r, vẫn giữ một nhịp.':'';
 return `<section class="soundPart"><div class="soundTop"><strong>${ch} <span class="s${a.t}">${a.text}</span></strong><span>${a.onset==='∅'?'':a.onset+' + '}${a.fin}${a.r?' + r':''} · ${a.t===5?'thanh nhẹ':'thanh '+a.t}</span><span class="s${a.t}">${graph(pitch)}</span></div>
 <div class="how"><b>1</b><div>${intro}</div><b>2</b><div>${a.vowel}${end}</div><b>3</b><div>${hint}</div></div>
 <button class="guideLink" data-pitch="${pitch}">♫ Mô phỏng cao độ · ${pitch===6?'Hạ thấp':contour[pitch]}</button></section>`;
}
function wordGuide(w,api){
 const bits=segment(w.p,api), chars=[...w.h];let pos=0;
 const cards=bits.map((a,k)=>{const ch=chars.slice(pos,pos+(a.r?2:1)).join('');pos+=a.r?2:1;return soundCard(bits,k,ch)}).join('');
 const pair=w.h==='你'||w.h==='好'?`<div class="pairDemo"><div><b>Đọc riêng</b><div class="zh">你 · 好</div>nǐ · hǎo ${api.sayBtn('你，好')}</div><span>→</span><div><b>Chào một người</b><div class="zh">你好</div>ní hǎo ${api.sayBtn('你好')}</div></div><p>Khi chào, hai thanh 3 đi liền nhau nên tiếng đầu chuyển thành thanh 2. Vẫn viết <b>nǐ hǎo</b>. Hãy đưa tay lên ở “ní”, hạ xuống ở “hǎo”.</p>`:'';
 const sandhi=window.HSKPedagogy?window.HSKPedagogy.sandhiInfo(w.h,w.p):[];
 return `<section class="coach"><div class="spread"><h3>Đọc thế nào?</h3><button class="btn sm" data-say="${w.h}" data-slow="1">Nghe chậm</button></div>
 <p>${special[w.h]||`Đọc ${bits.length} nhịp <b>${bits.map(x=>x.text).join(' · ')}</b>. Luyện từng nhịp rồi nối lại và so với giọng mẫu.`}</p>
 ${sandhi.length?`<div class="pedNote"><b>Lưu ý chuẩn đề thi HSK (Biến điệu):</b> ${sandhi.join(' ')}</div>`:''}
 ${cards}${pair}<details><summary>Vì sao có hai cách ghi âm?</summary><p><b>${w.p}</b> là pinyin để đọc tiếng Trung phổ thông. <b>${w.hv}</b> là âm Hán Việt để liên hệ nghĩa và nhớ chữ. Các ví dụ tiếng Việt chỉ gợi cách đặt miệng. Nút ♫ phát âm đơn mô phỏng hướng giọng, còn nút loa phát lời đọc của thiết bị.</p></details>
 <div class="row"><button class="guideLink" data-jump="nm-syl">Tách âm tiết</button><button class="guideLink" data-jump="pa-tone">Học thanh điệu</button><button class="guideLink" data-jump="pa-rule">Học biến điệu</button></div></section>`;
}
function phraseTools(z,p){
 return `${window.HSKMic?window.HSKMic(z,p):''}<details class="lineCoach"><summary>Cách đọc từng tiếng</summary><div data-pron="${p.replaceAll('"','&quot;')}" data-characters="${z}"></div></details>`;
}
function drawSentence(el,api){
 const bits=segment(el.dataset.pron,api),chars=[...el.dataset.characters].filter(c=>/\p{Script=Han}/u.test(c));
 let n=0;
 const names=bits.map(a=>{let start=n;n+=a.r?2:1;return chars.slice(start,n).join('')});
 el.innerHTML=`<p>Chọn một nhịp để xem cách đặt lưỡi, môi và hướng giọng. Khi nói cả câu, ngắt theo ý và nghe lại câu mẫu.</p><div class="row">${bits.map((a,k)=>`<button class="btn sm" data-bit="${k}">${n===chars.length?names[k]:''} ${a.text}</button>`).join('')}</div><div class="lineGuide"></div>`;
 function show(k){
  el.querySelectorAll('[data-bit]').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===k));
  el.querySelector('.lineGuide').innerHTML=soundCard([bits[k]],0,n===chars.length?names[k]:'')+(bits[k].t===3?'<small>Đây là cách đọc riêng. Trong cùng một cụm, nếu tiếng sau cũng mang thanh 3 thì tiếng trước thường đọc như thanh 2.</small>':'');
 }
 el.onclick=e=>{const b=e.target.closest('[data-bit]');if(b)show(+b.dataset.bit)};show(0)
}

const grammarTips=`Nói ai là ai|是 (shì) nối người được nói tới với danh tính hoặc nghề của họ. Dùng khi làm quen.|Thử đổi nghề trong câu “Tôi là giáo viên” thành “Tôi là bác sĩ”.
Hỏi để xác nhận|Câu kể cung cấp thông tin. Thêm 吗 (ma) ở cuối khi bạn muốn người nghe xác nhận có đúng hay không.|Giữ nguyên câu “Bạn là sinh viên”, thêm ma và chờ câu trả lời.
Hỏi phần còn thiếu|Đại từ nghi vấn là từ thay vào chỗ thông tin bạn chưa biết. 什么 (shénme) hỏi sự vật hay nội dung, 谁 (shéi) hỏi người.|Từ 我叫小明, đổi 我 thành 你 và thay tên bằng 什么名字 để hỏi tên bạn.
Miêu tả người hoặc vật|Vị ngữ là phần cho biết chủ ngữ thế nào hay làm gì. Trong 今天很热, 很热 (hěn rè) miêu tả thời tiết hôm nay.|Đổi 热 thành 冷 để nói trời lạnh. Hãy bỏ 是 khi miêu tả như vậy.
Nói mình có gì|有 (yǒu) nói một người sở hữu gì hoặc một nơi có gì. Không có là 没有 (méiyǒu).|Thử nói “Tôi có một quyển sách”, rồi đổi thành “Tôi không có sách”.
Chỉ vị trí|在 (zài) trả lời câu hỏi “ở đâu?”. Nếu có thêm hành động, nhóm 在 + nơi chốn thường đặt trước hành động đó.|So sánh “Tôi ở nhà” với “Tôi học ở nhà”. Thêm 学习 sau 在家.
Nói đồ vật thuộc về ai|Trợ từ là tiếng nhỏ giúp nối hoặc làm rõ quan hệ giữa các phần câu. 的 (de) nối người sở hữu với đồ vật.|Thử đổi 我的书 thành 你的书. Phần thay đổi đứng trước 的.
Đếm đồ vật|Lượng từ là đơn vị đếm như “quyển” trong “hai quyển sách”. Đặt nó giữa số và vật được đếm.|Đếm sách bằng 本 (běn). So sánh 一本书 với 两本书.
Nêu thời gian|Trạng ngữ thời gian là phần cho biết hành động diễn ra khi nào. Nó giúp người nghe phân biệt lịch hôm nay với ngày mai.|Giữ nguyên 去学校, thêm thời điểm trước 去.
Nói không hoặc chưa|Phủ định là bác bỏ hay nói việc không diễn ra. 不 (bù) thường nói thói quen hoặc ý định. 没 (méi) thường nói việc chưa xảy ra.|So sánh “Tôi không uống trà” với “Hôm qua tôi chưa uống trà”.
Hỏi lại cho gọn|呢 (ne) giúp hỏi lại cùng một nội dung khi hai bên đã rõ chủ đề. Nghĩa cụ thể phụ thuộc câu ngay trước đó.|Nói tên bạn rồi hỏi 你呢？ để mời người kia giới thiệu.
Kể một việc đã xảy ra|了 (le) sau động từ có thể đánh dấu một sự việc đã diễn ra. Ở cuối câu, 了 còn có thể báo một tình huống mới.|So sánh “Tôi đã ăn cơm” với “Trời bắt đầu mưa rồi”. Đừng gắn 了 vào mọi câu có hôm qua.
Nói điều mình biết, có thể hoặc muốn làm|Động từ năng nguyện đứng trước hành động chính. 会 (huì) có thể nói kỹ năng, 能 (néng) nói điều kiện, 想 (xiǎng) nói mong muốn.|Thử nói “Tôi biết bơi nhưng hôm nay không thể đi bơi”.
Nói về cả nhóm hoặc nhấn mạnh mức độ|Phó từ bổ sung ý cho việc làm hoặc đặc điểm. 都 (dōu) nhấn mạnh tất cả. 太…了 (tài…le) thường diễn tả cảm thán.|Hãy nói cả nhóm đều thích trà. Đổi sang lời cảm thán khi trà quá nóng.
Nêu phương tiện|Đặt 坐 (zuò) trước phương tiện bạn đi. Động từ 去 hoặc 来 sau đó nêu hướng đến nơi cần tới.|Thay taxi bằng xe buýt, giữ nguyên điểm đến.
Nhấn vào chi tiết của việc đã biết|Khi hai người đều biết sự việc đã diễn ra, 是…的 giúp tập trung vào thời gian, nơi chốn hay cách thực hiện.|Bạn đã đến rồi. Hãy nhấn mạnh bạn đến bằng taxi.
Nói việc đang diễn ra|正在 (zhèngzài) đứng trước hành động để đặt người nghe vào đúng thời điểm này. 呢 có thể xuất hiện ở cuối.|Trả lời điện thoại và nói mình đang học.
Hỏi trải nghiệm|过 (guo) sau động từ cho biết đã từng làm việc đó. Câu hỏi tập trung vào kinh nghiệm, có thể không cần nêu ngày tháng.|Hỏi bạn đã từng đến Bắc Kinh chưa. Nếu chưa, nói 没去过.
Tả trạng thái còn duy trì|着 (zhe) sau động từ cho biết một trạng thái vẫn tiếp tục. Nhờ vậy người nghe hình dung được người hoặc vật trông ra sao.|Phân biệt người đang mặc áo vào với người đang có sẵn áo trên người.
Nhận xét cách làm|Bổ ngữ là phần sau động từ giúp nói rõ thêm. Sau 得 (de), người nghe biết một việc được làm nhanh, chậm, tốt hay chưa tốt.|Thay 快 bằng 慢 trong 跑得快. Người chạy giữ nguyên, tốc độ thay đổi.
So sánh hai đối tượng|比 (bǐ) đặt giữa vật đang nhận xét và mốc đối chiếu. Tính từ sau mốc cho biết hơn ở điểm nào.|Đổi chiều so sánh bằng cách đổi hai vật và đổi “đắt” thành “rẻ”.
Báo việc sắp xảy ra|要…了 (yào…le) báo một thay đổi sắp tới, hữu ích khi giục bạn hoặc nhắc giờ.|Thử báo sắp vào lớp rồi rủ bạn đi nhanh.
Giải thích nguyên nhân|因为 (yīnwèi) đưa ra lý do. 所以 (suǒyǐ) dẫn vào điều xảy ra do lý do đó.|Nói vì trời mưa nên bạn ở nhà. Tìm phần trả lời cho “vì sao?”.
Nói điều trái dự đoán|Câu nhượng bộ thừa nhận một trở ngại rồi nêu điều vẫn xảy ra. 虽然 (suīrán) mở đầu trở ngại, 但是 (dànshì) đưa ra ý trái dự đoán.|Nói dù bận bạn vẫn học. Hỏi xem kết quả có đúng điều thường đoán không.
Phân biệt “đã”, “vẫn” và “đã… rồi”|已经 (yǐjīng) nói việc đã xảy ra. 还 (hái) có thể nhấn mạnh tình trạng vẫn tiếp diễn. 就 (jiù) có thể cho thấy sớm hơn dự tính.|Tưởng tượng bạn làm xong rồi nhưng bạn cùng lớp vẫn chưa xong.
Nhắc ai đừng làm gì|Mệnh lệnh phủ định yêu cầu người nghe tránh hoặc dừng hành động. Đặt 别 (bié) trước hành động.|Dùng 别 và 说话 để nhắc giữ yên lặng.
Bảo hoặc để ai làm gì|Trong câu kiêm ngữ, người đứng sau 让 (ràng) vừa nhận lời yêu cầu vừa thực hiện hành động tiếp theo.|Ở câu “Mẹ bảo tôi đi học”, ai đi học? Người đó đứng ngay sau 让.
Hỏi xa gần và hành trình|离 (lí) giới thiệu mốc để nói xa gần. 从 (cóng) và 到 (dào) đánh dấu nơi xuất phát và nơi đến.|Hãy hỏi khoảng cách nhà đến trường, rồi đổi sang hỏi thời gian đi từ nhà tới trường.
Nhờ một việc nhỏ|一下 (yíxià) sau động từ hoặc việc lặp lại động từ có thể làm lời đề nghị nhẹ hơn và gợi thời lượng ngắn.|Thử nhờ người đối diện xem giúp một câu hỏi bằng 看一下.
Nêu kết quả hành động|Bổ ngữ kết quả cho biết hành động dẫn tới điều gì. 听 (tīng) là nghe, 听懂 (tīngdǒng) là nghe hiểu.|Hãy diễn đạt “đã nghe nhưng chưa hiểu”. Hai ý này có thể cùng đúng.
Đếm số lần|Động lượng từ là đơn vị đếm lần thực hiện hành động. 次 (cì) trả lời “mấy lần?”.|Phân biệt 两次 là hai lần với 第二次 là lần thứ hai.
Nêu người nhận và đưa ra đề nghị|给 (gěi) trước người nhận giúp nói hành động làm cho ai. 吧 (ba) ở cuối câu có thể làm lời rủ nhẹ nhàng hơn.|Nêu người bạn muốn mua sách tặng, sau đó rủ một người cùng đi mua.`.split(/\r?\n/).map(x=>x.split('|'));
if(window.HSKPedagogy&&window.HSKPedagogy.EXTRA_GRAMMAR){
 for(const item of window.HSKPedagogy.EXTRA_GRAMMAR)grammarTips.push(item.tip);
}
const topics=`Chữ Hán và từ|Chữ là đơn vị viết. Từ là đơn vị dùng để diễn đạt ý, có thể gồm một hoặc nhiều chữ.|Nhìn 学生 (xuésheng), bạn thấy hai chữ nhưng cả từ chỉ một người đi học.|nm-intro
Pinyin và âm Hán Việt|Pinyin ghi cách đọc tiếng Trung phổ thông bằng chữ cái và dấu thanh. Hán Việt là cách đọc chữ Hán theo truyền thống tiếng Việt.|你 đọc nǐ khi nói tiếng Trung. “Nhĩ” chỉ là âm Hán Việt. Thử đọc 你 trước khi xem gợi ý.|nm-syl
Âm tiết, thanh mẫu và vận mẫu|Âm tiết là một nhịp nói. Thanh mẫu là âm đầu, có thể vắng mặt. Vận mẫu là phần vần. Thanh điệu là đường cao thấp của giọng.|Tách hǎo thành h, ao và thanh 3. Đọc liền một nhịp để nói 好 (tốt).|nm-syl
Thanh điệu và thanh nhẹ|Thanh điệu giúp phân biệt nghĩa. Thanh nhẹ ngắn hơn, phụ thuộc âm trước và thường không có dấu trong pinyin.|So sánh mā trong 妈 (mẹ) với mǎ trong 马 (ngựa). Nghe 妈妈 để nhận ra tiếng thứ hai nhẹ hơn.|pa-tone
Bật hơi|Đây là luồng hơi thoát ra rõ sau khi nhả phụ âm. Tăng âm lượng chưa chắc làm tăng luồng hơi.|Đặt giấy cách miệng vài cm, nói bā rồi pā. Giấy thường rung mạnh hơn ở pā.|pa-init
Vần dễ lẫn|Miệng và lưỡi phối hợp để phân biệt u với ü hoặc đuôi n với ng.|Giữ lưỡi như khi đọc i rồi tròn môi thành ü. Dùng khi nói 女 (nǚ), trong 女儿 (nǚ’ér).|pa-final
Biến điệu|Khi nói liền, một số thanh đổi theo âm bên cạnh để tạo nhịp tự nhiên.|Viết 你好 là nǐ hǎo, khi chào thường đọc ní hǎo. Giữ nguyên cách viết khi ghi từ.|pa-rule
Nét và thứ tự nét|Một nét là phần viết từ lúc đặt bút đến lúc nhấc bút. Thứ tự nét giúp bạn viết nhất quán và nhớ hình chữ.|Thử chữ 十 (shí, mười). Viết ngang trước, sổ sau. Dùng mục Luyện viết để làm theo mẫu.|nm-strokes
Bộ thủ và thành phần|Bộ thủ là thành phần dùng để xếp chữ khi tra từ điển. Các thành phần khác có thể giúp nhớ âm, nghĩa hoặc hình.|Trong 妈, 女 gợi nghĩa, 马 gợi âm ma. Hãy tìm lại 马 trong 吗. Học ba hình đầu trước khi mở cả bảng.|nm-rad
Số và đơn vị đếm|Số cho biết bao nhiêu, đơn vị đếm cho biết đang đếm theo cách nào.|Ba quả là 三个 (sān ge). Ba tệ là 三块 (sān kuài). Đổi số và thử mua táo.|nm-num
Giờ và khoảng thời gian|Thời điểm nói khi nào một việc xảy ra, còn thời lượng nói việc đó kéo dài bao lâu.|八点 (bā diǎn) là tám giờ trên đồng hồ. 八分钟 (bā fēnzhōng) là khoảng tám phút.|nm-time
Chủ ngữ, vị ngữ và tân ngữ|Chủ ngữ là người hoặc vật được nói đến. Vị ngữ nói về chủ ngữ. Tân ngữ là đối tượng của động từ.|Trong 我喝茶 (wǒ hē chá), 我 là tôi, 喝茶 là uống trà, 茶 là thứ được uống. Đổi 茶 thành 水. Sau đó thử thêm 想 (xiǎng, muốn) trước 喝.|g12
Danh từ, động từ, tính từ|Danh từ gọi tên người hoặc vật, động từ nêu hành động, tính từ miêu tả đặc điểm.|Trong 茶很热 (chá hěn rè), 茶 là danh từ và 热 là tính từ. Thêm 喝 trước 茶 để nói hành động uống trà.|g3
Đại từ và từ để hỏi|Đại từ thay cho tên người hoặc sự vật. Một số đại từ dùng để hỏi phần mình chưa biết.|你 là người nghe, 我 là người nói. Trong 你叫什么名字, 什么 thay cho phần tên cần hỏi.|g2
Lượng từ|Tiếng đứng giữa số và danh từ trong các cụm như “một quyển sách”. Chọn đơn vị theo vật được đếm.|Dùng 本 với sách, 件 với áo. Tập nói 一本书 (yì běn shū) và 一件衣服 (yí jiàn yīfu).|g7
Trợ từ và phó từ|Trợ từ giúp thể hiện quan hệ hoặc sắc thái của câu. Phó từ bổ sung ý về mức độ, thời gian hay phạm vi.|Trong 你很忙吗？ (Nǐ hěn máng ma?), 很 bổ sung mức độ, còn 吗 biến câu kể thành câu hỏi.|g1
Giới từ và trạng ngữ|Giới từ dẫn vào một thành phần như nơi chốn. Trạng ngữ bổ sung hoàn cảnh cho hành động.|Trong 我在家学习 (Wǒ zài jiā xuéxí), 在 dẫn vào 家. Cả cụm 在家 nói việc học diễn ra ở đâu.|g5
Bổ ngữ|Phần theo sau động từ cho biết hành động diễn ra thế nào hoặc đạt kết quả gì.|跑得快 (pǎo de kuài) cho biết chạy nhanh. 做完 (zuòwán) cho biết đã làm xong.|g19
Nhi hóa|Trong một số từ, 儿 làm biến đổi âm cuối của tiếng trước, nên chỉ nghe một nhịp.|哪儿 (nǎr) có một nhịp. 女儿 (nǚ’ér) có hai nhịp vì 儿 ở đây có âm riêng.|w哪儿
Ôn cách quãng và thẻ nhớ|Mỗi thẻ hỏi một từ. Tự nhớ trước khi lật thẻ giúp bạn biết mình còn quên gì. Các từ khó sẽ được hỏi lại sớm hơn.|Chọn 你, đoán cách đọc, lật thẻ rồi tự chấm. Nếu chưa nhớ, chọn Quên để gặp lại sớm.|the-nho
Luyện nhại và đóng vai|Luyện nhại là nghe mẫu rồi bắt chước nhịp và giọng. Đóng vai là tự nói khi phần của bạn được ẩn đi.|Nghe cuộc chào hỏi một lần, nhại từng câu, rồi ẩn vai B và tự hỏi tên bạn.|hoi-thoai`.split(/\r?\n/).map(x=>x.split('|'));
const topicUnits=[1,0,0,0,0,3,0,6,0,8,6,7,9,0,8,1,5,16,5,0,0];
const composition=`你|Bên trái là dạng viết gọn của 人 (rén, người). Thử che phần phải của 你 và 他. Bạn sẽ thấy cùng một dáng người đứng ở bên trái.
吃|Tìm ô vuông nhỏ bên trái 吃 (ăn) và 喝 (uống). Cả hai đều là việc dùng miệng.
妈|Trong 妈 (mẹ), 女 bên trái gợi nhóm nghĩa. Bên phải là 马, gợi âm ma. Đừng dùng nghĩa “ngựa” để dịch 妈.
字|Trong 字 và 学, tìm 子 ở nửa dưới. Hãy nhớ bằng vị trí trước, vì nghĩa “con” không giúp dịch hai chữ này.
椅|木 nằm bên trái 椅 trong 椅子 (ghế) nhưng ở dưới 桌 trong 桌子 (bàn). Hình dạng thay đổi theo chỗ đặt.
洗|Ba chấm bên trái là dạng của 水 (nước). Hãy nghĩ tới nước khi rửa 洗 hoặc bơi 游泳.
说|Dạng giản thể của 言 nằm bên trái 说 (nói) và 请 (mời). Nhìn hai nét này trước khi đọc phần bên phải.
昨|Tìm khung có một nét ngang giữa ở bên trái 昨 trong 昨天 (hôm qua). Phân biệt với 目 có hai nét ngang ở giữa.
脑|Trong 脑 (não), hình 月 liên quan đến 肉 (thịt, cơ thể). Khi đứng riêng 月 lại nghĩa là trăng hoặc tháng.
忙|忄 là dạng đứng của 心. Trong 忙 (bận), ba nét nhỏ phía trái giúp bạn nhận ra chữ trước khi đọc máng.
想|Phần dưới 想 (nghĩ, muốn) là 心. So với 忙, “tâm” thay đổi hình dạng theo vị trí.
打|扌 là dạng của 手 (tay). Tìm nó trong 打电话 và 打篮球. Đọc cả cụm để biết là gọi điện hay chơi bóng rổ.
跑|Dạng bên trái của 足 gợi hoạt động bằng chân. So sánh 跑 (chạy), 踢 (đá) và 跳 (nhảy).
茶|Tìm ba nét trên đầu 茶 (trà) và 菜 (rau, món ăn). Hãy tưởng tượng lá cây để nhớ.
家|Phần trên giống mái nhà. Nhà 家 và phòng 室 đều có mái này. Trong 字, phần dưới lại là 子.
问|Hãy tìm khung 门 bao quanh 口 trong 问 (hỏi). Ở 们, 门 đứng bên phải và giúp gợi âm men.
近|Nét dài phía dưới như con đường. So sánh 近 (gần), 远 (xa), 进 (vào). Ghi nhớ ba nghĩa qua chuyển động.
纸|Nhìn ba nét bên trái 纸 trong 报纸 (báo). Dùng hình sợi tơ để nhớ mặt chữ, đừng dịch từng thành phần.
钱|Bên trái 钱 (tiền) là dạng gọn của 金. Liên tưởng đồng tiền kim loại giúp nhớ qián.
饭|Dạng của 食 (ăn) nằm bên trái 饭 (cơm). Nhớ bằng cụm 米饭, rồi so sánh với 饭店.
热|Bốn chấm ở dưới 热 gợi sức nóng của lửa. Khi nhìn thấy bốn chấm trong chữ khác, hãy kiểm tra nghĩa bằng cả từ.
场|Tìm 土 ở bên trái 场 trong 机场 (sân bay). Liên tưởng khoảng đất rộng giúp nhớ hình của 场.
眼|目 có hai nét ngang bên trong. Nhìn phần trái của cả hai chữ 眼睛 (mắt) và đếm lại.
贵|Trong 贵 (đắt), phần dưới là 贝. Hình vỏ sò gợi liên tưởng đến tiền và giá cả.
到|Hai nét đứng bên phải 到 và 别 là dạng của 刀. Ghi nhớ bằng hình dáng, nghĩa “dao” không giải thích nghĩa “đến”.
动|So sánh phần bên phải của 动 (chuyển động) và 助 (giúp). Liên tưởng sức lực khi vận động.
雪|Nhìn phía trên 雪 (tuyết) để nhận ra hình 雨 (mưa). Cả hai đều gợi thời tiết.
病|Khung bên trái và bên trên 病 giúp nhớ từ 生病 (bị ốm). Luyện nhận ra khung trước khi viết phần trong.
笔|Phía trên 笔 (bút) là dạng của 竹, trông như hai cụm lá tre. Tìm lại hình này trong 第.
球|Bên trái 球 là dạng viết bên của 玉, trông gần giống 王. Đừng ghép nghĩa “vua” vào từ 足球 (bóng đá).
狗|Dạng bên trái của 犬 xuất hiện trong 狗 (chó) và 猫 (mèo). Hãy tìm ba nét cong và xiên này.
店|Khung bên trên và trái 店 gợi mái che. Tìm lại trong 床, rồi mở từ 起床 (thức dậy).
起|走 ôm phía trái và dưới của 起. Chú ý nét dài đỡ cả chữ trong 起床.
妈|马 (mǎ, ngựa) ở bên phải 妈 (mā, mẹ) và 吗 (ma, hỏi có hay không) gợi phần âm. Hai chữ được tra lần lượt dưới 女 và 口.`.split(/\r?\n/).map(x=>x.split('|'));

const baseForms='人 rén|口 kǒu|女 nǚ|子 zǐ|木 mù|水 shuǐ|言 yán|日 rì|月 yuè|心 xīn|心 xīn|手 shǒu|足 zú|草 cǎo|宀 mián|门 mén|辵 chuò|糸 mì|金 jīn|食 shí|火 huǒ|土 tǔ|目 mù|贝 bèi|刀 dāo|力 lì|雨 yǔ|疒 nè|竹 zhú|玉 yù|犬 quǎn|广字头 guǎngzìtóu|走 zǒu|马 mǎ'.split('|');
const dayFor=i=>i<12?8:i<24?15:22;
const field=(i,ch,data)=>{
 const st=data[ch], pick=i===33?[3,4,5]:i===14&&ch==='字'?[0,1,2]:i===15&&ch==='们'?[2,3,4]:i===23&&ch==='员'?[3,4,5,6]:i===25&&ch==='男'?[5,6]:i===20&&ch==='黑'?[8,9,10,11]:st.radStrokes||st.strokes.map((_,k)=>k);
 return `<svg viewBox="-45 -45 1114 1114" role="img" aria-label="${ch}"><g transform="translate(0 900) scale(1 -1)">${st.strokes.map((p,j)=>`<path d="${p}" fill="${pick.includes(j)?'var(--red)':'currentColor'}"/>`).join('')}</g></svg>`
};
const preferred={姐:'姐姐',游:'游泳',学:'学习',校:'学校',起:'起床',馆:'宾馆',饭:'米饭',字:'字',店:'商店',力:'帮助',家:'家',旁:'旁边'};
function findExample(c,D){
 return D.words.find(w=>w.h.includes(c)&&w.h===preferred[c])||D.words.find(w=>w.h===c)||D.words.find(w=>w.h.includes(c));
}
const label=b=>`HSK ${b.lv} · Bài ${String(b.num).padStart(2,'0')} · ${b.title}`;
const link=(i,step=0)=>`<button class="guideLink" data-openlesson="${i}" data-at="${step}">${label(window.course[i])} →</button>`;
const jump=(dest,t)=>`<button class="guideLink" data-jump="${dest}">${t} →</button>`;
const wordLink=w=>`<button class="guideLink" data-lookup="${w.h}">${w.h} · ${w.p}</button>`;
function wordPath(w,days){
 const shapes=[...new Set(w.h)].flatMap(ch=>window.HSKDATA2.RADS.flatMap(([form,name,,chars],i)=>{
   if(!chars.split(' ').includes(ch))return [];
   return [`<button class="btn wordShape" data-jump="part${i}">${field(i,ch,window.strokeData)}<span>${form} · ${name}<small>Ngày ${dayFor(i)} · Xem ví dụ →</small></span></button>`]
 })).join('');
 const b=window.course.find(l=>l.words.includes(w.h));
 const day=days.find(d=>d.tasks.some(t=>t.k==='words'&&t.ids.includes(w.id)));
 return `<div class="learnPath"><b>Học từ này ở đâu?</b><div class="row">${day?jump('d'+day.n,'Ngày '+day.n+' · Từ mới'):''}${b?link(b.i):''}</div>
 ${b?'<small>Bài theo chủ đề giúp bạn dùng từ ngay. Ngày học cho biết khi nào bạn gặp từ trong lịch 56 ngày.</small>':''}
 ${shapes?`<p><b>Nhìn phần tô màu để nhớ chữ</b></p><div class="row">${shapes}</div>`:''}</div>`;
}
function grammarCard(i,inUnit=false,days=[]){
 const day=days.find(d=>d.tasks.some(t=>t.k==='gram'&&t.i===i));
 const [title,definition,apply]=grammarTips[i],b=window.course.find(x=>x.g===i);
 return `<div class="learnPath"><b>${title}</b><p>${definition}</p><div><b>Thử ngay</b> · ${apply}</div>
 <div class="row">${inUnit?jump('g'+i,'Xem bài ngữ pháp đầy đủ'):b?link(b.i,2):'Luyện ở cuối mục này bằng cách ghép câu.'}${day?jump('d'+day.n,'Ngày '+day.n+' · Ngữ pháp'):''}${jump('nm-terms','Tra khái niệm')}</div></div>`;
}
function mount(api){
 const {D,X,$,$$,S,save,goTo,units,setLv,runTask,wordSheet,days,showPlan,py,sayBtn,shuffle,data}=api;
 const dict=Object.fromEntries(D.words.map(w=>[w.h,w]));
 S.intro ||= {position:0,passed:[],seen:[]};
 const prog=S.intro;
 const pages=[
 ['Đọc chữ đầu tiên','Bạn vừa gặp một bạn học. Trước tiên hãy thử gọi người đối diện bằng tiếng Trung.',
 `<div class="focusPair"><span class="zh">你</span><div><strong>${py('nǐ')} ${sayBtn('你')}</strong><div>bạn · người đối diện</div></div></div>
 <p><b>你</b> là chữ viết. <b>nǐ</b> là pinyin để đọc thành tiếng. “Nhĩ” là âm Hán Việt, giúp bạn liên hệ với tiếng Việt.</p>
 <p>Đặt lưỡi như n trong “na”, sau đó nối với i trong “đi”. Nói liền thành một nhịp “ni”, hạ giọng thấp rồi nhấc nhẹ ở cuối.</p>`,
 'Bạn nhìn vào đâu để đọc 你 bằng tiếng Trung?',['nǐ','nhĩ','bạn'],'Pinyin nǐ chỉ cách phát âm. “Bạn” là nghĩa tiếng Việt, “nhĩ” là âm Hán Việt.'],
 ['Dùng tay để giữ thanh','Thanh điệu là đường đi của giọng trong một tiếng. Đổi đường đi có thể làm thay đổi nghĩa.',
 `<div class="toneLab">${['妈 mā · mẹ','麻 má · tê','马 mǎ · ngựa','骂 mà · mắng'].map((t,i)=>`<div><b class="s${i+1}">${graph(i+1)}${t}</b><div>${contour[i+1]}</div><button class="guideLink" data-pitch="${i+1}">♫ Đường giọng</button>${sayBtn(t[0])}</div>`).join('')}</div><p>Đưa tay theo đường cong và ngân một âm a. Nút ♫ phát âm mô phỏng cao độ. Nút loa đọc chữ. Nếu chưa có giọng đọc, hãy tập theo đường vẽ trước.</p>`,
 'Muốn nói “ngựa”, bạn chọn tiếng nào?',['mǎ','mā','mà'],'马 mǎ mang thanh 3. Nhìn dấu nhỏ giống đáy thung lũng để nhớ cách hạ giọng.'],
 ['Ghép thành lời chào','Bạn đã biết 你 (bạn). Ghép với 好 (tốt) để chào một người.',
 `<div class="pairDemo"><div>Viết pinyin<strong>nǐ hǎo</strong><span>3 + 3</span></div>→<div>Nói liền<strong>ní hǎo</strong><span>2 + 3</span></div></div><p>Đây là <b>biến điệu</b>. Khi hai thanh 3 đứng liền trong lời chào này, tiếng đầu đọc đi lên. Viết pinyin vẫn giữ dấu gốc.</p><div class="row"><button class="btn" data-say="你好" data-slow="1">Nghe chậm 你好</button><button class="btn" data-say="你好">Nghe bình thường</button></div>`,
 'Khi nói liền 你好, giọng ở tiếng đầu đi thế nào?',['Đi lên','Ngang cao','Rơi nhanh'],'Hãy đưa tay lên khi nói ní rồi hạ xuống ở hǎo. Thử chào một người mà không nhìn chữ.'],
 ['Nhìn ra phần quen trong chữ','Một chữ có thể gồm nhiều thành phần. Bạn chưa cần nhớ hết 34 hình trong ngày đầu.',
 `<div class="shapeCompare">${['你','他','们'].map(ch=>`<div>${field(0,ch,data)}<span>${ch==='你'?'nǐ · bạn':ch==='他'?'tā · anh ấy':'men · chỉ nhóm'}</span></div>`).join('')}</div><p>Phần đỏ 亻 là dạng đứng của 人 (rén, người). Đây cũng là bộ thủ để tra các chữ trên. Nhìn 亻 giúp liên tưởng tới người nhưng vẫn cần học cách đọc từng từ.</p>`,
 'Hình nào lặp lại ở bên trái cả ba chữ?',['亻','口','木'],'亻 gồm hai nét ở bên trái. Thử tìm lại hình đó trong 住 (zhù, sống ở).'],
 ['Thử nói mà không nhìn mẫu','Hãy tưởng tượng bạn đang đứng trước một bạn học mới. Chào bạn ấy, nói tên mình rồi hỏi lại tên bạn.',
 `<details><summary>Mở lời gợi ý sau khi tự nói</summary><p class="zh">你好！我叫小明。你呢？ ${sayBtn('你好！我叫小明。你呢？')}</p>${py('Nǐ hǎo! Wǒ jiào Xiǎomíng. Nǐ ne?')}<p>Chào bạn! Mình tên Tiểu Minh. Còn bạn? Thay 小明 bằng tên bạn. 呢 đọc nhẹ.</p></details>`,
 'Bạn vừa giới thiệu tên. Hỏi ngắn gọn “Còn bạn?” thế nào?',['你呢？','你好！','谢谢！'],'你呢？ hỏi lại điều vừa nói. Nếu muốn hỏi đầy đủ, dùng 你叫什么名字？']
 ];
 const start=$('#firstSteps');
 function drawIntro(n){
   const [title,goal,content,q,answers,reason]=pages[n];prog.position=n;save();
   start.innerHTML=`<div class="spread"><span class="eyebrow">Buổi đầu tiên · ${n+1}/5</span><button class="guideLink" data-jump="nm-terms">Tra khái niệm</button></div><div class="introTrack">${pages.map((a,i)=>`<button aria-label="Bước ${i+1} · ${a[0]}" class="${i===n?'here':''} ${prog.passed.includes(i)?'passed':''}" data-first="${i}">${i+1} ${prog.passed.includes(i)?'✓':''}</button>`).join('')}</div>
   <div class="introColumns"><div><h2>${title}</h2><p>${goal}</p>${content}</div>
   <div class="introTry"><h3>Thử nhớ lại</h3><p>${q}</p><div class="row">${shuffle(answers).map(t=>`<button class="btn" data-try="${answers.indexOf(t)}">${t}</button>`).join('')}</div><div role="status" id="tryHint"></div>
   <div class="spread">${n?`<button class="guideLink" data-first="${n-1}">← Trước</button>`:''}${n<4?`<button class="btn p" data-first="${n+1}">Tiếp theo →</button>`:link(0)}</div></div></div>`;
   start.onclick=e=>{
     const btn=e.target.closest('[data-try]');
     if(!btn)return;
     const ok=btn.dataset.try==='0';
     if(ok&&!prog.passed.includes(n)){prog.passed.push(n);save();const nav=$('[data-first="'+n+'"]',start);nav.classList.add('passed');nav.textContent=n+1+' ✓'}
     if(ok)$$('[data-try]',start).forEach(x=>x.disabled=true);
     $('#tryHint').innerHTML=`<p><b>${ok?'Đúng rồi!':'Thử lại nhé.'}</b> ${reason}</p>${ok&&prog.passed.length===5?'<strong>Bạn đã trả lời đúng cả 5 bước. Hãy mở bài Gặp bạn mới.</strong>':''}`;
     btn.style.borderColor=ok?'var(--ok)':'var(--red)';
   };
 }
 const labels={'nm-intro':'Nhập môn','nm-syl':'Tách âm tiết','pa-tone':'Bốn thanh','pa-rule':'Biến điệu','pa-init':'Phụ âm đầu','pa-final':'Phần vần','nm-strokes':'Nét chữ','nm-rad':'Bộ thủ','nm-num':'Số đếm','nm-time':'Đồng hồ','w哪儿':'Tra 哪儿','the-nho':'Ôn thẻ','hoi-thoai':'Đóng vai'};
 function concept(t,i){
   const [name,ex,usage,loc]=t;
   const dest=labels[loc]||D.grammar[+loc.slice(1)]?.t;
   return `<details class="topicItem"><summary>${name}</summary><p>${ex}</p><p>${usage}</p><div class="row">${jump(loc,'Học ở '+dest)}${link(topicUnits[i],i>=11&&i<=17?2:0)}</div></details>`;
 }
 function rad(i){
   const [shape,name,meaning,letters]=X.RADS[i], [ch,desc]=composition[i],w=findExample(ch,D);
   const ex=letters.split(' ').map(c=>findExample(c,D));
   return `<article class="component" id="component${i}"><div class="componentHead"><span class="zh">${shape}</span><div><b>${i+1}. ${name}</b><div>${meaning}</div><small>Liên hệ với ${baseForms[i]}</small></div></div>
   <div class="pictureWord">${field(i,ch,data)}<div>${wordLink(w)}<div>${w.v}</div></div></div>
   <p>${desc}</p>
   <details><summary>Xem ${ex.length} ví dụ và cách đọc</summary>${ex.map((v,k)=>`<div class="radExample">${field(i,letters.split(' ')[k],data)}<div>${wordLink(v)}<div>${v.v}</div></div>${sayBtn(v.h)}</div>`).join('')}</details>
   <div class="spread">${jump('d'+dayFor(i),'Ngày '+dayFor(i))}<label><input type="checkbox" data-seen="${i}" ${prog.seen.includes(i)?'checked':''}> Đã nhớ</label></div></article>`
 }
 const grid=$('#rads');
 let activeGroup;
 function showGroup(group,focus){
   const changed=activeGroup!=null && activeGroup!==group;activeGroup=group;if(changed)radQuiz();
   const subset=composition.map((v,i)=>i).filter(i=>group==='all'||(group==='first'&&i<3)||group===String(dayFor(i))||(group==='left'&&!prog.seen.includes(i)));
   $('#radGroups').innerHTML=[['first','3 hình đầu'],['8','Ngày 8 · 1–12'],['15','Ngày 15 · 13–24'],['22','Ngày 22 · 25–34'],['left','Cần ôn'],['all','Tất cả']].map(([key,name])=>`<button class="btn sm" data-rgroup="${key}" aria-pressed="${group===key}">${name}</button>`).join('');
   grid.innerHTML=subset.map(rad).join('')||'<p>Bạn đã đánh dấu nhớ cả 34 hình. Thử nhận diện lại bên dưới.</p>';
   $('#radCount').textContent=prog.seen.length+'/34 hình đã nhớ';
   grid.onchange=e=>{
     if(!e.target.matches('[data-seen]'))return;
     const i=+e.target.dataset.seen;prog.seen=prog.seen.filter(x=>x!==i);if(e.target.checked)prog.seen.push(i);save();
     $('#radCount').textContent=prog.seen.length+'/34 hình đã nhớ';
     if(group==='left')showGroup(group)
   };
   if(focus!=null)$('#component'+focus)?.scrollIntoView({block:'start'});
 }
 let last=-1;
 function radQuiz(){
   const opts=[['他','亻','Dáng người đứng ở bên trái 他 (tā, anh ấy).'],['喝','口','Ô vuông bên trái gợi việc dùng miệng để uống, hē.'],['请','讠','Hai nét bên trái gợi lời nói. 请 (qǐng) dùng khi mời, nhờ.'],['洗','氵','Ba chấm bên trái gợi nước khi rửa, xǐ.'],['想','心','Ở dưới là 心, liên hệ với nghĩ hoặc muốn, xiǎng.'],['茶','艹','Phần trên giống lá. 茶 (chá) nghĩa là trà.'],['跑','⻊','Phía trái gợi hoạt động bằng chân. 跑 (pǎo) là chạy.'],['眼','目','Phía trái có hai nét ngang bên trong. 眼 (yǎn) nghĩa là mắt.'],['猫','犭','Phía trái gợi động vật. 猫 (māo) là mèo.']];
   opts.push(['她','女','Bên trái 她 (tā, cô ấy) là hình 女.'],['笔','⺮','Phần trên của 笔 (bǐ, bút) là hình gợi cây tre.'],['雪','雨','Phần trên của 雪 (xuě, tuyết) là 雨.'],['狗','犭','Bên trái 狗 (gǒu, chó) có phần gợi động vật.']);
   const pool=opts.map((_,i)=>i).filter(i=>{const n=X.RADS.findIndex(r=>r[0]===opts[i][1]);return activeGroup==='first'?n<3:!Number(activeGroup)||String(dayFor(n))===activeGroup});
   last=shuffle(pool.filter(i=>i!==last))[0];
   const [ch,a,reason]=opts[last],choices=shuffle([a,...shuffle([...new Set(opts.map(x=>x[1]))].filter(z=>z!==a)).slice(0,2)]);
   $('#radTest').innerHTML=`<div class="row"><strong class="zh">${ch}</strong><b>Hình nào nằm trong chữ này?</b>${choices.map(x=>`<button class="btn zh" data-test="${x}">${x}</button>`).join('')}<button class="guideLink" data-again>Từ khác →</button></div><div role="status" id="radFb"></div>`;
   $('#radTest').onclick=e=>{const b=e.target.closest('[data-test]');if(e.target.closest('[data-again]'))radQuiz();if(!b)return;const ok=b.dataset.test===a;$('#radFb').innerHTML=ok?`<div class="row">${field(X.RADS.findIndex(r=>r[0]===a),ch,data)}<span>Chính xác! ${reason}</span></div>`:'Thử nhìn lại phần bên trái, phía trên hoặc phía dưới của chữ.'};
 }
 function jumpTo(key){
   if(key.startsWith('part')){
    const i=Number(key.slice(4));
    goTo('nhap-mon',()=>showGroup(String(dayFor(i)),i));
   }else if(key.startsWith('nm-')||key.startsWith('pa-')||key==='firstSteps'){
    goTo(key.startsWith('pa-')?'phat-am':'nhap-mon',()=>$('#'+key)?.scrollIntoView({block:'start'}));
   }else if(/^d\d+$/.test(key))goTo('lo-trinh',()=>showPlan(+key.slice(1)));
   else if(/^g\d+$/.test(key))runTask({},{k:'gram',i:+key.slice(1)});
   else if(key.startsWith('w'))wordSheet(dict[key.slice(1)]);
   else goTo(key)
 }
 document.addEventListener('toggle',e=>{
   if(e.target.open&&e.target.matches('.lineCoach')){const el=e.target.querySelector('[data-pron]');if(!el.hasChildNodes())drawSentence(el,api)}
 },true);
 document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   const x=b.dataset;
   if(x.first!=null){drawIntro(+x.first);start.scrollIntoView({block:'start'})}
   if(x.pitch)playContour(+x.pitch,b);
   if(x.lookup)wordSheet(dict[x.lookup]);
   if(x.jump)jumpTo(x.jump);
   if(x.rgroup)showGroup(x.rgroup);
   if(x.openlesson!=null){const i=+x.openlesson;setLv(String(window.course[i].lv));units.openUnit(i,+x.at)}
 });
 drawIntro(prog.position||0);showGroup('first');radQuiz();
 $('#concepts').innerHTML=topics.map(concept).join('');
 $('#lookConcept').oninput=e=>{
  const base=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
  const q=base(e.target.value.trim());let n=0;
  $$('.topicItem').forEach(t=>{t.hidden=!base(t.textContent).includes(q);if(!t.hidden)n++});
  $('#termResult').textContent=n?'':'Thử “âm”, “từ”, “nét” hoặc “ngữ”.';
 };
 return {showGroup,home:()=>`<div class="introBar"><div><b>${prog.passed.length===5?'Ôn lại buổi đầu':'Mới bắt đầu từ số 0?'}</b><div class="mut">${prog.passed.length}/5 bước · Tập đọc 你 và nói lời chào</div></div><div class="row">${jump('nm-terms','Tra khái niệm') }<button class="btn p" data-jump="firstSteps">${prog.passed.length?'Mở buổi đầu':'Học từ đầu'} →</button></div></div>`};
}
return {initials,finals,topics,grammarTips,composition,segment,wordGuide,wordPath,grammarCard,phraseTools,findExample,mount,field};
})();
