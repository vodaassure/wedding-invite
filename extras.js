(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hindi=()=>document.body.classList.contains('lang-hi');
const t=(tag,en,hi,cls='')=>`<${tag} class="${cls}" data-en="${en}" data-hi="${hi}">${hindi()?hi:en}</${tag}>`;
function burst(x,y,icons,n=18){
  if(still)return;
  for(let i=0;i<n;i++){
    const e=document.createElement('span');e.className='x-fx';e.textContent=icons[i%icons.length];
    e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);
    const a=Math.random()*Math.PI*2,r=50+Math.random()*110;
    e.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+40}px) rotate(${a}rad)`,opacity:0}],{duration:1100+Math.random()*500,easing:'ease-out'}).onfinish=()=>e.remove();
  }
}
const mid=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];};

const card=document.getElementById('royal-invite-card');
if(card){
  const box=document.createElement('div');box.className='x-box';
  box.innerHTML=t('h3','Scratch to reveal our special date','शुभ तिथि जानने के लिए खुरचें')+`<div class="x-scratch">${t('span','15 January 2027','15 जनवरी 2027')}<canvas tabindex="0" aria-label="Reveal date"></canvas></div>`;
  card.after(box);
  const c=box.querySelector('canvas'),g=c.getContext('2d');let ready=false,done=false,down=false,moves=0;
  const paint=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;const f=g.createLinearGradient(0,0,c.width,c.height);f.addColorStop(0,'#a67c1e');f.addColorStop(.5,'#f3e5ab');f.addColorStop(1,'#d4af37');g.fillStyle=f;g.fillRect(0,0,c.width,c.height);g.fillStyle='#4a0715';g.font='600 18px serif';g.textAlign='center';g.fillText('✨ Scratch here ✨',c.width/2,c.height/2+6);ready=true;};
  new ResizeObserver(()=>{if(!done&&c.offsetWidth&&(!ready||c.width!==c.offsetWidth))paint();}).observe(c);
  const reveal=()=>{if(done)return;done=true;c.style.opacity=0;c.style.pointerEvents='none';burst(...mid(c),['🎉','✨','🌸','💛'],30);};
  const scratch=e=>{
    if(!down||done)return;
    const r=c.getBoundingClientRect();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(e.clientX-r.left,e.clientY-r.top,24,0,7);g.fill();
    if(++moves%8)return;
    const d=g.getImageData(0,0,c.width,c.height).data;let clear=0,all=0;
    for(let i=3;i<d.length;i+=64){all++;if(!d[i])clear++;}
    if(clear/all>.45)reveal();
  };
  c.addEventListener('pointerdown',e=>{down=true;c.setPointerCapture(e.pointerId);scratch(e);});
  c.addEventListener('pointermove',scratch);
  c.addEventListener('pointerup',()=>down=false);c.addEventListener('pointercancel',()=>down=false);
  c.addEventListener('keydown',e=>{if(e.key==='Enter')reveal();});
}

const fx={prayer:['🪔','🌸','✨'],haldi:['🌼','🟡','🌻'],mehndi:['🌿','🍃','✨'],sangeet:['🎵','🎶','✨'],daawat:['🍬','🌸','✨'],baraat:['🎆','🎇','✨'],wedding:['❤','🌹','💍']};
const rows=[...document.querySelectorAll('.v15-row')];
const setOpen=(row,on)=>{row.classList.toggle('x-open',on);row.querySelector('.v15-info').inert=!on;row.querySelector('.x-door').tabIndex=on?-1:0;};
rows.forEach(row=>{
  const icons=fx[row.dataset.theme],panel=row.querySelector('.v15-panel'),n=row.querySelector('.event-name');
  const door=document.createElement('div');door.className='x-door';door.setAttribute('role','button');
  door.innerHTML='<i></i><i></i><b>'+t('span',n.dataset.en,n.dataset.hi)+t('small','Tap to open','खोलने के लिए दबाएँ')+'</b>';
  panel.append(door);setOpen(row,false);
  door.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setOpen(row,true);}});
  panel.addEventListener('click',e=>{if(e.target.closest('button'))return;setOpen(row,true);burst(e.clientX||mid(panel)[0],e.clientY||mid(panel)[1],icons,24);});
});
let queued=false;
const sync=()=>{queued=false;const y=innerHeight*.55;rows.forEach(row=>{const r=row.getBoundingClientRect(),on=r.top<y&&r.bottom>y-60;if(on!==row.classList.contains('x-open'))setOpen(row,on);});};
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(sync);}},{passive:true});

const finale=document.getElementById('v14-finale');
if(!finale)return;
const d=document.createElement('div');d.className='x-box';
d.innerHTML=t('h3','Light a diya for the couple','वर-वधू के लिए एक दीया जलाएँ')+'<button type="button" class="x-diya" aria-label="Light the diya">🪔</button><p aria-live="polite"></p>';
finale.before(d);
const b=d.querySelector('button'),msg=d.querySelector('p');
b.addEventListener('click',()=>{b.classList.add('lit');msg.dataset.en='Thank you for your blessings 🙏';msg.dataset.hi='आपके आशीर्वाद के लिए धन्यवाद 🙏';msg.textContent=hindi()?msg.dataset.hi:msg.dataset.en;burst(...mid(b),['✨','🌸'],14);});

const v=document.createElement('div');v.className='x-varmala';v.setAttribute('aria-hidden','true');
const mala='<div class="x-mala">'+Array.from({length:14},(_,i)=>`<i style="transform:rotate(${i*360/14}deg) translateY(38px)">${i%2?'🌸':'🌼'}</i>`).join('')+'</div>';
v.innerHTML=mala+mala;
finale.querySelector('h2').after(v);
const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();v.classList.add('on');setTimeout(()=>burst(...mid(v),['🌸','🌼','🌹'],30),still?0:1600);}},{threshold:.8});
io.observe(v);
})();
