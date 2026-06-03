/* AddressBox custom SVG charts */
const { useState, useRef, useEffect, useLayoutEffect, useMemo } = React;

/* hook: measured width of a ref */
function useWidth(){
  const ref = useRef(null);
  const [w, setW] = useState(640);
  useLayoutEffect(()=>{
    if(!ref.current) return;
    const ro = new ResizeObserver(es=>{ for(const e of es) setW(e.contentRect.width); });
    ro.observe(ref.current);
    setW(ref.current.clientWidth);
    return ()=>ro.disconnect();
  },[]);
  return [ref, w];
}

/* ---------- AREA / LINE CHART with crosshair tooltip ---------- */
function AreaChart({ data, labels, height=240, color='#F26722', fmt=(v)=>v, valLabel='', yTicks=4, compare=null }){
  const [ref, W] = useWidth();
  const [hover, setHover] = useState(null);
  const padL=46, padR=14, padT=14, padB=26;
  const H = height;
  const innerW = Math.max(10, W - padL - padR);
  const innerH = H - padT - padB;
  const max = Math.max(...data, ...(compare||[])) * 1.12 || 1;
  const min = 0;
  const x = i => padL + (data.length<=1?0:(i/(data.length-1))*innerW);
  const y = v => padT + innerH - ((v-min)/(max-min))*innerH;

  const linePath = data.map((d,i)=>`${i===0?'M':'L'}${x(i)},${y(d)}`).join(' ');
  const areaPath = `${linePath} L${x(data.length-1)},${padT+innerH} L${x(0)},${padT+innerH} Z`;
  const cmpPath = compare ? compare.map((d,i)=>`${i===0?'M':'L'}${x(i)},${y(d)}`).join(' ') : null;

  const gid = useMemo(()=>'g'+Math.random().toString(36).slice(2,8),[]);
  const ticks = Array.from({length:yTicks+1},(_,i)=>min+(max-min)*(i/yTicks));

  function move(e){
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    let idx = Math.round(((mx-padL)/innerW)*(data.length-1));
    idx = Math.max(0, Math.min(data.length-1, idx));
    setHover(idx);
  }
  const [drawn,setDrawn]=useState(true);

  return (
    <div ref={ref} style={{position:'relative', width:'100%'}}>
      <svg width={W} height={H} onMouseMove={move} onMouseLeave={()=>setHover(null)} style={{display:'block'}}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22"/>
            <stop offset="100%" stopColor={color} stopOpacity="0"/>
          </linearGradient>
        </defs>
        {ticks.map((t,i)=>(
          <g key={i}>
            <line x1={padL} x2={W-padR} y1={y(t)} y2={y(t)} stroke="#EDF0F3" strokeWidth="1"/>
            <text x={padL-10} y={y(t)+4} textAnchor="end" fontSize="10.5" fill="#9AA6B1" fontWeight="600">{fmt(t)}</text>
          </g>
        ))}
        {labels.map((l,i)=> (i%2===0 || data.length<=7) ? (
          <text key={i} x={x(i)} y={H-7} textAnchor="middle" fontSize="10.5" fill="#9AA6B1" fontWeight="600">{l}</text>
        ) : null)}
        {cmpPath && <path d={cmpPath} fill="none" stroke="#C7D0D8" strokeWidth="2" strokeDasharray="4 4"/>}
        <path d={areaPath} fill={`url(#${gid})`} style={{opacity:drawn?1:0, transition:'opacity .6s ease'}}/>
        <path d={linePath} fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"
          style={{strokeDasharray:2000, strokeDashoffset:drawn?0:2000, transition:'stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)'}}/>
        {hover!==null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={padT} y2={padT+innerH} stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.5"/>
            <circle cx={x(hover)} cy={y(data[hover])} r="5.5" fill="#fff" stroke={color} strokeWidth="2.6"/>
          </g>
        )}
      </svg>
      {hover!==null && (
        <div className="chart-tip" style={{ left: Math.min(Math.max(x(hover), 60), W-60), top: y(data[hover]) }}>
          <div className="ct-lab">{labels[hover]}</div>
          <div className="ct-val">{valLabel}{fmt(data[hover])}{compare && <small> · prev {fmt(compare[hover])}</small>}</div>
        </div>
      )}
    </div>
  );
}

