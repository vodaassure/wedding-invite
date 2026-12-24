(function(){
 const hero=document.querySelector('.v13-hero');
 if(!hero)return;
 const button=hero.querySelector('.v13-cta');
 button?.addEventListener('click',()=>document.getElementById('royal-invite-card')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
})();

(function(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 window.navigateTo=function(page){const target=document.getElementById('page-'+page);if(target)target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});};
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.v14-reveal').forEach(el=>observer.observe(el));
 const bar=document.getElementById('v14-progress-bar');let scheduled=false;
 function progress(){scheduled=false;const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';}
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(progress)}},{passive:true});progress();
 const toggle=document.getElementById('v14-letter-toggle'),letter=document.getElementById('v14-letter-content');
 toggle?.addEventListener('click',()=>{const opening=letter.hidden;letter.hidden=!opening;toggle.setAttribute('aria-expanded',String(opening));const s=toggle.querySelector('span');s.dataset.en=opening?'Close our letter ↑':'Tap to open our letter ✉';s.dataset.hi=opening?'पत्र बंद करें ↑':'हमारा पत्र खोलने के लिए दबाएँ ✉';s.textContent=document.body.classList.contains('lang-hi')?s.dataset.hi:s.dataset.en;if(opening)letter.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});});
 const open=window.openInvitation;
 if(typeof open==='function')window.openInvitation=function(){open();setTimeout(()=>{document.querySelectorAll('.page-view:not(#page-intro)').forEach(e=>e.classList.add('active'));const h=location.hash.replace(/^#(page-)?/,'');if(h&&h!=='home')window.navigateTo(h);},750);};
})();

(function(){
 const page=document.querySelector('#page-schedule .page-content');
 const track=page?.querySelector('.sch-track');
 if(!track)return;
 const timeline=document.createElement('div');timeline.className='v15-timeline';timeline.id='v15-timeline';
 const progress=document.createElement('div');progress.className='v15-timeline-progress';timeline.append(progress);
 const scenes={
 'Bhagwan Ke Geet':{theme:'prayer',symbol:'🪔',caption:'A sacred beginning',date:'11 January 2027'},
 'Haldi':{theme:'haldi',symbol:'🌼',caption:'A celebration of sunshine',date:'13 January 2027'},
 'Mehndi':{theme:'mehndi',symbol:'🌿',caption:'A touch of tradition',date:'14 January 2027'},
 'Sangeet':{theme:'sangeet',symbol:'🎶',caption:'Music, laughter & love',date:'15 January 2027'},
 'Daawat / Dinner':{theme:'daawat',symbol:'🍽️',caption:'Together at the table',date:'15 January 2027'},
 'Baraat':{theme:'baraat',symbol:'🐎',caption:'A royal celebration',date:'15 January 2027'},
 'Panigrahan Sanskar':{theme:'wedding',symbol:'💍',caption:'Our forever begins',date:'15 January 2027'}
 };
 const slides=[...track.querySelectorAll('.sch-slide')];
 const cards=slides.flatMap(sl=>[...sl.querySelectorAll('.event-card')]);
 const mehndi=document.createElement('article');mehndi.className='event-card';mehndi.innerHTML=`<div class="event-head"><div class="event-emoji">🌿</div><div><h4 class="event-name" data-en="Mehndi" data-hi="मेहंदी">Mehndi</h4></div></div><div class="event-meta"><div class="event-detail"><span class="event-detail-label" data-en="TIME" data-hi="समय">TIME</span><span class="event-detail-value" data-en="Evening Onwards" data-hi="शाम से">Evening Onwards</span></div><div class="event-detail"><span class="event-detail-label" data-en="VENUE" data-hi="स्थान">VENUE</span><span class="event-detail-value" data-en="Our Residence" data-hi="निवास स्थान">Our Residence</span></div></div>`;
 cards.splice(2,0,mehndi);
 cards.forEach((card,i)=>{
  const name=card.querySelector('.event-name')?.getAttribute('data-en')||'';const config=scenes[name];if(!config)return;
  const row=document.createElement('div');row.className='v15-row';row.dataset.theme=config.theme;
  const dot=document.createElement('span');dot.className='v15-milestone';dot.setAttribute('aria-hidden','true');dot.textContent=String(i+1).padStart(2,'0');
  const panel=document.createElement('div');panel.className='v15-panel';
  const art=document.createElement('div');art.className='v15-art';art.setAttribute('aria-hidden','true');
  art.innerHTML=`<div class="v15-ornament">✦ ❁ ✦</div><div class="v15-symbol">${config.symbol}</div><div class="v15-art-caption">${config.caption}</div>`;
  const info=document.createElement('div');info.className='v15-info';
  const date=document.createElement('div');date.className='v15-date';date.textContent=config.date;
  info.append(date,card);panel.append(art,info);row.append(dot,panel);timeline.append(row);
  if(name==='Mehndi'){
   const btn=document.createElement('button');btn.type='button';btn.className='sch-cal';btn.textContent='📅 Add to Calendar';btn.dataset.en='📅 Add to Calendar';btn.dataset.hi='📅 कैलेंडर में जोड़ें';
   btn.addEventListener('click',()=>{
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invite//EN','BEGIN:VEVENT','UID:mehndi-20270114@aditya-juhi','DTSTAMP:20261224T000000Z','DTSTART;VALUE=DATE:20270114','DTEND;VALUE=DATE:20270115','SUMMARY:Mehndi - Aditya & Juhi Wedding','LOCATION:Our Residence','DESCRIPTION:Evening onwards. Exact time not confirmed.','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='mehndi-aditya-juhi.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500);
   });card.append(btn);
  }
 });
 page.append(timeline);track.hidden=true;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rows=[...timeline.querySelectorAll('.v15-row')];
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('v15-visible');}),{threshold:.14});rows.forEach(row=>observer.observe(row));}else rows.forEach(row=>row.classList.add('v15-visible'));
 let ticking=false;
 function update(){ticking=false;const box=timeline.getBoundingClientRect();const total=Math.max(1,box.height);const passed=Math.max(0,Math.min(total,innerHeight*.48-box.top));progress.style.height=(passed/total*100)+'%';rows.forEach(row=>{const rect=row.getBoundingClientRect();row.classList.toggle('v15-current',rect.top<innerHeight*.55&&rect.bottom>innerHeight*.35);});}
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update();
 if(reduce)rows.forEach(row=>row.classList.add('v15-visible'));
})();

