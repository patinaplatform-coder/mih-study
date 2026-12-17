var BE_URL='./';
{
const LANG=window.LANG||'en',PAGE='be',I18N=((window.I18N_D||{})[PAGE])||{},MISS=window.I18N_MISS,SRC0=String(window.SRC||'');
const tr=(s,...a)=>{let v=I18N[s];if(v==null){v=s;if(MISS)MISS.add(s)}return String(v).replace(/\{(\d)\}/g,(m,k)=>a[k]??'')};
const J=x=>x.join(/^(ja|zh)$/.test(LANG)?'、':', ');
document.documentElement.lang=LANG==='pt'?'pt-BR':LANG==='zh'?'zh-CN':LANG;
if(LANG!=='en'||MISS){const SK=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/,done=new WeakMap();
 const tn=n=>{const p=n.parentNode;if(!p||SK.test(p.nodeName)||done.get(n)===n.data)return;const t=n.data,k=t.trim();if(!k||!/[A-Za-z]/.test(k))return;if(p.closest&&p.closest('[translate=no]'))return;const v=I18N[k];if(v==null){if(MISS)MISS.add(k);return}if(v!==k)n.data=t.replace(k,v);done.set(n,n.data)};
 const at=e=>['placeholder','aria-label','title'].forEach(a=>{const v=e.getAttribute(a);if(!v)return;if(I18N[v]!=null)e.setAttribute(a,I18N[v]);else if(MISS)MISS.add(v)});
 const walk=r=>{if(r.nodeType===3)return tn(r);if(r.nodeType!==1)return;at(r);const w=document.createTreeWalker(r,5);let n;while(n=w.nextNode()){if(n.nodeType===1)at(n);else tn(n)}};
 walk(document.body);new MutationObserver(ms=>ms.forEach(m=>m.type==='characterData'?tn(m.target):m.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true,characterData:true})}
PATINA_LG();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const OTHER='Something else, let me explain';
const SCENES=['Electronic / club','Techno / house','Experimental / noise','Sound art / installation','Hip-hop / rap','Battle rap','Baile funk','Samba / pagode','MPB','Sertanejo / country','Folk / traditional','Rock / indie / punk','Metal','Jazz','Classical / new music','Pop','Singer-songwriter','Reggaeton / Latin','Afrobeats / amapiano',OTHER];
const DIMS=[['d1','Body of work','Releases and output'],['d2','Live record','Shows: how many, how big, paid, where'],['d3','Reach & recognition','Audience and press, relative to their scene'],['d4','Network & affiliations','Collectives, labels, agencies, shared lineups'],['d5','Coherence','Music, self-description, materials and history fit together'],['d6','Professional assets','Bio, photos, live video, press kit, rider'],['d7','Craft depth','Technique, training, years of practice'],['mo','Momentum','Rising or falling over the last 1–2 years'],['sl','Scene knowledge','Knows the scene they want to enter']];
const PAIRS=[
 {opp:'90-min live slot',ctx:'300-capacity experimental club · international lineup',A:['Live electronics duo','2 EPs on a small label','~25 shows a year, mostly local, 3 abroad','Strong live video online','Plays regularly with a known local collective'],B:['Solo noise / sound artist','1 album on a respected label, reviewed in niche press','6 shows last year','No live video','Residency at an art space']},
 {opp:'Peak-time DJ slot',ctx:'1,500-capacity club · local + international lineup',A:['DJ, resident at a 200-capacity bar for 3 years','~40 gigs a year','Popular monthly radio mix','No releases'],B:['Producer-DJ','3 EPs, one on a well-known label','~10 gigs a year','Big streaming numbers, small live history']},
 {opp:'Support slot on a tour',ctx:'Touring hip-hop act · 800-capacity venue',A:['Rapper','2 self-released mixtapes','Won the city battle-rap league','~15 shows a year, mostly open mics'],B:['Rapper / singer','1 album, ~80k monthly listeners','4 shows in total','Managed by a small agency']}];
const WHY=['Live record','Releases','Reach','Network','Coherence','Fits the night','Professional materials',OTHER];
const LIVE=[[0,'Never performed publicly'],[1,'In between'],[2,'Regular local shows, mostly small or unpaid'],[3,'In between'],[4,'Regular paid shows; national + some international; known niche venues'],[5,'In between'],[6,'Regular international touring; featured at established festivals']];
const STEPS=[
 {id:'about',k:'about',t:'Who are you?',h:'Answer as yourself. Nothing here is shown publicly.'},
 {id:'first',k:'chips',t:'A new artist lands on your desk. What do you check first?',h:'Pick up to three.',max:3,o:['The music itself','Live video','Where they have played','Who they played with','Who recommended them','Label, agency or management','Press and reviews','Social and streaming numbers','Photos and visual identity','Bio and concept','How they write to me',OTHER],open:'What makes you stop reading?'},
 {id:'ready',k:'open',t:'Ready vs almost ready',h:'What is the difference between an artist who is ready for your kind of slot and one who is almost ready?'},
 {id:'dims',k:'rate',t:'How much does each of these matter to you?',h:'Rate each one on its own. The poster bills them by your answers.',items:DIMS,sc:['Matters a lot','Some','Not really','Depends'],open:'What is missing from this list?'},
 {id:'coh',k:'chips',t:'Do you notice coherence?',h:'Whether music, self-description, materials and history fit together.',single:1,o:['Always','Often','Rarely','Not a thing for me',OTHER],open:'How do you spot it, or its absence?'},
 {id:'num',k:'chips',t:'Followers and streams tell me…',h:'',single:1,o:['A lot','Something','Little','They often mislead',OTHER],open:'When do numbers mislead?'},
 {id:'flags',k:'chips',t:'Red flags',h:'What makes you say no straight away? Pick any.',o:['No live video','Numbers look bought','Slow or unreliable replies','Unclear concept','Copies someone else','Bad reputation with venues','Unrealistic fee or rider','Mass-mailed pitch','Nothing recent',OTHER],open:'Tell us about one.'},
 {id:'bar',k:'chips',t:'How does a venue or festival set the level it books?',h:'Pick any that apply in your world.',o:["The booker's or curator's taste",'Written criteria','Ticket-sales history','Agency relationships','Who they and similar places booked before','Budget and fee range','Local draw and audience','The programme theme','Funding requirements',OTHER],open:'From the outside, how can you tell if a place is open to newcomers?'},
 {id:'access',k:'rate',t:'Who can reach these opportunities?',h:'Rate each type on its own.',items:[['big','Big festivals (10k+)',''],['mid','Mid-size festivals',''],['show','Showcase festivals and conferences',''],['club','Club nights at known clubs',''],['diy','Small bars and DIY spaces',''],['res','Residencies and open calls',''],['inst','Art institutions and galleries',''],['sup','Support slots on tours',''],['coll','Collective-run parties','']],sc:['Agency only','Either way','Artist can reach alone',"Don't know"],open:'Anything that surprised people you know?'},
 {id:'lead',k:'lead',t:'When is the right moment to approach?',h:'How far ahead are slots filled?'},
 {id:'p0',k:'pair',p:0,t:'Who is more ready?',h:'Anonymized, illustrative profiles. Pick A, B or can’t tell.'},
 {id:'p1',k:'pair',p:1,t:'Who is more ready?',h:'Round 2 of 3.'},
 {id:'p2',k:'pair',p:2,t:'Who is more ready?',h:'Round 3 of 3.'},
 {id:'lad',k:'ladder',t:'Place artist A from round 1 on the live record ladder',h:'Ranges are fine: tap two rungs if it is in between.'},
 {id:'src',k:'chips',t:'Where do you find out about artists and opportunities?',h:'Pick any.',o:['Resident Advisor','Instagram','TikTok','Bandcamp','SoundCloud','Spotify','YouTube','Word of mouth','Agency rosters','Showcase festivals','Radio and mixes','Press and blogs','Directories or databases','Email submissions',OTHER]},
 {id:'panel',k:'chips',t:'Would you do more 2-minute rating rounds like the ones above?',h:'They train the system. Pick what would make it worth your time.',o:['Yes','Maybe','No','Early access to new artists','Credit as a founding curator','A scene insights report','Payment','Meeting other bookers',OTHER],open:'Anything else about how this should work for you?'},
 {id:'who',k:'open',t:'Who else should Gabriel talk to?',h:'Bookers, promoters, programmers, anywhere in the world. Names stay private.'},
 {id:'end',k:'end',t:'Thank you',h:''}];

let S,i=0,t0=Date.now();
const blank=()=>({sid:uid(),v:'be-0.2',lang:LANG,src:SRC0,started:Date.now(),updated:Date.now(),mode:'',who:{name:'',roles:[],city:'',country:'',scenes:[],scale:[]},a:{},heard:{},t:{},summary:null});
try{const d=JSON.parse(localStorage.getItem('beg-draft')||'null');S=d&&d.sid?d:blank();i=Math.min(+localStorage.getItem('beg-step')||0,STEPS.length-1)}catch(e){S=blank()}
S.lang=LANG;if(SRC0&&!S.src)S.src=SRC0;
const A=id=>S.a[id]||(S.a[id]={sel:[],other:'',note:'',r:{}});
let DB=null,USER=null,SAMPLE=null,DICT=null,canSave=true;

const $=s=>document.querySelector(s),main=$('#main'),side=$('#side');
let SV='';const st=t=>{if(window.PATINA_ST)PATINA_ST(t);$('#st').textContent=t;SV=t;fin()};
function fin(){const f=document.getElementById('fin');if(!f)return;const ok=/^Saved/.test(SV),bad=/^Not saved/.test(SV);f.className='fin'+(ok?' ok':bad?' bad':'');f.innerHTML=ok?'<b>You\u2019re all set \u2713</b><span>Your answers are saved. Thank you! You can close this page now.</span>':bad?'<b>Your answers are not saved yet</b><span>Check your internet connection and tap Try again. If it still does not work, tap Copy all answers and send the text to Gabriel.</span><button class="ghost" id="retry">Try again</button>':'<b>Saving your answers\u2026</b><span>One moment, please keep this page open.</span>'}

function chipRow(id,opts,sel,attr){return '<div class="chips">'+opts.map(o=>`<button class="chip" ${attr}="${esc(id)}" data-v="${esc(o)}" aria-pressed="${sel.includes(o)}">${esc(o)}</button>`).join('')+'</div>'}
function otherBox(id,a,opts){return a.sel.includes(OTHER)?`<label class="f" for="o-${id}">Tell us more</label><input type="text" id="o-${id}" data-o="${id}" value="${esc(a.other)}">`:''}
function openBox(id,label,a){const h=S.heard[id];return `<div class="open"><label class="f" for="n-${id}">${esc(label)}</label><textarea id="n-${id}" data-n="${id}" placeholder="Speak or type. Speaking usually gives a fuller answer.">${esc(a.note)}</textarea><div class="tools"><button class="ghost" data-mic="${id}" ${DICT?'':'hidden'}>🎙 Speak</button><button class="ghost" data-hear="${id}" ${SAMPLE?'':'hidden'}>What did Claude hear?</button><span class="partial" id="pa-${id}"></span></div>${h?`<div class="heard"><b>Claude heard</b><span>${esc(h.heard)}</span>${h.followup?`<b style="margin-top:6px">Follow-up you could ask</b><span>${esc(h.followup)}</span>`:''}</div>`:''}</div>`}

function render(){
 const s=STEPS[i],a=A(s.id);let h=`<p class="step">${esc(tr('Step {0} of {1}',i+1,STEPS.length))}</p><h2>${esc(s.t)}</h2>${s.h?`<p class="help">${esc(s.h)}</p>`:''}`;
 if(s.k==='about'){const w=S.who;h+=`<div class="two"><div><label class="f" for="w-name">Name or alias (optional)</label><input type="text" id="w-name" data-w="name" value="${esc(w.name)}"></div><div><label class="f" for="w-city">Based in (city)</label><input type="text" id="w-city" data-w="city" value="${esc(w.city)}"></div><div><label class="f" for="w-country">Country</label><input type="text" id="w-country" data-w="country" value="${esc(w.country)}"></div><div><label class="f" for="w-email">Email (optional)</label><input type="email" id="w-email" data-w="email" value="${esc(w.email||'')}"></div></div><p class="help">Only used to send you a link to continue if you pause, and at most two reminders.</p>
 <h3>Who is filling this in?</h3>${chipRow('mode',["I'm answering on my own",'Someone is interviewing me'],[S.mode],'data-mode')}
 <h3>What do you do? (pick any)</h3>${chipRow('roles',['Booking agent','Agency owner','Promoter','Venue booker','Festival programmer','Curator (art space or institution)','Collective organiser','Label','Manager','Artist','Journalist or radio',OTHER],w.roles,'data-wl')}${w.roles.includes(OTHER)?`<label class="f" for="w-ro">Tell us more</label><input type="text" id="w-ro" data-w="roleOther" value="${esc(w.roleOther||'')}">`:''}
 <h3>Scenes you work in</h3>${chipRow('scenes',SCENES,w.scenes,'data-wl')}
 <h3>Room sizes you usually book or work with</h3>${chipRow('scale',['Under 100','100–500','500–2,000','2,000–10,000','10,000+'],w.scale,'data-wl')}`}
 if(s.k==='chips'){h+=chipRow(s.id,s.o,a.sel,'data-c')+otherBox(s.id,a)+(s.open?openBox(s.id,s.open,a):'')}
 if(s.k==='open'){h+=openBox(s.id,'Your answer',a).replace('class="open"','class="open" style="border:0;padding:0;margin:0"')}
 if(s.k==='rate'){h+='<div class="rate">'+s.items.map(([k,n,d])=>`<div class="rrow"><div class="nm">${esc(n)}</div>${d?`<div class="hn">${esc(d)}</div>`:''}${chipRow(s.id+'|'+k,s.sc.concat(s.id==='dims'?[]:[]),[a.r[k]],'data-r')}</div>`).join('')+'</div>'+openBox(s.id,s.open,a)}
 if(s.k==='lead'){const L=['Under 1 month','1–3 months','3–6 months','6–12 months','12+ months','Depends'];h+=`<h3>Festivals</h3>${chipRow(s.id+'|fest',L,[a.r.fest],'data-r')}<h3>Club nights</h3>${chipRow(s.id+'|club',L,[a.r.club],'data-r')}<h3>Residencies and open calls</h3>${chipRow(s.id+'|res',L,[a.r.res],'data-r')}`+openBox(s.id,'When is the best moment to write to them?',a)}
 if(s.k==='pair'){const P=PAIRS[s.p];const card=(L)=>`<div class="prof ${a.pick===L?'pick':''}"><h4>Artist ${L}</h4><ul>${P[L].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  h+=`<div class="opp">${esc(P.opp)}<small>${esc(P.ctx)}</small></div><div class="pair">${card('A')}${card('B')}</div><h3>Who is more ready for this?</h3>${chipRow(s.id,['A','B',"Can't tell"],[a.pick],'data-pick')}<h3>Why? (pick any)</h3>${chipRow(s.id,WHY,a.sel,'data-c')}${otherBox(s.id,a)}`+openBox(s.id,'Anything else that decided it?',a)}
 if(s.k==='ladder'){const P=PAIRS[0];h+=`<div class="opp">Artist A, round 1<small>${esc(P.A.map(x=>tr(x)).join(' · '))}</small></div><div class="ladder">`+LIVE.map(([n,d])=>`<button class="rung" data-lad="${n}" aria-pressed="${(a.lv||[]).includes(n)}"><b>${n}</b><span>${esc(d)}</span></button>`).join('')+`</div><h3>How did these rating rounds feel?</h3>${chipRow(s.id+'|feel',['Easy','OK','Confusing'],[a.r.feel],'data-r')}<h3>Would you do 20 of them?</h3>${chipRow(s.id+'|twenty',['Yes','Maybe','No'],[a.r.twenty],'data-r')}`+openBox(s.id,'What would make the profiles easier to judge?',a)}
 if(s.k==='end'){h+=`<div id="fin" class="fin"></div><p class="help">Your answers help shape how Patina judges artists and opportunities across scenes, not only in one city.</p><div class="tools"><button class="next" id="sumb" ${SAMPLE?'':'hidden'}>What did Claude take away?</button><button class="ghost" id="copy">Copy all answers</button><button class="ghost" id="newb">Start a new session</button></div><div id="sumo">${sumHTML()}</div><p class="cap">Answers save automatically. If the top of the page says they are not saved, tap Copy and send the text to Gabriel.</p><div id="ep" style="margin-top:18px">${posterHTML()}</div>`}
 h+=`<div class="nav"><button class="ghost" id="back" ${i?'':'disabled'}>Back</button>${i<STEPS.length-1?`<button class="next" id="next">${i===0?'Start':'Next'}</button>`:''}</div>`;
 main.innerHTML=h;fin();if(window.__ps!==i){window.__ps=i;main.classList.remove('enter');void main.offsetWidth;main.classList.add('enter')}else main.classList.remove('enter');
 $('#bar').style.setProperty('--p',i/(STEPS.length-1));
 side.innerHTML=posterHTML()+'<p class="cap">Your lineup of what matters. It re-bills as you rate the dimensions in step 4.</p>';
 side.classList.toggle('show',s.id==='dims');
 try{localStorage.setItem('beg-draft',JSON.stringify(S));localStorage.setItem('beg-step',i)}catch(e){}
}
function posterHTML(){const r=(S.a.dims||{}).r||{},W={'Matters a lot':3,'Some':2,'Depends':1,'Not really':0};
 const tiers=[3,2,1,0].map(w=>DIMS.filter(([k])=>(r[k]?W[r[k]]:1)===w&&(w!==1||r[k]||true)).map(d=>d[1]));
 const rows=tiers.map((l,w)=>l.length?`<p class="tier t${3-w}">${l.map(x=>esc(tr(x))).join(' · ')}</p>`:'').join('');
 const who=S.who.name||tr('you'),where=[S.who.city,S.who.country].filter(Boolean).join(', ');
 return `<div class="poster"><p class="pk">Patina presents</p><p class="pt">What makes an artist ready</p>${rows}<div class="pf">${esc(tr('Curated by {0}',who))}${where?' · '+esc(where):''}</div></div>`}
function sumHTML(){const m=S.summary;if(!m)return '';const L=(t,a)=>a&&a.length?`<h3>${t}</h3><ul class="sum">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';return L('Key takeaways',m.takeaways)+L('Dimensions to add, drop or reweight',m.ruler)+L('How opportunities set their bar',m.omi)+L('Red flags',m.flags)+L('Worth quoting',m.quotes)}

let tm=null,saving=false,dirty=false;
function later(){clearTimeout(tm);tm=setTimeout(save,900)}
function save(){try{localStorage.setItem('beg-draft',JSON.stringify(S))}catch(e){}
 const g=window.google&&google.script&&google.script.run;if(!g)return;if(!S.t||S.t[STEPS[0].id]==null)return;if(saving){dirty=true;return}saving=true;S.updated=Date.now();st('Saving…');
 g.withSuccessHandler(()=>{st('Saved');saving=false;if(dirty){dirty=false;save()}}).withFailureHandler(()=>{st('Not saved yet. Use Copy at the end');saving=false}).save(JSON.stringify(S))}
function go(d){const s=STEPS[i];S.t[s.id]=(S.t[s.id]||0)+(Date.now()-t0);t0=Date.now();i=Math.max(0,Math.min(STEPS.length-1,i+d));render();save();window.scrollTo({top:0})}
function toggle(arr,v,max,single){const k=arr.indexOf(v);if(single){arr.length=0;if(k<0)arr.push(v);return}if(k>=0)arr.splice(k,1);else if(!max||arr.length<max)arr.push(v)}

main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='retry'){st('Saving…');save();return}const s=STEPS[i];
 if(b.id==='next')return go(1);if(b.id==='back')return go(-1);
 if(b.dataset.c){const a=A(b.dataset.c);toggle(a.sel,b.dataset.v,s.max,s.single);render();later();return}
 if(b.dataset.mode){S.mode=S.mode===b.dataset.v?'':b.dataset.v;render();later();return}
 if(b.dataset.wl){toggle(S.who[b.dataset.wl],b.dataset.v);render();later();return}
 if(b.dataset.r){const [id,k]=b.dataset.r.split('|');const a=A(id);a.r[k]=a.r[k]===b.dataset.v?'':b.dataset.v;render();later();return}
 if(b.dataset.pick){const a=A(b.dataset.pick);a.pick=a.pick===b.dataset.v?'':b.dataset.v;render();later();return}
 if(b.dataset.lad){const a=A(s.id);a.lv=a.lv||[];toggle(a.lv,+b.dataset.lad);if(a.lv.length>2)a.lv.splice(0,1);a.lv.sort();render();later();return}
 if(b.dataset.mic)return mic(b.dataset.mic,b);
 if(b.dataset.hear)return hear(b.dataset.hear,b);
 if(b.id==='copy')return copyAll(b);
 if(b.id==='newb'){S=blank();i=0;t0=Date.now();render();return}
 if(b.id==='sumb')return summarize(b)});
