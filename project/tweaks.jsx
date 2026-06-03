/* AddressBox — Tweaks: expressive controls that reshape the platform feel */
const { useEffect:useEffectTw } = React;

const TWEAK_DEFAULTS = {
  accent: '#F26722',
  density: 'regular',
  corners: 'balanced'
};

const ACCENTS = ['#F26722', '#2A6FDB', '#1F8A5B', '#6D4FD0'];
const CORNERS = {
  sharp:    [4, 5, 7, 9, 12],
  balanced: [8, 10, 14, 18, 24],
  soft:     [12, 16, 21, 27, 34]
};

function TweaksApp(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffectTw(()=>{
    const r = document.documentElement;
    const c = t.accent;
    // accent — recolor brand vars (drives buttons, active nav, badges, accents)
    r.style.setProperty('--brand', c);
    r.style.setProperty('--brand-600', `color-mix(in srgb, ${c}, #000 13%)`);
    r.style.setProperty('--brand-700', `color-mix(in srgb, ${c}, #000 30%)`);
    r.style.setProperty('--brand-soft', `color-mix(in srgb, ${c}, #fff 88%)`);
    r.style.setProperty('--brand-soft-2', `color-mix(in srgb, ${c}, #fff 74%)`);
  },[t.accent]);

  useEffectTw(()=>{
    const r = document.documentElement;
    const radii = CORNERS[t.corners] || CORNERS.balanced;
    ['--r-xs','--r-sm','--r-md','--r-lg','--r-xl'].forEach((k,i)=> r.style.setProperty(k, radii[i]+'px'));
  },[t.corners]);

  useEffectTw(()=>{
    document.documentElement.setAttribute('data-density', t.density);
  },[t.density]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Brand accent" />
      <TweakColor label="Accent" value={t.accent} options={ACCENTS}
        onChange={v=>setTweak('accent', v)} />
      <TweakSection label="Workspace feel" />
      <TweakRadio label="Density" value={t.density} options={['regular','compact']}
        onChange={v=>setTweak('density', v)} />
      <TweakRadio label="Corners" value={t.corners} options={['sharp','balanced','soft']}
        onChange={v=>setTweak('corners', v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<TweaksApp/>);
