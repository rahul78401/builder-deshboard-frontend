/* AddressBox — Interaction (contacted & shortlisted) */
const { useState: useStateIx, useMemo: useMemoIx } = React;
const Iix = window.I;
const { Menu: MenuIx } = window.UI;

const CONTACTED = [
{ name: 'Achal Repose', cfg: '4 BHK • 2715 Sq.ft • Furnished', loc: 'Navrangpura, Ahmedabad', listing: 'Sell', ptype: 'Flat', price: '₹2.75 Cr', person: 'Pradip Satvara', mobile: '97372 90260', date: '09 Apr 2026', priceVal: 27500000 },
{ name: 'Sun South Park', cfg: '3 BHK • 1980 Sq.ft • Semi-Furnished', loc: 'Bopal, Ahmedabad', listing: 'Sell', ptype: 'Flat', price: '₹1.42 Cr', person: 'Niraj Mehta', mobile: '98250 11892', date: '07 Apr 2026', priceVal: 14200000 },
{ name: 'Shilp Shaligram', cfg: '4 BHK Villa • 3400 Sq.ft', loc: 'Sargasan, Gandhinagar', listing: 'Sell', ptype: 'Villa', price: '₹3.10 Cr', person: 'Bhavna Shah', mobile: '99099 44521', date: '05 Apr 2026', priceVal: 31000000 },
{ name: 'Orchid Greens', cfg: '2 BHK • 1240 Sq.ft', loc: 'Gota, Ahmedabad', listing: 'Rent', ptype: 'Flat', price: '₹32,000/mo', person: 'Karan Desai', mobile: '94260 77342', date: '02 Apr 2026', priceVal: 3200000 },
{ name: 'Titanium Square', cfg: 'Office • 1100 Sq.ft', loc: 'Prahlad Nagar, Ahmedabad', listing: 'Rent', ptype: 'Office', price: '₹88,000/mo', person: 'Rina Patel', mobile: '90999 12034', date: '29 Mar 2026', priceVal: 8800000 },
{ name: 'Vraj Vihar Plot', cfg: 'Residential Plot • 450 Sq.yd', loc: 'Kudasan, Gandhinagar', listing: 'Sell', ptype: 'Plot', price: '₹95 Lac', person: 'Amit Joshi', mobile: '97240 55610', date: '27 Mar 2026', priceVal: 9500000 },
{ name: 'Iscon Platinum', cfg: '3 BHK • 2100 Sq.ft • Furnished', loc: 'SG Highway, Ahmedabad', listing: 'Sell', ptype: 'Flat', price: '₹1.95 Cr', person: 'Sneha Rao', mobile: '98981 33218', date: '24 Mar 2026', priceVal: 19500000 },
{ name: 'Galaxy Arcade', cfg: 'Shop • 620 Sq.ft', loc: 'Maninagar, Ahmedabad', listing: 'Sell', ptype: 'Shop', price: '₹68 Lac', person: 'Manish Trivedi', mobile: '95860 47190', date: '21 Mar 2026', priceVal: 6800000 }];

const SHORTLISTED = [
{ name: 'Highline Phase-2', ptype: 'Flat', loc: 'Gota, Ahmedabad', cfg: '4 BHK', price: '₹1.83 Cr', date: '08 Dec 2025', priceVal: 18300000 },
{ name: 'Aurum Greens', ptype: 'Villa', loc: 'Kudasan, Gandhinagar', cfg: '4 BHK Villa', price: '₹2.40 Cr', date: '02 Dec 2025', priceVal: 24000000 },
{ name: 'Shilp Skyline', ptype: 'Flat', loc: 'SG Highway, Ahmedabad', cfg: '3 BHK', price: '₹1.12 Cr', date: '28 Nov 2025', priceVal: 11200000 },
{ name: 'Riverfront Heights', ptype: 'Flat', loc: 'Sabarmati, Ahmedabad', cfg: '2 BHK', price: '₹78 Lac', date: '21 Nov 2025', priceVal: 7800000 },
{ name: 'Sargasan Plots', ptype: 'Plot', loc: 'Sargasan, Gandhinagar', cfg: '300 Sq.yd', price: '₹62 Lac', date: '15 Nov 2025', priceVal: 6200000 }];