/* ---------- MINI SPARKLINE (for KPI cards) ---------- */
function Spark({ data, color='#F26722', w=110, h=40, fill=true }){
  const max=Math.max(...data), min=Math.min(...data);
  const rng=(max-min)||1;
  const x=i=>(i/(data.length-1))*w;
  const y=v=>h-4-((v-min)/rng)*(h-8);
  const line=data.map((d,i)=>`${i===0?'M':'L'}${x(i)},${y(d)}`).join(' ');
  const area=`${line} L${w},${h} L0,${h} Z`;
  const gid=useMemo(()=>'s'+Math.random().toString(36).slice(2,8),[]);
  return (
    <svg width={w} height={h} className="kpi-spark">
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity="0.18"/><stop offset="100%" stopColor={color} stopOpacity="0"/>
      </linearGradient></defs>
      {fill && <path d={area} fill={`url(#${gid})`}/>}
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ---------- DONUT ---------- */
function Donut({ segments, size=180, thickness=26, center }){
  const total=segments.reduce((a,s)=>a+s.value,0)||1;
  const r=(size-thickness)/2, cx=size/2, cy=size/2, C=2*Math.PI*r;
  let off=0;
  const [hover,setHover]=useState(null);
  return (
    <div style={{position:'relative', width:size, height:size}}>
      <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#EDF0F3" strokeWidth={thickness}/>
        {segments.map((s,i)=>{
          const len=(s.value/total)*C;
          const el=(
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color}
              strokeWidth={hover===i?thickness+3:thickness} strokeDasharray={`${len} ${C-len}`} strokeDashoffset={-off}
              strokeLinecap="butt" style={{transition:'stroke-width .15s', cursor:'pointer'}}
              onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(null)}/>
          );
          off+=len; return el;
        })}
      </svg>
      <div style={{position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center'}}>
        {center || (hover!==null ? (
          <React.Fragment>
            <div className="disp" style={{fontSize:24, fontWeight:700, color:'#1A2A36'}}>{Math.round(segments[hover].value/total*100)}%</div>
            <div style={{fontSize:11.5, color:'#7B8895', fontWeight:600}}>{segments[hover].name}</div>
          </React.Fragment>
        ):(
          <React.Fragment>
            <div className="disp" style={{fontSize:26, fontWeight:700, color:'#1A2A36'}}>{total}</div>
            <div style={{fontSize:11, color:'#9AA6B1', fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em'}}>Units</div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ---------- HEALTH GAUGE (semi radial) ---------- */
function Gauge({ value, size=180, label='Health Score' }){
  const r=(size-22)/2, cx=size/2, cy=size/2;
  const C=2*Math.PI*r;
  const arc=0.75; // 270deg
  const dash=C*arc;
  const col = value>=85?'#119C6A':value>=70?'#F26722':value>=50?'#E8A013':'#E04848';
  const [v,setV]=useState(value);
  return (
    <div style={{position:'relative', width:size, height:size}}>
      <svg width={size} height={size} style={{transform:'rotate(135deg)'}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#EDF0F3" strokeWidth="14" strokeLinecap="round"
          strokeDasharray={`${dash} ${C}`}/>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth="14" strokeLinecap="round"
          strokeDasharray={`${dash*(v/100)} ${C}`} style={{transition:'stroke-dasharray 1.1s cubic-bezier(.4,0,.2,1)'}}/>
      </svg>
      <div style={{position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center'}}>
        <div className="health-num" style={{color:col}}>{Math.round(v)}</div>
        <div style={{fontSize:11, color:'#7B8895', fontWeight:700, textTransform:'uppercase', letterSpacing:'.05em', marginTop:2}}>{label}</div>
      </div>
    </div>
  );
}

/* ---------- GROUPED / SINGLE BARS ---------- */
function Bars({ data, height=200, color='#F26722', fmt=v=>v }){
  const [ref,W]=useWidth();
  const padB=24, padT=10, padL=8, padR=8;
  const innerH=height-padB-padT;
  const max=Math.max(...data.map(d=>d.value))*1.12||1;
  const n=data.length;
  const slot=(W-padL-padR)/n;
  const bw=Math.min(38, slot*0.54);
  const [drawn,setDrawn]=useState(true);
  const [hv,setHv]=useState(null);
  return (
    <div ref={ref} style={{position:'relative', width:'100%'}}>
      <svg width={W} height={height} style={{display:'block'}}>
        {data.map((d,i)=>{
          const h=drawn?(d.value/max)*innerH:0;
          const cx=padL+slot*i+slot/2;
          return (
            <g key={i} onMouseEnter={()=>setHv(i)} onMouseLeave={()=>setHv(null)} style={{cursor:'pointer'}}>
              <rect x={cx-bw/2} y={padT+innerH-h} width={bw} height={h} rx="5"
                fill={d.color||color} opacity={hv===null||hv===i?1:0.45}
                style={{transition:'height .7s cubic-bezier(.4,0,.2,1), y .7s cubic-bezier(.4,0,.2,1), opacity .15s'}}/>
              <text x={cx} y={height-7} textAnchor="middle" fontSize="10.5" fill="#9AA6B1" fontWeight="600">{d.label}</text>
              {hv===i && <text x={cx} y={padT+innerH-h-7} textAnchor="middle" fontSize="11.5" fill="#1A2A36" fontWeight="700" fontFamily="Space Grotesk">{fmt(d.value)}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- HORIZONTAL BAR LIST ---------- */
function BarList({ items, fmt=v=>v, accent }){
  const max=Math.max(...items.map(i=>i.value))||1;
  return (
    <div style={{display:'flex', flexDirection:'column', gap:14}}>
      {items.map((it,i)=>(
        <div key={i}>
          <div className="row between" style={{marginBottom:6}}>
            <div className="row gap-8">
              <span style={{width:9, height:9, borderRadius:3, background:it.color||accent||'#F26722'}}></span>
              <span style={{fontSize:13, fontWeight:600, color:'#1A2A36'}}>{it.name}</span>
              {it.sub && <span style={{fontSize:11.5, color:'#9AA6B1'}}>{it.sub}</span>}
            </div>
            <span className="disp" style={{fontSize:13, fontWeight:700, color:'#1A2A36'}}>{fmt(it.value)}</span>
          </div>
          <div className="bar"><span style={{width:`${(it.value/max)*100}%`, background:it.color||accent||'#F26722'}}></span></div>
        </div>
      ))}
    </div>
  );
}

window.Charts = { AreaChart, Spark, Donut, Gauge, Bars, BarList, useWidth };
