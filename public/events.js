// Use explicit Pacific offsets for each start and end, including daylight saving time.
export const events = [
  {
    id:'critcon-2026', name:'CritCon 2026', chapter:'Necromunda ’26 · Friday session',
    start:'2026-10-23T12:00-07:00', end:'2026-10-23T16:00-07:00',
    venue:'DoubleTree by Hilton Portland', city:'Portland, OR', address:'1000 NE Multnomah St',
    listing:'https://www.cascadiatabletop.com/events/p/necromunda-26-skirmish-and-open-play-friday-session-1023', source:'CritCon', checked:'2026-12-16',
    poster:'/assets/events/critcon-2026.webp', alt:'Welcome to the Underhive — Necromunda. An industrial skyline in orange haze.',
    hook:'Necromunda ’26 Skirmish and Open Play',
    format:'Friday afternoon at CritCon was a chance to learn the rules, try different gangs and see how a single skirmish fits into a longer campaign. Players could bring their own gang or borrow one at the table. Equipment and maps were provided. The session ticket was $5.'
  },
  {
    id:'holiday-skirmish', name:'Hive Cascadia Holiday Skirmish', chapter:'2026 / Hive Cascadia',
    start:'2026-12-12T12:00-08:00', end:'2026-12-12T20:00-08:00',
    venue:'Mindtaker Miniatures', city:'Vancouver, WA', address:'17030 SE 1st Street, Ste 106',
    bcp:'47I1DIMnJG9k', checked:'2026-12-16',
    hook:'Three rounds. One vault. How long can an alliance last?',
    format:'Two skirmishes led into The Deep Engine, a multiplayer finale across two battlefields. Gangs started with 750 credits and up to six fighters. Entry was $10 at check-in.'
  },
  {
    id:'a-fragile-peace', name:'A Fragile Peace', chapter:'The Campaign for Cascadia · Chapter I',
    start:'2027-01-17T12:00-08:00', end:'2027-01-17T20:00-08:00',
    venue:'Fate &amp; Fury Games', city:'Vancouver, WA', address:'11023 NE Burton Road',
    bcp:'ZCNUZmrTYE5e', checked:'2026-12-16', packet:'1ZTujdBA_MWlN2jlKiaWvNDudC_iH47SgJ5Db1dDfDKs',
    hook:'The shift bells still ring. The workers have disappeared. Who’s collecting their wages?',
    format:'Three narrative skirmishes using the 2026 edition.',
    bring:'A 750-credit gang with a fixed crew of five or six fighters. Infantry only. Leave vehicles and mounts at home.',
    fee:'The packet lists $25 at check-in, subject to organizer confirmation.'
  },
  {
    id:'hive-landia-lockdown', name:'The Hive Landia Lockdown', chapter:'The Campaign for Cascadia · Chapter II',
    start:'2027-02-06T11:00-08:00', end:'2027-02-06T19:00-08:00',
    venue:'The Portland Game Store', city:'Portland, OR', address:'922 N Killingsworth Street',
    bcp:'CkGTivvvjp0g', checked:'2026-12-16', packet:'1rW1ud0bdp5SQkLMkQ_zZQuxYGxx7j2degsqUUYpTd7U',
    hook:'The lifts are sealed. Water costs more every shift. How long can your gang hold its territory?',
    format:'Three scenarios over two cycles of a one-day Mundane Campaign using the 2026 skirmish rules.',
    bring:'A 750-credit gang. Each weapon costs at most 25 credits. No Trading Post, Black Market, vehicles or mounts.',
    note:'Use Saturday, February 6 as shown on BCP and the packet cover. The timetable inside the packet still says February 9.'
  },
  {
    id:'wheels-of-fury', name:'Wheels of Fury', chapter:'The Campaign for Cascadia · Chapter III',
    start:'2027-03-21T11:00-07:00', end:'2027-03-21T19:00-07:00', provisional:true,
    venue:'Board Bard Games', city:'Portland, OR',
    bcp:'FwbfjTurYvyq', checked:'2026-12-16', packet:'1qLHYBVTnwv7BCjgOeZ3r40rOCGDmpAnRTwzgW1zvUEk',
    hook:'The last road out of Hive Landia is open. The toll-keepers take promethium and ammunition.',
    format:'Three underhive races. Damage carries over, so budget for repairs and upgrades between heats.',
    bring:'One Custom Medium vehicle and crew. Fit the crew, weapons and upgrades into 400 credits. Make the chassis, facing and weapons clear on your model.',
    racer:true, note:'The date and hours are provisional. Check BCP before travelling.'
  }
].sort((a,b)=>Date.parse(a.start)-Date.parse(b.start));