const PTYPES = ['All Types', 'Flat', 'Villa', 'Plot', 'Shop', 'Office'];
const LOCS = ['All Locations', 'Ahmedabad', 'Gandhinagar'];
const BUDGETS = ['Any Budget', 'Under ₹75 L', '₹75 L – 1.5 Cr', '₹1.5 – 2.5 Cr', 'Above ₹2.5 Cr'];
function inBudget(v, b) {
  if (b === 'Any Budget') return true;
  if (b === 'Under ₹75 L') return v < 7500000;
  if (b === '₹75 L – 1.5 Cr') return v >= 7500000 && v < 15000000;
  if (b === '₹1.5 – 2.5 Cr') return v >= 15000000 && v < 25000000;
  if (b === 'Above ₹2.5 Cr') return v >= 25000000;
  return true;
}

function Filters({ f, set, clear }) {
  return (
    <div className="ix-filters" style={{ height: "61px" }}>
      <div className="proj-search"><Iix.search size={15} /><input placeholder="Search by name…" value={f.q} onChange={(e) => set('q', e.target.value)} /></div>
      <MenuIx label="Location" value={f.loc === 'All Locations' ? null : f.loc} options={LOCS} onChange={(v) => set('loc', v)} icon={Iix.pin} />
      <MenuIx label="Property Type" value={f.ptype === 'All Types' ? null : f.ptype} options={PTYPES} onChange={(v) => set('ptype', v)} icon={Iix.building} />
      <MenuIx label="Budget" value={f.budget === 'Any Budget' ? null : f.budget} options={BUDGETS} onChange={(v) => set('budget', v)} icon={Iix.rupee} />
      <button className="chip chip-clear" onClick={clear} style={{ marginLeft: 'auto', padding: '8px 13px' }}><Iix.close size={13} /> Clear Filters</button>
    </div>);

}

function ContactedCard({ r, onNav }) {
  return (
    <div className="ix-card" onClick={() => onNav && onNav('inventory')}>
      <div className="ix-sec left">
        <div className="ix-title" title={r.name}>{r.name}</div>
        <div className="ix-meta" title={r.cfg}>{r.cfg}</div>
        <div className="ix-loc" title={r.loc}><Iix.pin size={13} />{r.loc}</div>
      </div>
      <div className="ix-sec mid">
        <span className={`ix-badge ${r.listing === 'Sell' ? 'sell' : 'rent'}`}>{r.listing}</span>
        <div className="ix-mid-col"><div className="ix-lab">{r.ptype}</div><div className="ix-price">{r.price}</div></div>
      </div>
      <div className="ix-sec right">
        <div className="ix-mid-col"><div className="ix-lab">Contact</div><div className="ix-val">{r.person}</div></div>
        <div className="ix-mid-col"><div className="ix-lab">Mobile</div><div className="ix-val">{r.mobile}</div></div>
        <div className="ix-mid-col"><div className="ix-lab">Contacted</div><div className="ix-val">{r.date}</div></div>
      </div>
      <div className="ix-sec act">
        <span className="ix-open">Open Property <Iix.arrowRight size={15} /></span>
      </div>
    </div>);

}

