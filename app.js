"use strict";
const CASE_DATA = {
  version: 2,
  id: "mister-l-067-content-20261211",
  board: { width: 1540, height: 1240 },
  title: "ДЕЛО № 67: «НЕКИЙ МИСТЕР Л»",
  eyebrow: "Частное расследование · архив пушистых дел",
  subtitle: "",
  stamp: "ПОДОЗРИТЕЛЬНО МИЛЫЙ",
  note: "",
  images: {
    scene: "images/1.jpg",
    leva: "images/2.jpg",
    snezha: "images/3.jpg",
    flower: "images/4.jpg",
    basket: "images/5.jpg",
    drawing: "images/6.jpg",
    portrait: "images/7.jpg",
    closeup: "images/10.jpg",
    snezhawitness: "images/11.jpg"
  },
  evidence: [
    {
      id: "map",
      code: "Л–03",
      kind: "photo",
      x: 55,
      y: 160,
      w: 300,
      rotation: -4,
      title: "Мистер Л и Снежа",
      date: "Улика № 1",
      summary: "Снежа слева, Некий мистер Л справа. Слишком милые, чтобы это было совпадением.",
      description: [
        "На совместном фото слева — Снежа, девушка некоего мистера Л. Справа — Некий мистер Л, он же некий мистер Л.",
        "Снежа появилась 11 декабря 2026 года. Дата появления не означает, что само фото снято в этот день."
      ],
      facts: {
        "Слева": "Снежа — девушка некоего мистера Л",
        "Справа": "Некий мистер Л — некий мистер Л",
        "Снежа появилась": "11 декабря 2026 года"
      },
      tags: ["Некий мистер Л", "мистер Л", "scene"],
      photo: {
        image: "scene",
        height: 205,
        position: "50% 40%",
        alt: "Снежа слева с голубыми глазами, Некий мистер Л справа с розовым носом"
      }
    },
    {
      id: "press",
      code: "Л–02",
      kind: "newspaper",
      x: 1115,
      y: 155,
      w: 350,
      rotation: 3,
      title: "Мистер Л снова выглядит невиновным",
      date: "17 декабря 2026 года",
      summary: "Корреспондент попытался задать вопрос. Подозреваемый ответил выразительным отсутствием ответа. Редакция выяснила: некий Мистер Л молчит, пушится и не даёт комментариев.",
      description: [
        "Корреспондент попытался задать вопрос. Подозреваемый ответил выразительным отсутствием ответа. Редакция выяснила: некий Мистер Л молчит, пушится и не даёт комментариев."
      ],
      facts: {
        "Кто она": "Девушка некоего мистера Л",
        "Появилась": "11 декабря 2026 года",
        "На общем снимке": "Слева"
      },
      tags: ["Некий мистер Л", "факты", "Снежа"],
      masthead: "Пушистые ведомости"
    },
    {
      id: "file",
      code: "Л–01",
      kind: "photo",
      x: 570,
      y: 165,
      w: 365,
      rotation: -1,
      title: "Операция \"Кукушка\"",
      date: "",
      summary: "Мистер Л был куплен 18 ноября 2026 года. Покупка одна — умиления на всю семью.",
      description: [
        "Некий мистер Л был куплен 18 ноября 2026 года. Это подтверждённая дата покупки, не день рождения.",
        "К материалам дела приложена фотография некоего мистера Л в корзине. Точная дата съёмки не сообщалась."
      ],
      facts: {
        "Дата покупки": "18 ноября 2026 года",
        "На фото": "Некий мистер Л в корзине",
        "Версия следствия": "Сам себя в корзину не положил"
      },
      tags: ["Некий мистер Л", "мистер Л", "basket"],
      photo: {
        image: "basket",
        height: 205,
        position: "50% 50%",
        alt: "Некий мистер Л с розовым бантом лежит в магазинной корзине"
      },
      documentTitle: "ДЕЛО № 67 / ОТДЕЛ ПОДОЗРИТЕЛЬНОЙ МИЛОТЫ",
      stamp: "ОЧЕНЬ ПОДОЗРИТЕЛЕН"
    },
    {
      id: "witness",
      code: "Л–04",
      kind: "photo",
      x: 65,
      y: 590,
      w: 240,
      rotation: 5,
      title: "Фоторобот мистера Л",
      date: "Рисованный портрет",
      summary: "Особые приметы: белый, пушистый, розовый бант. Опасен для серьёзного выражения лица.",
      description: [
        "Присланный рисованный портрет некоего мистера Л приобщён к доске как шуточный фоторобот.",
        "Не путать с фотографией: это отдельный рисунок, а не новый снимок."
      ],
      facts: {
        "Тип материала": "Рисунок",
        "Герой": "Некий мистер Л",
        "Особая примета": "Подозрительная милота"
      },
      tags: ["Некий мистер Л", "мистер Л", "drawing"],
      photo: {
        image: "drawing",
        height: 210,
        position: "50% 50%",
        alt: "Рисованный портрет белого пушистого некоего мистера Л с розовым бантом"
      }
    },
    {
      id: "key",
      code: "Л–05",
      kind: "sketch",
      x: 345,
      y: 560,
      w: 200,
      rotation: -7,
      title: "Слишком мил, чтобы быть невиновным",
      date: "Портрет из личного дела",
      summary: "Некий мистер Л применяет запрещённый приём: смотрит так, что следователь сам приносит плед.",
      description: [],
      facts: {},
      tags: ["Некий мистер Л", "мистер Л", "portrait"],
      photo: {
        image: "portrait",
        height: 144,
        position: "50% 50%",
        alt: "Круглый портрет: некий мистер Л"
      },
      verdict: "Допрос прекращён. Следователь сдался первым."
    },
    {
      id: "report",
      code: "Л–06",
      kind: "report",
      x: 1220,
      y: 590,
      w: 255,
      rotation: -3,
      title: "Осмотр без понятых",
      date: "",
      summary: "Следы уюта обнаружены повсюду. Пострадавших нет, кроме серьёзности расследования.",
      description: [
        "Имя фигуранта — Некий мистер Л. Шуточный псевдоним для этой доски — «некий мистер Л».",
        "Дата покупки некоего мистера Л — 18 ноября 2026 года. Некий мистер Л всегда спит с мамой.",
        "Снежа — девушка некоего мистера Л. Она появилась 11 декабря 2026 года."
      ],
      facts: {
        "Куплен": "18 ноября 2026 года",
        "Спит": "Всегда с мамой",
        "Девушка": "Снежа",
        "Снежа появилась": "11 декабря 2026 года"
      },
      tags: ["Некий мистер Л", "факты", "Снежа"],
      items: [
        "Протокол осмотра дивана",
        "Пушистость выше нормы",
        "Бантики на своих местах",
        "Снежа хранит молчание",
        "Мистер Л занят ничегонеделанием"
      ]
    },
    {
      id: "gaze",
      code: "Л–07",
      kind: "photo",
      x: 640,
      y: 690,
      w: 250,
      rotation: 3,
      title: "Этот взгляд что-то знает",
      date: "Фрагмент общего снимка",
      summary: "Он смотрит так, будто уже прочитал всё дело и нашёл опечатки.",
      description: [
        "Фрагмент общего снимка приобщён к делу как отдельная улика."
      ],
      facts: {
        "Тип материала": "Фрагмент общего снимка",
        "Герой": "Некий мистер Л"
      },
      tags: ["Некий мистер Л", "мистер Л", "closeup"],
      photo: {
        image: "closeup",
        height: 205,
        position: "50% 50%",
        alt: "Фрагмент общего снимка: некий мистер Л с розовым бантом"
      }
    },
    {
      id: "ticket",
      code: "Л–08",
      kind: "ticket",
      x: 55,
      y: 1025,
      w: 330,
      rotation: 3,
      title: "Ночное местонахождение установлено",
      date: "Постоянная привычка",
      summary: "Некий мистер Л всегда спит с мамой. Операция «Отдельная подушка» даже не начиналась.",
      description: [
        "Некий мистер Л всегда спит с мамой — это факт, переданный для доски.",
        "Шуточная пометка следователя: искать ночью у мамы. Допрос отложен до утра, подозреваемый спит."
      ],
      facts: {
        "Привычка": "Всегда спит с мамой",
        "Ночью искать": "У мамы",
        "Статус": "Под одеяльным прикрытием"
      },
      tags: ["Некий мистер Л", "факты", "Снежа"],
      route: ""
    },
    {
      id: "timeline",
      code: "Л–09",
      kind: "report",
      x: 1180,
      y: 985,
      w: 320,
      rotation: -4,
      title: "Хронология бездействия",
      date: "",
      summary: "Ни одного резкого движения. Очень слаженная работа.",
      description: [
        "Имя фигуранта — Некий мистер Л. Шуточный псевдоним для этой доски — «некий мистер Л».",
        "Дата покупки некоего мистера Л — 18 ноября 2026 года. Некий мистер Л всегда спит с мамой.",
        "Снежа — девушка некоего мистера Л. Она появилась 11 декабря 2026 года."
      ],
      facts: {
        "Куплен": "18 ноября 2026 года",
        "Спит": "Всегда с мамой",
        "Девушка": "Снежа",
        "Снежа появилась": "11 декабря 2026 года"
      },
      tags: ["Некий мистер Л", "факты", "Снежа"],
      items: [
        "18:40 — лежал Мистер Л",
        "18:41 — рядом была Снежа",
        "18:42 — раскрыли плед, не дело"
      ]
    },
    {
      id: "snezhawitness",
      code: "Л–10",
      kind: "photo",
      x: 920,
      y: 970,
      w: 240,
      rotation: -3,
      title: "Снежа. Свидетель слева",
      date: "Фрагмент общего снимка",
      summary: "«Всё видела. Ничего не скажу». Синий бант держится увереннее, чем версия следствия.",
      description: [
        "Фрагмент общего снимка приобщён к делу как отдельная улика.",
        "Снежа — свидетель слева. Синий бант держится увереннее, чем версия следствия."
      ],
      facts: {
        "Тип материала": "Фрагмент общего снимка",
        "Герой": "Снежа",
        "Особая примета": "Синий бант"
      },
      tags: ["Снежа", "свидетель", "snezhawitness"],
      photo: {
        image: "snezhaClose",
        height: 230,
        position: "50% 50%",
        alt: "Фрагмент общего снимка: Снежа с голубыми глазами и синим клетчатым бантом"
      }
    }
  ],
  links: []
};
const board=document.getElementById('board'),viewport=document.getElementById('viewport');
const modal=document.getElementById('dossier'),preview=document.getElementById('previewBody');
const mobile=matchMedia('(max-width:760px)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let scale=1,panX=0,panY=0,pan=null,active=null,anim=null,closing=false;
const cards=new Map();
function content(e){
 const photo=e.photo,src=photo&&CASE_DATA.images[photo.image];
 return `<span class="pin" aria-hidden="true"></span><div class="card-code"><span>${esc(e.code)}</span><span>${esc(e.date)}</span></div>`+
 (e.masthead?`<div class="newspaper-masthead">${esc(e.masthead)}</div>`:'')+
 (e.documentTitle?`<div class="document-title">${esc(e.documentTitle)}</div>`:'')+
 (src?`<div class="art-frame"><img class="art evidence-photo" src="${esc(src)}" alt="${esc(photo.alt)}" style="height:${photo.height}px;object-position:${esc(photo.position)}" draggable="false" decoding="async"></div>`:'')+
 `<h2>${esc(e.title)}</h2>`+(e.route?`<div class="ticket-route">${esc(e.route)}</div>`:'')+
 (e.items?`<ul class="paper-list">${e.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'')+
 `<p class="card-summary">${esc(e.summary)}</p>`+(e.verdict?`<p class="card-verdict">${esc(e.verdict)}</p>`:'')+
 (e.stamp?`<span class="paper-stamp">${esc(e.stamp)}</span>`:'')+
 `<div class="card-footer">Рассмотреть карточку / ${esc(e.code)}</div>`;
}
function render(){
 for(const [id,value] of [['caseTitle',CASE_DATA.title],['caseEyebrow',CASE_DATA.eyebrow],['caseSubtitle',CASE_DATA.subtitle],['caseStamp',CASE_DATA.stamp],['boardNote',CASE_DATA.note]])document.getElementById(id).textContent=value;
 board.style.width=CASE_DATA.board.width+'px';board.style.height=CASE_DATA.board.height+'px';
 for(const e of CASE_DATA.evidence){
  const card=document.createElement('article');card.className='card kind-'+e.kind;card.dataset.id=e.id;card.tabIndex=0;
  card.setAttribute('role','button');card.setAttribute('aria-haspopup','dialog');card.setAttribute('aria-label',`${e.code}: ${e.title}. Рассмотреть карточку`);
  card.style.left=e.x+'px';card.style.top=e.y+'px';card.style.width=e.w+'px';card.style.setProperty('--rotation',e.rotation+'deg');
  card.innerHTML=content(e);card.addEventListener('click',()=>openCard(card));
  card.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openCard(card)}});
  card.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.closest('.art-frame').hidden=true},{once:true}));
  cards.set(e.id,card);board.append(card);
 }
}
function animateCard(from,to){
 if(reduce.matches||!modal.animate)return null;
 const dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2;
 return modal.animate([{transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width},${from.height/to.height})`},{transform:'translate(0,0) scale(1)'}],{duration:380,easing:'cubic-bezier(.22,.8,.25,1)',fill:'both'});
}
function openCard(card){
 if(modal.open||closing)return;active=card;
 const rect=card.getBoundingClientRect(),copy=card.cloneNode(true);
 copy.removeAttribute('tabindex');copy.removeAttribute('role');copy.removeAttribute('aria-haspopup');copy.removeAttribute('aria-label');
 copy.querySelector('h2').id='previewTitle';copy.querySelector('.card-footer').textContent='Вернуться к доске — Esc или ×';
 preview.replaceChildren(copy);preview.scrollTop=0;modal.showModal();card.style.visibility='hidden';
 anim=animateCard(rect,modal.getBoundingClientRect());
}
async function closeCard(){
 if(!modal.open||closing)return;closing=true;if(anim){anim.cancel();anim=null}
 try{
  if(active&&!reduce.matches&&modal.animate){
   const reverse=animateCard(active.getBoundingClientRect(),modal.getBoundingClientRect());
   if(reverse){reverse.pause();reverse.currentTime=380;reverse.playbackRate=-1;reverse.play();anim=reverse;await reverse.finished;reverse.cancel()}
  }
 }catch(_){}finally{
  if(anim){anim.cancel();anim=null}modal.close();if(active){active.style.visibility='';active.focus({preventScroll:true})}active=null;closing=false;
 }
}
document.getElementById('closePreview').addEventListener('click',closeCard);
modal.addEventListener('cancel',e=>{e.preventDefault();closeCard()});
modal.addEventListener('click',e=>{if(e.target===modal)closeCard()});
modal.addEventListener('close',()=>{if(active)active.style.visibility=''});
function transform(){board.style.transform=`translate(${panX}px,${panY}px) scale(${scale})`}
function fit(){
 if(mobile.matches){board.style.transform='';return}
 const w=viewport.clientWidth,h=viewport.clientHeight;
 scale=clamp(Math.min((w-32)/CASE_DATA.board.width,(h-32)/CASE_DATA.board.height),.12,1.25);
 panX=(w-CASE_DATA.board.width*scale)/2;panY=(h-CASE_DATA.board.height*scale)/2;transform();
}
viewport.addEventListener('wheel',e=>{
 if(mobile.matches||modal.open)return;e.preventDefault();const r=viewport.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,old=scale;
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?viewport.clientHeight:1);
 scale=clamp(old*Math.exp(-clamp(delta,-200,200)*.0018),.12,2.3);panX=x-(x-panX)*scale/old;panY=y-(y-panY)*scale/old;transform();
},{passive:false});
viewport.addEventListener('pointerdown',e=>{
 if(mobile.matches||e.button!==0||e.target.closest('.card,button')||modal.open)return;
 pan={id:e.pointerId,x:e.clientX,y:e.clientY,px:panX,py:panY};viewport.setPointerCapture(e.pointerId);viewport.classList.add('panning');e.preventDefault();
});
viewport.addEventListener('pointermove',e=>{if(!pan||pan.id!==e.pointerId)return;panX=pan.px+e.clientX-pan.x;panY=pan.py+e.clientY-pan.y;transform()});
function endPan(e){if(!pan||pan.id!==e.pointerId)return;pan=null;viewport.classList.remove('panning');if(viewport.hasPointerCapture(e.pointerId))viewport.releasePointerCapture(e.pointerId)}
for(const type of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(type,endPan);
viewport.addEventListener('dblclick',e=>{if(!e.target.closest('.card,button'))fit()});
let resizeFrame=0;
new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(fit)}).observe(viewport);
mobile.addEventListener('change',fit);
render();requestAnimationFrame(fit);

    (() => {
      const area = document.querySelector('.viewport');
      const rig = document.getElementById('hangingLamp');
      const handle = document.getElementById('lampHandle');
      const canvas = document.getElementById('lampLightMap');
      const ctx = canvas.getContext('2d', {alpha: false});
      if (!ctx) { canvas.style.display='none'; return; }
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let w=1,h=1,length=130,dpr=1,angle=reduce?0:.15,velocity=0,on=true,drag=null,last=0,dirty=true;
      let frame=0,ignoreClickUntil=0;
      const clampLamp=(v,a,b)=>Math.max(a,Math.min(b,v));
      function resizeLamp(){
        w=area.clientWidth; h=area.clientHeight;
        dpr=Math.min(devicePixelRatio||1,2);
        canvas.width=Math.max(1,Math.round(w*dpr)); canvas.height=Math.max(1,Math.round(h*dpr));
        length=clampLamp(h*.16,72,142);
        rig.style.setProperty('--cord-length',length+'px'); dirty=true; wake();
      }
      function paint(){
        const x=w/2+Math.sin(angle)*length;
        const y=Math.cos(angle)*length+25;
        rig.style.transform=`rotate(${-angle}rad)`;
        ctx.setTransform(dpr,0,0,dpr,0,0);
        ctx.fillStyle=on?'#010202':'#010101'; ctx.fillRect(0,0,w,h);
        if(on){
          ctx.save(); ctx.translate(x,y); ctx.rotate(-angle);
          const rx=Math.max(w*.83,420), ry=Math.max(h*.86,390);
          ctx.translate(0,h*.31); ctx.scale(rx,ry);
          const light=ctx.createRadialGradient(0,0,0,0,0,1);
          light.addColorStop(0,'#ffefd2');
          light.addColorStop(.24,'#e9d8b8');
          light.addColorStop(.48,'#b39a73');
          light.addColorStop(.74,'#504332');
          light.addColorStop(1,'#010202');
          ctx.fillStyle=light; ctx.fillRect(-1,-1,2,2); ctx.restore();
        }
      }
      function wake(){ if(!frame) frame=requestAnimationFrame(tick); }
      function tick(t){
        frame=0;
        const dt=last?Math.min((t-last)/1000,.032):.016; last=t;
        let moving=false;
        if(!drag){
          if(reduce){ angle=0; velocity=0; }
          else if(Math.abs(angle)>.0005||Math.abs(velocity)>.0005){
            for(let i=0;i<3;i++){velocity+=(-6.8*Math.sin(angle)-.68*velocity)*(dt/3);angle+=velocity*(dt/3);}
            if(Math.abs(angle)>.88){angle=clampLamp(angle,-.88,.88);velocity*=-.25;}
            moving=true; dirty=true;
          } else if(angle!==0||velocity!==0){angle=0;velocity=0;dirty=true;}
        }
        if(dirty){paint();dirty=false;}
        if(moving)wake();else last=0;
      }
      function toggleLamp(){
        on=!on;rig.classList.toggle('is-off',!on);
        handle.setAttribute('aria-pressed',String(on));
        handle.setAttribute('aria-label',`Лампа ${on?'включена':'выключена'}. Потяните, чтобы раскачать. Нажмите, чтобы ${on?'выключить':'включить'}.`);
        dirty=true;wake();
      }
      handle.addEventListener('pointerdown',e=>{
        if(e.button!==0)return;
        e.stopPropagation();e.preventDefault();
        const rect=area.getBoundingClientRect();
        const pointerAngle=Math.atan2(e.clientX-rect.left-w/2,Math.max(20,e.clientY-rect.top));
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastAngle:angle,time:performance.now(),offset:angle-pointerAngle,moved:false};
        velocity=0;handle.setPointerCapture(e.pointerId);
      });
      handle.addEventListener('pointermove',e=>{
        if(!drag||drag.id!==e.pointerId)return;
        e.stopPropagation();
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;
        const rect=area.getBoundingClientRect(),now=performance.now();
        const next=clampLamp(Math.atan2(e.clientX-rect.left-w/2,Math.max(20,e.clientY-rect.top))+drag.offset,-.85,.85);
        if(drag.moved){
          velocity=clampLamp((next-drag.lastAngle)/Math.max((now-drag.time)/1000,.012),-3.2,3.2);
          angle=next;drag.lastAngle=next;drag.time=now;dirty=true;wake();
        }
      });
      function release(e,cancelled=false){
        if(!drag||drag.id!==e.pointerId)return;
        e.stopPropagation();const moved=drag.moved;
        if(performance.now()-drag.time>100)velocity=0;
        drag=null;ignoreClickUntil=performance.now()+350;
        if(handle.hasPointerCapture(e.pointerId))handle.releasePointerCapture(e.pointerId);
        if(!cancelled&&!moved)toggleLamp();
        dirty=true;wake();
      }
      handle.addEventListener('pointerup',e=>release(e));
      handle.addEventListener('pointercancel',e=>release(e,true));
      handle.addEventListener('lostpointercapture',e=>{if(drag&&drag.id===e.pointerId){drag=null;dirty=true;wake();}});
      handle.addEventListener('click',e=>{e.stopPropagation();if(e.detail===0&&performance.now()>ignoreClickUntil)toggleLamp();});
      handle.addEventListener('keydown',e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault();velocity+=(e.key==='ArrowRight'?1:-1)*.65;
          if(reduce)angle=0;dirty=true;wake();
        }else if(e.key==='Home'){e.preventDefault();angle=0;velocity=0;dirty=true;wake();}
      });
      area.addEventListener('scroll',()=>{dirty=true;wake();},{passive:true});
      new ResizeObserver(resizeLamp).observe(area);
      document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden){dirty=true;wake();}});
      resizeLamp();
    })();

  