main.addEventListener('input',e=>{const x=e.target;
 if(x.dataset.n){A(x.dataset.n).note=x.value;later()}
 if(x.dataset.o){A(x.dataset.o).other=x.value;later()}
 if(x.dataset.w){S.who[x.dataset.w]=x.value;side.innerHTML=posterHTML();later()}});

let micFor=null;
function mic(id,b){if(!DICT)return;if(micFor===id){DICT.stop().catch(()=>{});return}
 micFor=id;DICT.start().catch(err=>{micFor=null;if(err&&err.code==='not_granted'){DICT=null;render()}});document.querySelectorAll('[data-mic]').forEach(x=>x.classList.toggle('on',x.dataset.mic===id));b.textContent='■ Stop'}
function wireDict(){DICT.onPartial(({text})=>{const p=micFor&&document.getElementById('pa-'+micFor);if(p)p.textContent=text});
 DICT.onFinal(({text})=>{if(!micFor)return;const a=A(micFor);a.note=(a.note?a.note.trimEnd()+' ':'')+text.trim();const ta=document.getElementById('n-'+micFor);if(ta)ta.value=a.note;const p=document.getElementById('pa-'+micFor);if(p)p.textContent='';later()});
 DICT.onState(({state})=>{if(state==='idle'){micFor=null;document.querySelectorAll('[data-mic]').forEach(x=>{x.classList.remove('on');x.textContent='🎙 Speak'})}})}