const timeZone='America/Los_Angeles';
const clock = iso => new Date(iso).toLocaleTimeString('en-US',{timeZone,hour:'numeric',minute:'2-digit'}).replace(':00','');
const when = e => `<time datetime="${e.start}">${new Date(e.start).toLocaleDateString('en-US',{timeZone,dateStyle:'full'})}</time> · ${clock(e.start)}–${clock(e.end)} Pacific${e.provisional?' · Provisional':''}`;
const past = e => Date.now() >= Date.parse(e.end);
const logistics = e => `<p>${when(e)}</p><p>${e.venue} · ${e.city}</p>`;
const card = (e,label) => `<section class="signal-dispatch"><div><p class="eyebrow">${label}</p><h2>${e.name}</h2>${logistics(e)}</div><a class="button ${past(e)?'secondary':'primary'}" href="#/events/${e.id}">${past(e)?'View archive':'Event details'} ↗</a></section>`;
export function nextEvent(){
  const next=events.find(e=>!past(e));
  return next ? card(next,'Next event / '+next.chapter) : '<a class="text-link" href="#/events">Browse events ↗</a>';
}
const entry = racer => `<p>Register interest on Best Coast Pairings, then prepare your ${racer?'racer':'gang'} roster in <a href="https://www.mundamanager.com/">MundaManager</a>. Present it for review and pay at check-in. Your entry is confirmed when an organizer adds your approved ${racer?'racer':'gang'} to the MundaManager campaign.</p>`;
export function eventsPage(id,heading,notFound){
  if(id){
    const e=events.find(item=>item.id===id);
    if(!e)return notFound();
    const ended=past(e);
    const source=e.source || 'BCP';
    const listing=e.listing || `https://www.bestcoastpairings.com/event/${e.bcp}`;
    const place=[e.venue.replace('&amp;','&'),e.address,e.city].filter(Boolean).join(', ');
    return `<article class="article-page"><a class="text-link" href="#/events">← All events</a>
      <p class="eyebrow">${e.chapter} / ${ended?'Ended':'Upcoming'}</p><h1>${e.name}</h1>
      <p class="article-dek">${e.hook}</p><div class="article-body">${logistics(e)}
      <p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(place)}">Directions${e.address?' · '+e.address:''} ↗</a></p></div>
      <div class="article-actions"><a class="button ${ended?'secondary':'primary'}" href="${listing}">${ended?'Past listing on '+source:'Register interest on BCP'} ↗</a>
      ${e.packet?`<a class="button secondary" href="https://docs.google.com/document/d/${e.packet}/edit?usp=sharing">Player packet ↗</a>`:''}</div>
      <div class="article-body">${e.note?`<p><strong>${e.note}</strong></p>`:''}<h2>Format</h2><p>${e.format}</p>
      ${e.poster?`<figure class="route-figure"><a href="${e.poster}"><img src="${e.poster}" width="1080" height="1080" alt="${e.alt}"></a></figure>`:''}
      ${ended?'':`<h2>What to bring</h2><p>${e.bring}</p><h2>Joining the campaign</h2>${entry(e.racer)}<p>${e.fee||'Admission amount to be confirmed.'}</p>`}
      <p>${e.poster?'':`<a href="#/blog/${e.packet?'2027-plans':'2026-recap'}">${e.packet?'Read the campaign announcement':'Read the skirmish recap'}</a> · `}<a href="#/gallery">Photo gallery</a></p>
      <small>${source} listing checked ${e.checked}</small></div></article>`;
  }
  const upcoming=events.filter(e=>!past(e));
  return heading('NWN','HIVE CASCADIA','EVENTS.','Join at any chapter. All times are Pacific.')+
    (upcoming.length?nextEvent():'<p>No upcoming dates announced.</p>')+
    upcoming.slice(1).map(e=>card(e,'Upcoming / '+e.chapter)).join('')+
    `<section class="article-body"><h2>Proposed stops for 2027</h2><p>April · Ash Wastes<br>May · Necromunda ’95<br>Later · Road to CritCon</p>
    <p><a href="#/blog/2027-plans">See the route to CritCon ↗</a></p><h2>How to attend</h2><p>New players are welcome. Check the player packet for your chapter before building a gang or racer.</p>${entry(false)}
    <h2>Past events</h2></section>`+events.filter(past).reverse().map(e=>card(e,'Ended')).join('');
}
