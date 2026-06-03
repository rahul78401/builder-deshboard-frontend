/* ============================================================
   AddressBox — sample data (India market, ₹ Cr/Lakh)
   window.AB.{ projects, leadsAll, format... }
   ============================================================ */
(function(){
  const months = ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun'];

  // helper to build a monthly series with mild noise
  function series(base, growth, noise, n){
    const a=[]; let v=base;
    for(let i=0;i<n;i++){ v = v*(1+growth) + (Math.sin(i*1.7)*noise); a.push(Math.max(0, Math.round(v))); }
    return a;
  }

  const projects = [
    {
      id:'shilp', name:'Shilp Skyline', city:'Ahmedabad', area:'SG Highway',
      type:'Residential High-Rise', config:'2 & 3 BHK', color:'#F26722', color2:'#E2560F',
      possession:'Dec 2027', rera:'PR/GJ/AHMEDABAD/2024/01892', launched:'Jan 2025', health:86,
      kpis:{
        revenue:486000000, revenueDelta:12.4, bookings:64, bookingsDelta:8.1,
        leads:1284, leadsDelta:18.2, conversion:9.4, conversionDelta:1.3,
        avgTicket:7600000, avgTicketDelta:3.2, siteVisits:312, siteVisitsDelta:14.0,
        revenueTarget:720000000
      },
      revSeries: series(28, 0.045, 4, 12).map(x=>x*1e6),
      leadSeries: series(74, 0.05, 9, 12),
      visitSeries: series(18, 0.05, 3, 12),
      funnel:[
        {stage:'New Leads', n:1284, color:'#243847'},
        {stage:'Contacted', n:892, color:'#3B5566'},
        {stage:'Site Visit', n:312, color:'#5A7486'},
        {stage:'Negotiation', n:128, color:'#F2944E'},
        {stage:'Booked', n:64, color:'#F26722'}
      ],
      channels:[
        {name:'Meta Ads', leads:402, cpl:780, conv:8.2, spend:3140000, color:'#3B7DD8'},
        {name:'Google Ads', leads:338, cpl:910, conv:11.4, spend:3076000, color:'#11A8A0'},
        {name:'99acres', leads:226, cpl:640, conv:7.1, spend:1446000, color:'#F26722'},
        {name:'Referral', leads:158, cpl:0, conv:19.6, spend:0, color:'#119C6A'},
        {name:'Walk-in', leads:96, cpl:0, conv:22.9, spend:0, color:'#7C5CE0'},
        {name:'MagicBricks', leads:64, cpl:720, conv:6.2, spend:46080, color:'#E8A013'}
      ],
      configMix:[
        {name:'2 BHK', sold:34, total:96, price:'₹62–74 L', color:'#F26722'},
        {name:'3 BHK', sold:24, total:72, price:'₹98 L–1.2 Cr', color:'#3B7DD8'},
        {name:'3 BHK + Study', sold:6, total:24, price:'₹1.3–1.5 Cr', color:'#7C5CE0'}
      ],
      inventory:{ total:192, sold:64, booked:18, held:14, available:96 },
      towers:[
        {name:'Tower A', floors:22, perFloor:4, sold:0.42},
        {name:'Tower B', floors:22, perFloor:4, sold:0.30},
        {name:'Tower C', floors:18, perFloor:4, sold:0.18}
      ],
      velocity:8.2, // units/month
      insights:[
        {type:'opp', title:'Google Ads converting 39% above blended rate', body:'Reallocate ₹4–5L from MagicBricks into Google Search; projected +7 qualified leads/mo.', tag:'Growth', tagcls:'b-pos'},
        {type:'risk', title:'Tower C absorption lagging', body:'Only 18% sold vs 42% in Tower A. Consider a launch-phase price incentive on higher floors.', tag:'Inventory', tagcls:'b-warn'},
        {type:'ai', title:'68 leads idle >7 days in Negotiation', body:'High-intent leads cooling. Trigger a site-visit re-engagement campaign this week.', tag:'Leads', tagcls:'b-brand'}
      ]
    },
    {
      id:'aurum', name:'Aurum Greens', city:'Gandhinagar', area:'Kudasan',
      type:'Premium Villas & Plots', config:'4 BHK Villas, Plots', color:'#119C6A', color2:'#0B7D52',
      possession:'Jun 2027', rera:'PR/GJ/GANDHINAGAR/2024/00788', launched:'Sep 2024', health:79,
      kpis:{
        revenue:612000000, revenueDelta:9.1, bookings:38, bookingsDelta:-3.4,
        leads:842, leadsDelta:11.0, conversion:11.2, conversionDelta:0.6,
        avgTicket:16100000, avgTicketDelta:5.1, siteVisits:248, siteVisitsDelta:6.2,
        revenueTarget:900000000
      },
      revSeries: series(40, 0.035, 6, 12).map(x=>x*1e6),
      leadSeries: series(52, 0.04, 7, 12),
      visitSeries: series(16, 0.035, 3, 12),
      funnel:[
        {stage:'New Leads', n:842, color:'#243847'},
        {stage:'Contacted', n:614, color:'#3B5566'},
        {stage:'Site Visit', n:248, color:'#5A7486'},
        {stage:'Negotiation', n:96, color:'#3CCB8E'},
        {stage:'Booked', n:38, color:'#119C6A'}
      ],
      channels:[
        {name:'Google Ads', leads:268, cpl:1240, conv:13.1, spend:3323200, color:'#11A8A0'},
        {name:'Meta Ads', leads:224, cpl:1080, conv:9.4, spend:2419200, color:'#3B7DD8'},
        {name:'Referral', leads:142, cpl:0, conv:21.8, spend:0, color:'#119C6A'},
        {name:'Channel Partner', leads:118, cpl:2200, conv:16.9, spend:2596000, color:'#F26722'},
        {name:'Walk-in', leads:62, cpl:0, conv:24.2, spend:0, color:'#7C5CE0'},
        {name:'99acres', leads:28, cpl:980, conv:7.1, spend:27440, color:'#E8A013'}
      ],
      configMix:[
        {name:'4 BHK Villa', sold:22, total:48, price:'₹2.1–2.6 Cr', color:'#119C6A'},
        {name:'Garden Plot', sold:12, total:36, price:'₹85 L–1.1 Cr', color:'#3B7DD8'},
        {name:'Premium Plot', sold:4, total:18, price:'₹1.3–1.6 Cr', color:'#7C5CE0'}
      ],
      inventory:{ total:102, sold:38, booked:9, held:7, available:48 },
      towers:[
        {name:'Villa Cluster N', floors:12, perFloor:4, sold:0.52},
        {name:'Villa Cluster S', floors:12, perFloor:4, sold:0.40},
        {name:'Plot Phase 1', floors:9, perFloor:6, sold:0.30}
      ],
      velocity:4.6,
      insights:[
        {type:'opp', title:'Channel Partners drive 17% conversion', body:'Strongest CP quarter yet. Onboard 2 more partners in Kudasan & Adalaj to expand reach.', tag:'Growth', tagcls:'b-pos'},
        {type:'risk', title:'Bookings down 3.4% MoM', body:'Villa enquiries strong but closing slower. Review pricing on Cluster S inventory.', tag:'Sales', tagcls:'b-warn'},
        {type:'ai', title:'Plot demand outpacing villas', body:'Garden Plots selling 1.8× faster per unit. Consider releasing Plot Phase 2 early.', tag:'Inventory', tagcls:'b-brand'}
      ]
    },
    {
      id:'marina', name:'Marina Heights', city:'Ahmedabad', area:'Prahlad Nagar',
      type:'Luxury Apartments', config:'3 & 4 BHK', color:'#3B7DD8', color2:'#2A63B8',
      possession:'Mar 2028', rera:'PR/GJ/AHMEDABAD/2025/02184', launched:'Apr 2025', health:91,
      kpis:{
        revenue:1042000000, revenueDelta:21.6, bookings:42, bookingsDelta:16.7,
        leads:968, leadsDelta:24.4, conversion:8.1, conversionDelta:2.1,
        avgTicket:24800000, avgTicketDelta:4.4, siteVisits:204, siteVisitsDelta:19.3,
        revenueTarget:1600000000
      },
      revSeries: series(58, 0.06, 8, 12).map(x=>x*1e6),
      leadSeries: series(54, 0.065, 8, 12),
      visitSeries: series(11, 0.07, 2, 12),
      funnel:[
        {stage:'New Leads', n:968, color:'#243847'},
        {stage:'Contacted', n:702, color:'#3B5566'},
        {stage:'Site Visit', n:204, color:'#5A7486'},
        {stage:'Negotiation', n:88, color:'#6FA0E6'},
        {stage:'Booked', n:42, color:'#3B7DD8'}
      ],
      channels:[
        {name:'Google Ads', leads:312, cpl:1680, conv:9.8, spend:5241600, color:'#11A8A0'},
        {name:'Meta Ads', leads:286, cpl:1520, conv:6.6, spend:4347200, color:'#3B7DD8'},
        {name:'Channel Partner', leads:164, cpl:3100, conv:14.0, spend:5084000, color:'#F26722'},
        {name:'Referral', leads:118, cpl:0, conv:18.6, spend:0, color:'#119C6A'},
        {name:'HNI Events', leads:88, cpl:4200, conv:21.6, spend:369600, color:'#7C5CE0'}
      ],
      configMix:[
        {name:'3 BHK', sold:26, total:72, price:'₹3.1–3.8 Cr', color:'#3B7DD8'},
        {name:'4 BHK', sold:12, total:48, price:'₹4.6–5.4 Cr', color:'#F26722'},
        {name:'Sky Penthouse', sold:4, total:12, price:'₹7.2–9.0 Cr', color:'#7C5CE0'}
      ],
      inventory:{ total:132, sold:42, booked:11, held:8, available:71 },
      towers:[
        {name:'North Tower', floors:32, perFloor:2, sold:0.40},
        {name:'South Tower', floors:32, perFloor:2, sold:0.26},
        {name:'Marina Penthouses', floors:6, perFloor:2, sold:0.33}
      ],
      velocity:5.4,
      insights:[
        {type:'opp', title:'HNI Events deliver 21.6% conversion', body:'Best-in-portfolio close rate. Scale to 2 curated events/month across Ahmedabad & Gandhinagar.', tag:'Growth', tagcls:'b-pos'},
        {type:'ai', title:'Revenue pacing 12% ahead of target', body:'On track to hit annual goal a quarter early. Strong moment to test a price revision.', tag:'Performance', tagcls:'b-pos'},
        {type:'risk', title:'South Tower absorption at 26%', body:'Premium North units near sold-out; redirect spotlight to South Tower views.', tag:'Inventory', tagcls:'b-warn'}
      ]
    },
    {
      id:'orchid', name:'Orchid Square', city:'Gandhinagar', area:'Sargasan',
      type:'Mixed-Use Residential', config:'1, 2 & 3 BHK', color:'#7C5CE0', color2:'#6344C4',
      possession:'Sep 2026', rera:'PR/GJ/GANDHINAGAR/2024/00951', launched:'Jun 2024', health:73,
      kpis:{
        revenue:398000000, revenueDelta:-4.2, bookings:58, bookingsDelta:-9.4,
        leads:1106, leadsDelta:5.8, conversion:7.2, conversionDelta:-0.9,
        avgTicket:6900000, avgTicketDelta:1.1, siteVisits:286, siteVisitsDelta:-2.4,
        revenueTarget:560000000
      },
      revSeries: series(38, 0.012, 5, 12).map(x=>x*1e6),
      leadSeries: series(86, 0.02, 11, 12),
      visitSeries: series(24, 0.01, 4, 12),
      funnel:[
        {stage:'New Leads', n:1106, color:'#243847'},
        {stage:'Contacted', n:738, color:'#3B5566'},
        {stage:'Site Visit', n:286, color:'#5A7486'},
        {stage:'Negotiation', n:112, color:'#A48BEA'},
        {stage:'Booked', n:58, color:'#7C5CE0'}
      ],
      channels:[
        {name:'Meta Ads', leads:368, cpl:560, conv:6.0, spend:2060800, color:'#3B7DD8'},
        {name:'99acres', leads:286, cpl:680, conv:6.6, spend:1944800, color:'#F26722'},
        {name:'Google Ads', leads:248, cpl:740, conv:8.5, spend:1835200, color:'#11A8A0'},
        {name:'Referral', leads:124, cpl:0, conv:14.5, spend:0, color:'#119C6A'},
        {name:'Walk-in', leads:80, cpl:0, conv:17.5, spend:0, color:'#7C5CE0'}
      ],
      configMix:[
        {name:'1 BHK', sold:18, total:60, price:'₹42–48 L', color:'#7C5CE0'},
        {name:'2 BHK', sold:28, total:96, price:'₹68–82 L', color:'#F26722'},
        {name:'3 BHK', sold:12, total:48, price:'₹1.0–1.2 Cr', color:'#3B7DD8'}
      ],
      inventory:{ total:204, sold:58, booked:16, held:12, available:118 },
      towers:[
        {name:'Block 1', floors:18, perFloor:6, sold:0.36},
        {name:'Block 2', floors:18, perFloor:6, sold:0.24},
        {name:'Block 3', floors:14, perFloor:6, sold:0.20}
      ],
      velocity:6.1,
      insights:[
        {type:'risk', title:'Revenue dipped 4.2% — needs attention', body:'Bookings slowed in Block 2 & 3. Recommend a limited-period possession-linked offer.', tag:'Alert', tagcls:'b-neg'},
        {type:'ai', title:'High lead volume, low conversion (7.2%)', body:'Meta lead quality dropping. Tighten targeting; add intent-qualifying form fields.', tag:'Leads', tagcls:'b-warn'},
        {type:'opp', title:'1 BHK absorption strong for first-time buyers', body:'Promote home-loan tie-ups; this segment shows the fastest decision cycle.', tag:'Growth', tagcls:'b-pos'}
      ]
    },
    {
      id:'vatika', name:'Vatika Riverfront', city:'Ahmedabad', area:'Sabarmati Riverfront',
      type:'Integrated Township', config:'2, 3 & 4 BHK', color:'#11A8A0', color2:'#0C857F',
      possession:'Dec 2028', rera:'PR/GJ/AHMEDABAD/2025/00734', launched:'Mar 2025', health:82,
      kpis:{
        revenue:534000000, revenueDelta:15.8, bookings:71, bookingsDelta:12.7,
        leads:1432, leadsDelta:22.1, conversion:8.8, conversionDelta:1.0,
        avgTicket:7300000, avgTicketDelta:2.4, siteVisits:368, siteVisitsDelta:17.6,
        revenueTarget:820000000
      },
      revSeries: series(30, 0.05, 5, 12).map(x=>x*1e6),
      leadSeries: series(82, 0.055, 10, 12),
      visitSeries: series(20, 0.055, 4, 12),
      funnel:[
        {stage:'New Leads', n:1432, color:'#243847'},
        {stage:'Contacted', n:998, color:'#3B5566'},
        {stage:'Site Visit', n:368, color:'#5A7486'},
        {stage:'Negotiation', n:142, color:'#3CCBC4'},
        {stage:'Booked', n:71, color:'#11A8A0'}
      ],
      channels:[
        {name:'Meta Ads', leads:486, cpl:520, conv:7.4, spend:2527200, color:'#3B7DD8'},
        {name:'Google Ads', leads:362, cpl:610, conv:10.2, spend:2208200, color:'#11A8A0'},
        {name:'99acres', leads:248, cpl:580, conv:6.9, spend:1438400, color:'#F26722'},
        {name:'Referral', leads:186, cpl:0, conv:16.1, spend:0, color:'#119C6A'},
        {name:'Walk-in', leads:150, cpl:0, conv:19.3, spend:0, color:'#7C5CE0'}
      ],
      configMix:[
        {name:'2 BHK', sold:38, total:108, price:'₹54–66 L', color:'#11A8A0'},
        {name:'3 BHK', sold:26, total:84, price:'₹78–94 L', color:'#F26722'},
        {name:'4 BHK', sold:7, total:30, price:'₹1.2–1.4 Cr', color:'#3B7DD8'}
      ],
      inventory:{ total:222, sold:71, booked:21, held:15, available:115 },
      towers:[
        {name:'Riverfront A', floors:20, perFloor:6, sold:0.44},
        {name:'Riverfront B', floors:20, perFloor:6, sold:0.32},
        {name:'Riverfront C', floors:16, perFloor:6, sold:0.22}
      ],
      velocity:9.0,
      insights:[
        {type:'opp', title:'Fastest-selling project in portfolio', body:'9 units/mo velocity. Riverfront A near sold-out — open Phase B inventory to capture demand.', tag:'Growth', tagcls:'b-pos'},
        {type:'ai', title:'Lead volume up 22% MoM', body:'Ahmedabad market heating up. Add a tele-calling shift to keep first-response under 5 min.', tag:'Leads', tagcls:'b-brand'},
        {type:'risk', title:'4 BHK premium units slow', body:'Only 23% sold. Bundle riverfront-view 4 BHKs with a furnishing package to lift demand.', tag:'Inventory', tagcls:'b-warn'}
      ]
    }
  ];

  // ---- LEADS (pipeline) — generated per project ----
  const firstNames=['Rohan','Priya','Aditya','Sneha','Vikram','Anjali','Karthik','Meera','Arjun','Divya','Rahul','Pooja','Sanjay','Nisha','Aman','Kavya','Manish','Ritu','Vivek','Tara','Harsh','Neha','Gaurav','Isha','Nikhil','Shreya','Yash','Aarti','Deepak','Sakshi'];
  const lastNames=['Sharma','Patel','Reddy','Iyer','Mehta','Nair','Gupta','Shah','Rao','Joshi','Verma','Desai','Kapoor','Menon','Agarwal','Bhat','Chopra','Pillai','Malhotra','Kulkarni'];
  const sources=['Meta Ads','Google Ads','99acres','Referral','Walk-in','Channel Partner'];
  const stages=['New','Contacted','Site Visit','Negotiation','Booked'];
  const owners=[
    {name:'Anita Rao', color:'#F26722'},
    {name:'Rajesh Kumar', color:'#3B7DD8'},
    {name:'Priyanka S', color:'#7C5CE0'},
    {name:'Mohit Jain', color:'#119C6A'},
    {name:'Sneha Patil', color:'#E8A013'}
  ];
  function rng(seed){ let s=seed; return ()=>{ s=(s*9301+49297)%233280; return s/233280; }; }

  const leadsAll=[];
  let lid=1000;
  projects.forEach((p,pi)=>{
    const r=rng(pi*97+13);
    const counts={'New':9,'Contacted':8,'Site Visit':6,'Negotiation':5,'Booked':4};
    Object.keys(counts).forEach(stage=>{
      for(let i=0;i<counts[stage];i++){
        const fn=firstNames[Math.floor(r()*firstNames.length)];
        const ln=lastNames[Math.floor(r()*lastNames.length)];
        const cfg=p.configMix[Math.floor(r()*p.configMix.length)];
        const score=Math.round(40+r()*58);
        const budget=Math.round((cfg.name.includes('4')||cfg.name.includes('Villa')||cfg.name.includes('Penthouse')?180:cfg.name.includes('3')?95:cfg.name.includes('1')?45:70)*(0.9+r()*0.3))*1e5;
        leadsAll.push({
          id:lid++, name:fn+' '+ln, project:p.id, projectName:p.name,
          stage, source:sources[Math.floor(r()*sources.length)],
          config:cfg.name, budget, score,
          owner:owners[Math.floor(r()*owners.length)],
          phone:'+91 9'+Math.floor(100000000+r()*899999999),
          days:Math.floor(r()*18), city:p.city,
          temp: score>78?'Hot':score>58?'Warm':'Cold'
        });
      }
    });
  });

  // ---- formatters ----
  function inr(n){ // returns {val, unit}
    if(n>=1e7){ return { val:(n/1e7).toFixed(n>=1e8?0:2).replace(/\.00$/,''), unit:'Cr' }; }
    if(n>=1e5){ return { val:(n/1e5).toFixed(0), unit:'L' }; }
    if(n>=1e3){ return { val:(n/1e3).toFixed(0), unit:'K' }; }
    return { val:String(n), unit:'' };
  }
  function inrStr(n){ const o=inr(n); return '₹'+o.val+(o.unit?' '+o.unit:''); }
  function num(n){ return n.toLocaleString('en-IN'); }

  // ---- portfolio aggregate ----
  function aggregate(){
    const sum=(f)=>projects.reduce((a,p)=>a+f(p),0);
    const wavg=(f,w)=>sum(p=>f(p)*w(p))/sum(w);
    const n=projects.length;
    const inv={ total:sum(p=>p.inventory.total), sold:sum(p=>p.inventory.sold), booked:sum(p=>p.inventory.booked), held:sum(p=>p.inventory.held), available:sum(p=>p.inventory.available) };
    const revSeries = months.map((m,i)=>projects.reduce((a,p)=>a+p.revSeries[i],0));
    const leadSeries = months.map((m,i)=>projects.reduce((a,p)=>a+p.leadSeries[i],0));
    const visitSeries = months.map((m,i)=>projects.reduce((a,p)=>a+p.visitSeries[i],0));
    const funnel = ['New Leads','Contacted','Site Visit','Negotiation','Booked'].map((s,i)=>({
      stage:s, n: projects.reduce((a,p)=>a+p.funnel[i].n,0),
      color:['#243847','#3B5566','#5A7486','#F2944E','#F26722'][i]
    }));
    // merge channels by name
    const chMap={};
    projects.forEach(p=>p.channels.forEach(c=>{
      if(!chMap[c.name]) chMap[c.name]={name:c.name, leads:0, spend:0, convW:0, color:c.color};
      chMap[c.name].leads+=c.leads; chMap[c.name].spend+=c.spend; chMap[c.name].convW+=c.conv*c.leads;
    }));
    const channels=Object.values(chMap).map(c=>({ name:c.name, leads:c.leads, spend:c.spend, conv:+(c.convW/c.leads).toFixed(1), cpl:c.spend?Math.round(c.spend/c.leads):0, color:c.color })).sort((a,b)=>b.leads-a.leads);
    const totalRev=sum(p=>p.kpis.revenue);
    return {
      id:'all', name:'All Projects', city:'Portfolio', area:'5 active projects', type:'Portfolio Overview',
      config:'', color:'#243847', color2:'#1B2A36', portfolio:true,
      health: Math.round(wavg(p=>p.health, p=>p.kpis.revenue)),
      kpis:{
        revenue:totalRev, revenueDelta:+(wavg(p=>p.kpis.revenueDelta,p=>p.kpis.revenue)).toFixed(1),
        bookings:sum(p=>p.kpis.bookings), bookingsDelta:+(wavg(p=>p.kpis.bookingsDelta,p=>p.kpis.bookings)).toFixed(1),
        leads:sum(p=>p.kpis.leads), leadsDelta:+(wavg(p=>p.kpis.leadsDelta,p=>p.kpis.leads)).toFixed(1),
        conversion:+(sum(p=>p.kpis.bookings)/sum(p=>p.kpis.leads)*100).toFixed(1), conversionDelta:0.7,
        avgTicket:Math.round(totalRev/sum(p=>p.kpis.bookings)), avgTicketDelta:3.6,
        siteVisits:sum(p=>p.kpis.siteVisits), siteVisitsDelta:+(wavg(p=>p.kpis.siteVisitsDelta,p=>p.kpis.siteVisits)).toFixed(1),
        revenueTarget:sum(p=>p.kpis.revenueTarget)
      },
      revSeries, leadSeries, visitSeries, funnel, channels,
      inventory:inv,
      configMix:[], towers:[],
      velocity:+sum(p=>p.velocity).toFixed(1),
      perProject: projects.map(p=>({ id:p.id, name:p.name, city:p.city, color:p.color, revenue:p.kpis.revenue, bookings:p.kpis.bookings, leads:p.kpis.leads, conversion:p.kpis.conversion, health:p.health, sold:p.inventory.sold, total:p.inventory.total, delta:p.kpis.revenueDelta })),
      insights:[
        {type:'opp', title:'Marina Heights pacing 12% ahead of target', body:'Ahmedabad luxury demand strong. Strong window to test a 3–4% price revision on North Tower.', tag:'Growth', tagcls:'b-pos'},
        {type:'risk', title:'Orchid Square revenue down 4.2%', body:'Gandhinagar absorption slowing in Blocks 2 & 3. Recommend a possession-linked incentive.', tag:'Alert', tagcls:'b-neg'},
        {type:'ai', title:'Vatika Riverfront is your fastest mover', body:'9 units/mo. Open Phase B inventory before momentum cools to maximize portfolio velocity.', tag:'Opportunity', tagcls:'b-brand'}
      ]
    };
  }

  window.AB = { months, projects, leadsAll, stages, owners, inr, inrStr, num, aggregate, agg:aggregate() };
})();