const ctx=()=>`Respondent: ${(S.who.roles||[]).join(', ')||'industry person'} based in ${S.who.city||'?'}, ${S.who.country||'?'}; scenes: ${(S.who.scenes||[]).join(', ')||'?'}.`;
async function hear(id,b){const s=STEPS.find(x=>x.id===id),a=A(id);if(!a.note.trim()&&!a.sel.length){b.textContent='Add an answer first';return}
 b.disabled=true;b.textContent='Listening…';
 const q=`You are a quiet note-taker in a music-industry research interview for Patina, a platform that matches independent artists from every scene worldwide with opportunities. ${ctx()}
Question: "${s.t}". Selected: ${a.sel.join('; ')||'none'}${a.other?'; other: '+a.other:''}. Spoken/typed answer: """${a.note}"""
Reply ONLY with JSON: {"heard":"what they said, in one plain sentence of at most 30 words, no praise","followup":"one short, neutral follow-up question the interviewer could ask next, at most 20 words"}`;
 try{let v;try{v=await SAMPLE.json(q,{modelTier:'quick'})}catch(e){const r=await SAMPLE(q,{modelTier:'quick'});v=JSON.parse((r.text||'').replace(/^[^{]*/,'').replace(/[^}]*$/,''))}
  S.heard[id]={heard:String(v.heard||''),followup:String(v.followup||'')};render();save()}
 catch(e){b.disabled=false;b.textContent=e&&e.code==='rate_limited'?'Busy, try again in a moment':'Claude could not answer';if(e&&e.code==='not_granted'){SAMPLE=null}}}
