// Render and check a stroke against its bundled median in character coordinates.
window.Ink = (() => {
  let serial=0;
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  function sample(points) {
    const lengths=[0];
    points.slice(1).forEach((x,i)=>lengths.push(lengths[i]+dist(points[i],x)));
    const length=lengths.at(-1);
    const pts=Array.from({length:19},(_,j)=>{
      const t=j*length/18;
      let k=1;
      while(k<lengths.length-1 && lengths[k]<t) k++;
      const ratio=(t-lengths[k-1])/(lengths[k]-lengths[k-1]||1);
      return points[k-1].map((v,i)=>v+(points[k][i]-v)*ratio);
    });
    return {pts,length};
  }
  function matches(track,median) {
    if(track.length<2 || median.length<2) return false;
    const a=sample(track), b=sample(median);
    const tolerance=Math.min(132,60+b.length*.17);
    const error=a.pts.map((p,i)=>dist(p,b.pts[i]));
    return a.length>b.length*.48 && a.length<b.length*1.8 &&
      error[0]<tolerance && error.at(-1)<tolerance &&
      error.reduce((s,v)=>s+v,0)/error.length<tolerance*.74 &&
      dist(track[0],median[0])+dist(track.at(-1),median.at(-1))<dist(track.at(-1),median[0])+dist(track[0],median.at(-1));
  }
  function describeStroke(med, isRad) {
    if (!med || med.length < 2) return isRad ? 'nét thuộc bộ thủ (màu đỏ)' : 'nét chính';
    const a = med[0], b = med[med.length - 1], dx = b[0] - a[0], dy = b[1] - a[1];
    let dir = 'nét gập/cong';
    if (med.length >= 4 && Math.abs(dx) > 90 && Math.abs(dy) > 90) dir = 'nét gập / móc (đổi hướng)';
    else if (Math.abs(dx) > Math.abs(dy) * 1.9) dir = dx > 0 ? 'nét ngang (trái → phải)' : 'nét kéo ngang';
    else if (Math.abs(dy) > Math.abs(dx) * 1.9) dir = dy < 0 ? 'nét sổ (trên → dưới)' : 'nét hất lên';
    else if (dx < 0 && dy < 0) dir = 'nét phẩy (trên phải → dưới trái)';
    else if (dx > 0 && dy < 0) dir = Math.hypot(dx, dy) < 170 ? 'nét chấm' : 'nét mác (trên trái → dưới phải)';
    else if (dx > 0 && dy > 0) dir = 'nét hất (dưới trái → trên phải)';
    return dir + (isRad ? ' · thuộc bộ thủ (đỏ)' : '');
  }
  function create(el,data,opt) {
    const uid='ink'+(++serial)+'-', m=data.medians, paths=data.strokes;
    const svg=`<svg viewBox="-55 -55 1134 1134" style="width:100%;height:100%;position:absolute;inset:0" aria-hidden="true">
    <g transform="translate(0 900) scale(1 -1)">
    <g class="outline" fill="currentColor" opacity=".14">${paths.map(d=>`<path d="${d}"/>`).join('')}</g>
    ${paths.map((d,i)=>`<clipPath id="${uid+i}"><path d="${d}"/></clipPath><path class="stroke" clip-path="url(#${uid+i})" d="M${m[i].join(' L')}" fill="none" stroke="${data.radStrokes?.includes(i)?'var(--red)':'currentColor'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="280" pathLength="1" stroke-dasharray="1 1" visibility="hidden"/>`).join('')}
    <path class="hint" fill="none" stroke="var(--red)" stroke-width="30" stroke-linecap="round" opacity=".6"/>
    <path class="trail" fill="none" stroke="var(--red)" stroke-linecap="round" stroke-linejoin="round" stroke-width="48"/></g></svg>`;
    el.innerHTML=svg;
    const root=el.firstElementChild, lines=[...root.querySelectorAll('.stroke')],outline=root.querySelector('.outline'),hint=root.querySelector('.hint'),trail=root.querySelector('.trail');
    let token=0,quiz=null,points=[],pointer,index,miss,tries;
    function clear(){
      token++; quiz=null; points=[]; pointer=null; root.style.touchAction='auto';
      trail.removeAttribute('d'); hint.removeAttribute('d');
      lines.forEach(p=>{p.getAnimations().forEach(a=>a.cancel());p.setAttribute('visibility','hidden')});
    }
    async function show(i,cb) {
      const p=lines[i];
      p.setAttribute('visibility','visible');
      if(p.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await p.animate([{strokeDashoffset:'1'},{strokeDashoffset:'0'}],{duration:Math.min(680,190+p.getTotalLength()*.55)}).finished.catch(()=>{});
      }
      cb?.onComplete?.();
    }
    function coord(e) {
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(root.getScreenCTM().inverse());
      return [p.x,900-p.y];
    }
    root.onpointerdown=e=>{
      if(!quiz||pointer!=null)return;
      root.setPointerCapture(pointer=e.pointerId);
      points=[coord(e)];
    };
    root.onpointermove=e=>{
      if(pointer!==e.pointerId)return;
      points.push(coord(e));trail.setAttribute('d','M'+points.join(' L'));
    };
    root.onpointercancel=()=>{pointer=null;trail.removeAttribute('d')};
    root.onpointerup=e=>{
      if(!quiz||pointer!==e.pointerId)return;
      pointer=null; points.push(coord(e));trail.removeAttribute('d');
      if(!matches(points,m[index])){
        miss++; quiz.onMistake?.({index,total:lines.length,desc:describeStroke(m[index],data.radStrokes?.includes(index))});
        if(++tries>=2)hint.setAttribute('d','M'+m[index].join(' L'));
        return;
      }
      hint.removeAttribute('d');tries=0;
      lines[index++].setAttribute('visibility','visible');
      if(index<lines.length)quiz.onStroke?.({index,total:lines.length,desc:describeStroke(m[index],data.radStrokes?.includes(index))});
      if(index===lines.length){const done=quiz; quiz=null;root.style.touchAction='auto';done.onComplete({totalMistakes:miss})}
    };
    outline.style.display=opt.showOutline===false?'none':'';
    return {cancelQuiz:clear,hideCharacter:clear,animateStroke:show,
      async animateCharacter(){
        clear();const t=token;
        for(let i=0;i<lines.length&&t===token&&root.isConnected;i++)await show(i);
      },
      quiz(config){clear();quiz=config;miss=tries=index=0;root.style.touchAction='none';quiz.onStroke?.({index:0,total:lines.length,desc:describeStroke(m[0],data.radStrokes?.includes(0))})},
      describe(i){return describeStroke(m[i],data.radStrokes?.includes(i))},
      showOutline(){outline.style.display=''},hideOutline(){outline.style.display='none'}
    };
  }
  return {create,matches};
})();