function ShortlistedCard({ r, onNav }) {
  return (
    <div className="ix-card" onClick={() => onNav && onNav('inventory')}>
      <div className="ix-sec left">
        <div className="ix-title" title={r.name}>{r.name}</div>
        <div className="ix-loc" title={r.loc} style={{ marginTop: 5 }}><Iix.pin size={13} />{r.loc}</div>
      </div>
      <div className="ix-sec mid">
        <div className="ix-mid-col"><div className="ix-lab">Type</div><div className="ix-val">{r.ptype}</div></div>
        <div className="ix-mid-col"><div className="ix-lab">Config</div><div className="ix-val">{r.cfg}</div></div>
      </div>
      <div className="ix-sec right">
        <div className="ix-mid-col"><div className="ix-lab">Price</div><div className="ix-price">{r.price}</div></div>
        <div className="ix-mid-col"><div className="ix-lab">Shortlisted</div><div className="ix-val">{r.date}</div></div>
      </div>
      <div className="ix-sec act">
        <span className="ix-open">Open Project <Iix.arrowRight size={15} /></span>
      </div>
    </div>);

}

function PageInteraction({ p, onNav }) {
  const [tab, setTab] = useStateIx('contacted');
  const [f, setF] = useStateIx({ q: '', loc: 'All Locations', ptype: 'All Types', budget: 'Any Budget' });
  const set = (k, v) => setF((prev) => ({ ...prev, [k]: v }));
  const clear = () => setF({ q: '', loc: 'All Locations', ptype: 'All Types', budget: 'Any Budget' });

  const filt = (arr) => arr.filter((r) =>
  (f.q === '' || r.name.toLowerCase().includes(f.q.toLowerCase())) && (
  f.loc === 'All Locations' || r.loc.includes(f.loc)) && (
  f.ptype === 'All Types' || r.ptype === f.ptype) &&
  inBudget(r.priceVal, f.budget)
  );
  const cRows = useMemoIx(() => filt(CONTACTED), [f]);
  const sRows = useMemoIx(() => filt(SHORTLISTED), [f]);
  const rows = tab === 'contacted' ? cRows : sRows;

  return (
    <div className="fade-in">
      <div className="ix-stickyhead">
        <div className="ix-headrow">
          <div className="ix-headtitle">
            <h1 className="page-title">Interaction</h1>
            <p className="page-sub">All shortlisted &amp; contacted properties and projects in one place.</p>
          </div>
          <div className="seg ix-seg">
            <button className={tab === 'contacted' ? 'on' : ''} onClick={() => setTab('contacted')}>Contacted <span className="ix-seg-count">{CONTACTED.length}</span></button>
            <button className={tab === 'shortlisted' ? 'on' : ''} onClick={() => setTab('shortlisted')}>Shortlisted <span className="ix-seg-count">{SHORTLISTED.length}</span></button>
          </div>
        </div>
        <Filters f={f} set={set} clear={clear} />
      </div>

      {rows.length === 0 ?
      <div className="card"><div className="empty" style={{ padding: '56px 24px' }}>
          <div className="e-ico"><Iix.inbox size={26} /></div>
          <h4>{tab === 'contacted' ? 'No contacted properties found.' : 'No shortlisted properties found.'}</h4>
          <p>Try adjusting your filters, or explore listings to get started.</p>
          <button className="btn btn-primary" onClick={() => onNav && onNav('inventory')}>{tab === 'contacted' ? 'Browse Properties' : 'Explore Projects'}</button>
        </div></div> :

      <React.Fragment>
          <div className="ix-list">
            {tab === 'contacted' ?
          cRows.map((r, i) => <ContactedCard key={i} r={r} onNav={onNav} />) :
          sRows.map((r, i) => <ShortlistedCard key={i} r={r} onNav={onNav} />)}
          </div>
          <div className="row between" style={{ marginTop: 20 }}>
            <span style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 600 }}>Showing {rows.length} {tab} {rows.length === 1 ? 'record' : 'records'}</span>
            <div className="row gap-6">
              <button className="btn btn-sm">Previous</button>
              <button className="btn btn-sm btn-dark">1</button>
              <button className="btn btn-sm">2</button>
              <button className="btn btn-sm">Next</button>
            </div>
          </div>
        </React.Fragment>
      }
    </div>);

}

window.PageInteraction = PageInteraction;