async function summarize(b){b.disabled=true;b.textContent='Reading your answers…';
 const q=`You help build Patina, an intelligence that matches independent artists from every scene worldwide with opportunities. It scores artists on a maturity ruler (body of work, live record, reach, network, coherence, professional assets, craft depth, momentum, scene knowledge) and opportunities by who they actually book. ${ctx()} Be careful: one person's view describes their own scene and city, not the world.
Their answers as JSON: ${JSON.stringify({who:S.who,answers:S.a})}
Reply ONLY with JSON: {"takeaways":[3-5 short plain sentences],"ruler":[dimensions they would add, drop or reweight, each with the reason],"omi":[signals about how opportunities set their bar or openness that Patina could collect],"flags":[red flags they named],"quotes":[up to 3 short phrases in their own words, copied exactly from their answers]} Use [] where nothing fits. No praise.`;
 try{let v;try{v=await SAMPLE.json(q,{modelTier:'default'})}catch(e){const r=await SAMPLE(q);v=JSON.parse((r.text||'').replace(/^[^{]*/,'').replace(/[^}]*$/,''))}
  const arr=x=>Array.isArray(x)?x.map(String).slice(0,8):[];S.summary={takeaways:arr(v.takeaways),ruler:arr(v.ruler),omi:arr(v.omi),flags:arr(v.flags),quotes:arr(v.quotes)};render();save()}
 catch(e){b.disabled=false;b.textContent='Claude could not answer. Try again'}}