(function(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const art={prayer:'event-prayer.webp',haldi:'event-haldi.webp',mehndi:'event-mehndi.webp',sangeet:'event-sangeet.webp',daawat:'event-daawat.webp',baraat:'event-baraat.webp',wedding:'event-wedding.webp'};
 const hi={prayer:'मंगलमय शुरुआत',haldi:'हल्दी की खुशियाँ',mehndi:'मेहंदी की रस्म',sangeet:'संगीत और उल्लास',daawat:'स्नेहभोज',baraat:'शाही बारात',wedding:'पाणिग्रहण संस्कार'};
 const timeline=document.querySelector('#v15-timeline');if(!timeline)return;
 timeline.querySelectorAll('.v15-row').forEach(row=>{
   const theme=row.dataset.theme,box=row.querySelector('.v15-art'),cap=box?.querySelector('.v15-art-caption');
   if(!box||!art[theme])return;
   const img=document.createElement('img');img.className='v17-ritual-image';img.src=art[theme];img.loading='lazy';img.alt='';box.prepend(img);
   if(cap){cap.dataset.en=cap.textContent;cap.dataset.hi=hi[theme]||cap.textContent;}
   const date=row.querySelector('.v15-date');if(date){date.dataset.en=date.textContent;date.dataset.hi=date.textContent.replace('January','जनवरी');}
 });
 const horse=document.createElement('img');horse.src='groom-horse.webp';horse.alt='';horse.className='v17-horse';horse.setAttribute('aria-hidden','true');timeline.append(horse);
 let ticking=false;function update(){ticking=false;const r=timeline.getBoundingClientRect(),pos=Math.max(0,Math.min(r.height-80,innerHeight*.48-r.top));horse.style.transform='translateY('+Math.round(pos)+'px)';}
 if(!reduce){addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update();}else horse.style.transform='none';
 const translate=()=>{const lang=document.body.classList.contains('lang-hi')?'hi':'en';document.querySelectorAll('.v14-nav [data-en],.v15-art-caption[data-en],.v15-date[data-en]').forEach(el=>el.textContent=el.dataset[lang]);};
 const observer=new MutationObserver(translate);observer.observe(document.body,{attributes:true,attributeFilter:['class']});translate();
})();