(() => {
 document.addEventListener('selectstart',e=>e.preventDefault());
 document.addEventListener('dragstart',e=>e.preventDefault());
 const board=document.getElementById('board'); if(!board)return;
 const NS='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(NS,'svg');
 svg.classList.add('case-threads');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
 board.prepend(svg);
 // Всего 11 нитей: Л01-Л06, Л10 только с Л03 и Л09
 const graph=[
  ['map','file'],
  ['file','press'],
  ['map','witness'],
  ['witness','key'],
  ['key','gaze'],
  ['gaze','report'],
  ['gaze','timeline'],
  ['ticket','report'],
  ['file','report'],
  ['snezhaWitness','map'],
  ['snezhaWitness','timeline']
];
 let queued=false;
 function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
 function draw(){
  queued=false;
  const cards=[...board.querySelectorAll('.card[data-id]')];
  if(!cards.length)return;
  const rect=board.getBoundingClientRect();const sx=rect.width/board.offsetWidth,sy=rect.height/board.offsetHeight;
  if(!sx||!sy)return;
  svg.setAttribute('viewBox',`0 0 ${board.clientWidth} ${board.clientHeight}`);
  svg.setAttribute('preserveAspectRatio','none');
  const points=new Map();
  for(const card of cards){
   let pin=card.querySelector('.case-thread-anchor');
   if(!pin){pin=document.createElement('span');pin.className='case-thread-anchor';pin.setAttribute('aria-hidden','true');card.append(pin)}
   const p=pin.getBoundingClientRect();
   points.set(card.dataset.id,{x:(p.left-rect.left)/sx-board.clientLeft,y:(p.top-rect.top)/sy-board.clientTop});
  }
  const edges=[],seen=new Set(),connected=new Set();
  function add(a,b){if(a===b||!points.has(a)||!points.has(b))return;const key=[a,b].sort().join('|');if(seen.has(key))return;seen.add(key);edges.push([a,b]);connected.add(a);connected.add(b)}
  graph.forEach(([a,b])=>add(a,b));
  for(const [id,p] of points){
   if(connected.has(id))continue;
   let nearest=null,d=Infinity;
   for(const [other,q] of points){if(other===id)continue;const dist=Math.hypot(p.x-q.x,p.y-q.y);if(dist<d){d=dist;nearest=other}}
   if(nearest)add(id,nearest);
  }
  svg.replaceChildren();
  for(const [a,b] of edges){
   const p=points.get(a),q=points.get(b),dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy)||1,sag=Math.min(42,len*.05),nx=-dy/len,ny=dx/len,mx=(p.x+q.x)/2,my=(p.y+q.y)/2,cx=mx+nx*sag,cy=my+ny*sag;
   const path=document.createElementNS(NS,'path');path.classList.add('case-string');path.dataset.a=a;path.dataset.b=b;
   path.setAttribute('d',`M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`);svg.append(path);
  }
 }
 function highlight(id){svg.querySelectorAll('path').forEach(p=>p.classList.toggle('is-linked',!!id&&(p.dataset.a===id||p.dataset.b===id)))}
 board.addEventListener('pointerover',e=>{const c=e.target.closest('.card');highlight(c?.dataset.id)});
 board.addEventListener('pointerleave',()=>highlight(null));
 board.addEventListener('focusin',e=>highlight(e.target.closest('.card')?.dataset.id));
 board.addEventListener('focusout',()=>highlight(null));
 const observer=new ResizeObserver(schedule);observer.observe(board);
 board.querySelectorAll('.card').forEach(c=>observer.observe(c));
 board.querySelectorAll('img').forEach(img=>{if(!img.complete)img.addEventListener('load',schedule,{once:true})});
 window.addEventListener('resize',schedule,{passive:true});
 if(document.fonts)document.fonts.ready.then(schedule);
 schedule();
})();