function plain(){const L=[`Booker's Eye · ${new Date(S.started).toLocaleString()} · session ${S.sid}`,`Name: ${S.who.name} · ${S.who.city}, ${S.who.country} · ${S.mode}`,`Roles: ${S.who.roles.join(', ')} · Scenes: ${S.who.scenes.join(', ')} · Rooms: ${S.who.scale.join(', ')}`,''];
 STEPS.forEach(s=>{const a=S.a[s.id];if(!a)return;const p=[];if(a.pick)p.push('Pick: '+a.pick);if(a.lv&&a.lv.length)p.push('Level: '+a.lv.join('–'));if(a.sel&&a.sel.length)p.push(a.sel.join('; '));if(a.other)p.push('Other: '+a.other);const r=Object.entries(a.r||{}).filter(([,v])=>v);if(r.length)p.push(r.map(([k,v])=>`${(DIMS.find(d=>d[0]===k)||[k,k])[1]}: ${v}`).join(' | '));if(a.note)p.push('Said: '+a.note);if(p.length)L.push('# '+s.t,...p,'')});return L.join('\n')}
async function copyAll(b){const t=plain();try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){const o=$('#sumo');o.insertAdjacentHTML('beforeend','<label class="f" for="cpy">Select all and copy</label><textarea id="cpy" readonly></textarea>');$('#cpy').value=t;$('#cpy').select()}}



render();
save();
if(window.RK){try{google.script.run.withSuccessHandler(j=>{if(!j)return;try{const d=JSON.parse(j);if(!d||!d.sid)return;S=d;S.lang=LANG;const ids=STEPS.map(x=>x.id||x);let k=0;ids.forEach((id,n)=>{if(S.t&&S.t[id]!=null)k=n+1});i=Math.min(k,STEPS.length-2);render();save()}catch(e){}}).resume(window.RK)}catch(e){}}
}
