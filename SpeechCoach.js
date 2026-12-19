/* Module Chấm Phát Âm & Hội Thoại (Cấp 1 Miễn phí + Cấp 2 AI Giảng viên Gemini Audio):
   - Cấp 1: Đối chiếu từng chữ Hán + phân tích chênh lệch Pinyin (phụ âm, vần, thanh điệu, đồng âm)
   - Cấp 2: Gửi trực tiếp tệp âm thanh WAV tới Gemini Audio (API Key cá nhân lưu cục bộ trên máy)
*/
window.HSKSpeechCoach = (function () {
  const TONE_MAP = {
    'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4',
    'ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4',
    'ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4','ü':'v'
  };
  const INITIALS = ['zh','ch','sh','b','p','m','f','d','t','n','l','g','k','h','j','q','x','r','z','c','s'];

  // Bảng tra ngược 1 chữ Hán -> danh sách [âm_không_dấu, thanh]
  let CHAR_PY = null;

  function toBaseTone(syl) {
    let base = '', tone = 5;
    for (const ch of String(syl).toLowerCase()) {
      if (TONE_MAP[ch]) {
        const m = TONE_MAP[ch];
        base += m[0];
        if (m[1]) tone = +m[1];
      } else if (/[a-z]/.test(ch)) {
        base += ch;
      }
    }
    return { base, tone };
  }

  function splitOnsetFinal(base) {
    const clean = base.replace(/r$/, '');
    const ini = INITIALS.find(x => clean.startsWith(x)) || '';
    const fin = clean.slice(ini.length);
    return [ini, fin];
  }

  function initLookup(D, X, Guide, api) {
    if (CHAR_PY) return;
    CHAR_PY = new Map();
    const add = (ch, base, tone) => {
      if (!/\p{Script=Han}/u.test(ch) || !base) return;
      if (!CHAR_PY.has(ch)) CHAR_PY.set(ch, []);
      const arr = CHAR_PY.get(ch);
      if (!arr.some(x => x.base === base && x.tone === tone)) arr.push({ base, tone });
    };
    // 1. Nạp từ bảng 400+ âm tiết X.SYL (phủ rất rộng các chữ đồng âm ngoài HSK!)
    if (X && X.SYL) {
      for (const [sy, chars] of Object.entries(X.SYL)) {
        const base = sy.replace(/ü/g, 'v');
        chars.forEach((ch, idx) => { if (ch) add(ch, base, idx + 1); });
      }
    }
    // 2. Nạp từ 307 từ vựng HSK 1–2 và toàn bộ câu mẫu
    const ingest = (z, p) => {
      try {
        const chars = [...z].filter(c => /\p{Script=Han}/u.test(c));
        const bits = Guide.segment(p, api);
        let j = 0;
        const mapped = [];
        for (const b of bits) {
          const start = j; j += b.r ? 2 : 1;
          mapped.push([chars.slice(start, j).join(''), b]);
        }
        if (j === chars.length) {
          for (const [ch, b] of mapped) {
            if (ch.length === 1) add(ch, b.base.replace(/ü/g, 'v'), b.t || 5);
          }
        }
      } catch {}
    };
    if (D && D.words) D.words.forEach(w => ingest(w.h, w.p));
    if (D && D.sentences) D.sentences.forEach(s => ingest(s.z, s.p));
    if (D && D.dialogues) D.dialogues.forEach(d => d.l.forEach(l => ingest(l[1], l[2])));
    if (X && X.EXTRA) X.EXTRA.forEach(e => ingest(e[0], e[1]));
    // 3. Bổ sung các chữ ASR rất hay xuất hiện trong khẩu ngữ HSK 1–2 để tăng độ chính xác chẩn đoán lỗi Việt
    const COMMON = '怕pa4|吧ba5|呀ya5|啊a5|嗯en2|哦o4|哈ha1|她ta1|它ta1|再zai4|座zuo4|事shi4|试shi4|世shi4|室shi4|实shi2|食shi2|知zhi1|只zhi3|之zhi1|值zhi2|自zi4|次ci4|词ci2|此ci3|清qing1|轻qing1|亲qin1|近jin4|经jing1|精jing1|真zhen1|正zheng4|争zheng1|整zheng3|成cheng2|城cheng2|陈chen2|神shen2|身shen1|声sheng1|生sheng1|省sheng3|分fen1|风feng1|丰feng1|封feng1|本ben3|笨ben4|梦meng4|难nan2|蓝lan2|兰lan2|拉la1|辣la4|奶nai3|耐nai4|绿lv4|律lv4|旅lv3|努nu3|怒nu4|区qu1|取qu3|曲qu3|趣qu4|需xu1|许xu3|须xu1|厅ting1|停ting2|定ding4|顶ding3|丁ding1|心xin1|信xin4|兴xing4|行xing2|形xing2|性xing4|辛xin1|音yin1|银yin2|引yin3|印yin4|应ying1|迎ying2|影ying3|硬ying4|英ying1|平ping2|瓶ping2|评ping2|贫pin2|品pin3|民min2|明ming2|名ming2|命ming4|冰bing1|病bing4|并bing4|跟gen1|更geng4|根gen1|班ban1|帮bang1|办ban4|半ban4|棒bang4|旁pang2|胖pang4|盘pan2|盼pan4|谈tan2|汤tang1|糖tang2|躺tang3|烫tang4|但dan4|当dang1|蛋dan4|党dang3|单dan1|干gan1|刚gang1|感gan3|港gang3|钢gang1|看kan4|康kang1|抗kang4|汉han4|航hang2|行hang2|寒han2|山shan1|商shang1|伤shang1|善shan4|闪shan3|三san1|桑sang1|散san4|伞san3|战zhan4|张zhang1|站zhan4|长zhang3|掌zhang3|咱zan2|脏zang1|藏zang4|产chan3|长chang2|唱chang4|场chang3|常chang2|餐can1|藏cang2|惨can3|万wan4|王wang2|完wan2|网wang3|晚wan3|忘wang4|望wang4|安an1|昂ang2|按an4';
    for (const pair of COMMON.split('|')) {
      const m = pair.match(/^(.)([a-z]+)(\d)$/);
      if (m) add(m[1], m[2], +m[3]);
    }
  }

  // Chẩn đoán lỗi phát âm đặc thù của người Việt giữa âm chuẩn (exp) và âm máy nghe được (got)
  function diagnosePhonetic(expChar, expText, gotChar, gotList) {
    const exp = toBaseTone(expText);
    if (!gotList || !gotList.length) return { status: 'miss', msg: `Chữ ${expChar} (${expText}) bị nghe thành "${gotChar}" — hãy đọc rõ âm đầu và vần hơn.` };

    // Kiểm tra đồng âm hoàn toàn (ví dụ 他 vs 她, 做 vs 坐, 在 vs 再)
    if (gotList.some(g => g.base === exp.base && (g.tone === exp.tone || exp.tone === 5))) {
      return { status: 'near', msg: `Đọc đúng âm "${expText}" (máy gõ sang chữ đồng âm ${gotChar}, phát âm đạt!).` };
    }
    // Cùng vần + phụ âm đầu, chỉ lệch thanh điệu
    const sameBase = gotList.find(g => g.base === exp.base);
    if (sameBase) {
      return { status: 'warn', msg: `Chữ ${expChar} (${expText}): đúng âm tiết "${exp.base}" nhưng bị lệch thanh ${exp.tone} → thanh ${sameBase.tone} (nghe thành ${gotChar}).` };
    }

    // Phân tích lỗi phụ âm & vận mẫu kinh điển của người Việt
    const [ei, ef] = splitOnsetFinal(exp.base);
    const best = gotList[0];
    const [gi, gf] = splitOnsetFinal(best.base);
    const pairs = [
      [['b','p'], 'nhầm cặp bật hơi b / p (đặt tay trước miệng kiểm tra luồng hơi).'],
      [['d','t'], 'nhầm cặp bật hơi d / t (t bật hơi mạnh như “th”, d không hơi).'],
      [['g','k'], 'nhầm cặp bật hơi g / k (k bật mạnh từ cuống lưỡi).'],
      [['j','q'], 'nhầm cặp bật hơi j / q (cùng mặt lưỡi, q bật hơi rõ).'],
      [['zh','ch'], 'nhầm cặp bật hơi zh / ch (cùng cong lưỡi, ch đẩy hơi mạnh).'],
      [['z','c'], 'nhầm cặp bật hơi z / c (cùng đầu lưỡi thẳng, c bật hơi mạnh).'],
      [['zh','z'], 'nhầm uốn lưỡi zh với đầu lưỡi thẳng z.'],
      [['ch','c'], 'nhầm uốn lưỡi ch với đầu lưỡi thẳng c.'],
      [['sh','s'], 'nhầm uốn lưỡi sh với đầu lưỡi thẳng s.'],
      [['sh','x'], 'nhầm uốn lưỡi sh với mặt lưỡi x.'],
      [['j','z'], 'nhầm mặt lưỡi j với đầu lưỡi z.'],
      [['n','l'], 'nhầm phụ âm đầu n và l.']
    ];
    for (const [[a, b], tip] of pairs) {
      if ((ei === a && gi === b) || (ei === b && gi === a)) {
        return { status: 'warn', msg: `Chữ ${expChar} (${expText}) nghe giống "${gotChar}": ${tip}` };
      }
    }
    // Lỗi vần mũi -n vs -ng
    if ((ef + 'g' === gf) || (gf + 'g' === ef)) {
      return { status: 'warn', msg: `Chữ ${expChar} (${expText}) nghe giống "${gotChar}": nhầm vần mũi trước -n và mũi sau -ng (${ef} vs ${gf}).` };
    }
    // Lỗi u vs ü (v)
    if ((ef.includes('v') && gf.includes('u')) || (ef.includes('u') && gf.includes('v'))) {
      return { status: 'warn', msg: `Chữ ${expChar} (${expText}) nghe giống "${gotChar}": chú ý tròn môi cho vần ü (lưỡi ở vị trí i, môi tròn như u).` };
    }
    return { status: 'miss', msg: `Chữ ${expChar} (${expText}) bị nhận thành "${gotChar}" (${best.base}) — hãy nghe chậm và đọc lại rõ từng nhịp.` };
  }

  // Cấp 1: Chấm phát âm cả câu chi tiết từng chữ bằng căn chỉnh quy hoạch động (Needleman-Wunsch / Levenshtein)
  function evaluateText(targetZh, targetPy, heardZh, ctx) {
    initLookup(ctx.D, ctx.X, ctx.Guide, ctx.api);
    const tChars = [...targetZh].filter(c => /\p{Script=Han}/u.test(c));
    const hChars = [...(heardZh || '')].filter(c => /\p{Script=Han}/u.test(c));
    const bits = ctx.Guide.segment(targetPy, ctx.api);
    // Gán Pinyin cho từng chữ mục tiêu
    const tPys = [];
    let bi = 0;
    for (const b of bits) {
      if (b.r) { tPys.push(b.text); tPys.push('r'); bi += 2; }
      else { tPys.push(b.text); bi += 1; }
    }
    const n = tChars.length, m = hChars.length;
    if (!n) return { score: 0, items: [], advice: ['Không tìm thấy chữ Hán mục tiêu.'], heard: heardZh };

    // DP căn chỉnh tối ưu giữa tChars[0..n-1] và hChars[0..m-1]
    const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    const bt = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) { dp[i][0] = i * 2; bt[i][0] = 1; }
    for (let j = 1; j <= m; j++) { dp[0][j] = j * 2; bt[0][j] = 2; }
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        let cost = 2.4;
        if (tChars[i - 1] === hChars[j - 1]) cost = 0;
        else {
          const exp = toBaseTone(tPys[i - 1] || '');
          const gl = CHAR_PY.get(hChars[j - 1]) || [];
          if (gl.some(g => g.base === exp.base && (g.tone === exp.tone || exp.tone === 5))) cost = 0.25;
          else if (gl.some(g => g.base === exp.base)) cost = 1.1;
          else cost = 2.2;
        }
        const sub = dp[i - 1][j - 1] + cost;
        const del = dp[i - 1][j] + 2;
        const ins = dp[i][j - 1] + 2;
        if (sub <= del && sub <= ins) { dp[i][j] = sub; bt[i][j] = 0; }
        else if (del <= ins) { dp[i][j] = del; bt[i][j] = 1; }
        else { dp[i][j] = ins; bt[i][j] = 2; }
      }
    }
    const aligned = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && bt[i][j] === 0) { aligned.unshift([i - 1, j - 1]); i--; j--; }
      else if (i > 0 && (j === 0 || bt[i][j] === 1)) { aligned.unshift([i - 1, -1]); i--; }
      else { j--; }
    }

    let pts = 0;
    const items = [], advice = [];
    for (const [ti, hi] of aligned) {
      const ch = tChars[ti], py = tPys[ti] || '';
      if (hi < 0) {
        items.push({ ch, py, got: '', status: 'miss' });
        advice.push(`Thiếu chữ ${ch} (${py}) — bạn đọc hơi nhanh hoặc bị nuốt âm này.`);
      } else if (hChars[hi] === ch) {
        pts += 1;
        items.push({ ch, py, got: hChars[hi], status: 'ok' });
      } else {
        const diag = diagnosePhonetic(ch, py, hChars[hi], CHAR_PY.get(hChars[hi]));
        if (diag.status === 'near') pts += 0.95;
        else if (diag.status === 'warn') pts += 0.55;
        items.push({ ch, py, got: hChars[hi], status: diag.status });
        if (diag.status !== 'near') advice.push(diag.msg);
      }
    }
    const score = Math.round((pts / n) * 100);
    const summary = score >= 90 ? 'Xuất sắc! Phát âm rõ ràng và chính xác.'
      : score >= 75 ? 'Khá tốt! Chỉ cần chỉnh nhẹ vài âm được đánh dấu bên dưới.'
      : score >= 50 ? 'Tạm ổn. Hãy nghe chậm và sửa các chữ màu cam/đỏ.'
      : 'Chưa rõ câu mục tiêu. Hãy nghe mẫu chậm 2 lần rồi đọc lại từng cụm ngắn.';
    return { score, summary, items, advice: [...new Set(advice)].slice(0, 5), heard: heardZh || '' };
  }

  // Mã hóa Float32Array PCM sang chuỗi Base64 WAV 12kHz mono siêu nhẹ (~24KB/giây) để gửi Gemini Audio
  function pcmToWavBase64(samples, sr) {
    const targetSr = Math.min(sr, 16000);
    const ratio = sr / targetSr;
    const len = Math.floor(samples.length / ratio);
    const buf = new ArrayBuffer(44 + len * 2);
    const v = new DataView(buf);
    const str = (off, s) => { for (let k = 0; k < s.length; k++) v.setUint8(off + k, s.charCodeAt(k)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + len * 2, true); str(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, targetSr, true); v.setUint32(28, targetSr * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, len * 2, true);
    for (let k = 0; k < len; k++) {
      const idx = Math.min(samples.length - 1, Math.floor(k * ratio));
      v.setInt16(44 + k * 2, Math.max(-1, Math.min(1, samples[idx])) * 32767, true);
    }
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let k = 0; k < bytes.length; k += 8192) {
      bin += String.fromCharCode(...bytes.subarray(k, k + 8192));
    }
    return btoa(bin);
  }

  // Cấp 2: Gọi Gemini Audio API trực tiếp từ trình duyệt bằng API Key cá nhân của người học
  async function gradeWithGemini({ apiKey, model = 'gemini-2.5-flash', wavBase64, targetZh, targetPy, targetVi, contextPrompt = '' }) {
    if (!apiKey) throw new Error('Chưa nhập Gemini API Key. Bấm biểu tượng ⚙ trên thanh công cụ để dán key miễn phí.');
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
    const prompt = `Bạn là giảng viên tiếng Trung HSK 1-2 có 20 năm kinh nghiệm dạy học viên Việt Nam.
Hãy NGHE KỸ bản thu âm tiếng Trung đính kèm và chấm phát âm thật trung thực, chi tiết, mang tính sư phạm cao (không chấm quá dễ dãi nếu người nói phát âm sai thanh điệu, thiếu bật hơi, chưa cong lưỡi hoặc đọc sai từ).

Câu mục tiêu học viên cần nói:
- Chữ Hán: ${targetZh}
- Pinyin: ${targetPy}
- Nghĩa tiếng Việt: ${targetVi || '(xem câu chữ Hán)'}
${contextPrompt ? `- Ngữ cảnh hội thoại: ${contextPrompt}` : ''}

Hãy trả về DUY NHẤT một đối tượng JSON đúng cấu trúc sau (bằng tiếng Việt có dấu):
{
  "overallScore": <số nguyên 0-100>,
  "toneScore": <số nguyên 0-100 về thanh điệu & biến điệu>,
  "soundScore": <số nguyên 0-100 về phụ âm đầu & vần>,
  "fluencyScore": <số nguyên 0-100 về độ tự nhiên & nhịp ngắt>,
  "heardText": "<chữ Hán hoặc mô tả những gì bạn thực sự nghe được trong file âm thanh>",
  "verdict": "<nhận xét tổng quan 1 câu ngắn>",
  "strengths": "<1-2 điểm người học làm tốt>",
  "issues": [
    {
      "char": "<chữ hoặc âm có lỗi>",
      "expected": "<cách đọc chuẩn>",
      "problem": "<lỗi thực tế nghe được>",
      "howToFix": "<hướng dẫn cụ thể vị trí môi, lưỡi, hơi bật hoặc đường giọng>"
    }
  ],
  "nextTip": "<1 lời khuyên hành động ngay cho lượt đọc tiếp theo>"
}
Nếu bản ghi âm im lặng, quá ồn hoặc không nói tiếng Trung, hãy chấm overallScore dưới 20 và nêu rõ trong verdict.`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: 'audio/wav', data: wavBase64 } }
          ]
        }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json'
        }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || `Lỗi API (${res.status})`;
      if (res.status === 429) throw new Error('Đã chạm giới hạn lượt gọi miễn phí (429). Chờ 1 phút thử lại hoặc dùng Cấp 1 miễn phí không giới hạn.');
      if (res.status === 400 || res.status === 403) throw new Error('API Key không hợp lệ hoặc model chưa bật (' + msg + '). Kiểm tra lại trong ⚙ Cài đặt.');
      throw new Error(msg);
    }
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = raw.replace(/^```json\s*|\s*```$/g, '').trim();
    return JSON.parse(cleaned);
  }

  async function testGeminiKey(apiKey, model = 'gemini-2.5-flash') {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Trả lời đúng 2 từ: Sẵn sàng' }] }] })
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data?.error?.message || `HTTP ${res.status}`);
    }
    return true;
  }

  function renderC1HTML(r, esc) {
    const cls = s => s === 'ok' ? 'scOk' : s === 'near' ? 'scNear' : s === 'warn' ? 'scWarn' : 'scMiss';
    const badgeCls = r.score >= 85 ? 'good' : '';
    return `<div class="scCard">
      <div class="spread"><b>Kết quả chấm từng chữ (Cấp 1 · Miễn phí)</b><span class="scScore ${badgeCls}">${r.score}/100</span></div>
      <p style="margin:6px 0">${esc(r.summary)}</p>
      <div class="scChars">${r.items.map(it => `<span class="scTok ${cls(it.status)}" title="${esc(it.got ? 'Nghe được: ' + it.got : 'Chưa nghe rõ')}"><b class="zh">${esc(it.ch)}</b><small>${esc(it.py)}</small></span>`).join('')}</div>
      <div class="mut" style="font-size:13px;margin:6px 0">Máy nghe được: <b class="zh" style="color:var(--ink);font-size:17px">${esc(r.heard || '(chưa nghe rõ)')}</b> · <span class="scLegend"><i class="scOk"></i>Chuẩn <i class="scNear"></i>Đồng âm <i class="scWarn"></i>Lệch âm/thanh <i class="scMiss"></i>Thiếu/Sai</span></div>
      ${r.advice.length ? `<div class="scTips"><b>Cần cải thiện:</b><ul>${r.advice.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>` : '<div class="scGoodNote">✓ Không phát hiện lỗi phụ âm hay thanh điệu nổi bật!</div>'}
    </div>`;
  }

  function renderAIHTML(ai, esc) {
    const score = Number(ai.overallScore) || 0;
    const issues = Array.isArray(ai.issues) ? ai.issues : [];
    return `<div class="scCard scAI">
      <div class="spread"><b>🎓 Nhận xét của AI Giảng viên (Cấp 2 · Nghe trực tiếp)</b><span class="scScore ${score >= 80 ? 'good' : ''}">${score}/100</span></div>
      <p style="margin:6px 0"><b>${esc(ai.verdict || '')}</b></p>
      <div class="scBars">
        <div><span>Thanh điệu</span><div class="bar"><i style="width:${Number(ai.toneScore) || 0}%"></i></div><b>${Number(ai.toneScore) || 0}</b></div>
        <div><span>Phụ âm &amp; Vần</span><div class="bar"><i style="width:${Number(ai.soundScore) || 0}%"></i></div><b>${Number(ai.soundScore) || 0}</b></div>
        <div><span>Độ tự nhiên</span><div class="bar"><i style="width:${Number(ai.fluencyScore) || 0}%"></i></div><b>${Number(ai.fluencyScore) || 0}</b></div>
      </div>
      ${ai.heardText ? `<div class="mut" style="font-size:13.5px;margin:6px 0">AI nghe thấy: <span class="zh" style="color:var(--ink);font-size:17px">${esc(ai.heardText)}</span></div>` : ''}
      ${ai.strengths ? `<div class="scGoodNote"><b>Điểm tốt:</b> ${esc(ai.strengths)}</div>` : ''}
      ${issues.length ? `<div class="scTips"><b>Chi tiết cần sửa:</b><ul>${issues.map(it => `<li><b class="zh" style="font-size:17px">${esc(it.char || '')}</b> (${esc(it.expected || '')}): ${esc(it.problem || '')} → <i>${esc(it.howToFix || '')}</i></li>`).join('')}</ul></div>` : ''}
      ${ai.nextTip ? `<div class="pedNote" style="margin:8px 0 0"><b>Thử ngay lượt tới:</b> ${esc(ai.nextTip)}</div>` : ''}
    </div>`;
  }

  return { initLookup, evaluateText, pcmToWavBase64, gradeWithGemini, testGeminiKey, renderC1HTML, renderAIHTML };
})();
