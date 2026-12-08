
'use strict';
const $=s=>document.querySelector(s), main=$('main'), drawer=$('#drawer'), enc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const taskNames={tools:'Нанесение составов',prep:'Очистка и уход',bond:'Приклеивание материалов',windows:'Окна и двери',joints:'Швы и стыки',wet:'Ванные и санузлы',facade:'Фасадные панели',glass:'Стеклопакеты и остекление',heat:'Печи и камины',fire:'Противопожарные швы'};
const variants=goods.flatMap(g=>g.variants.map(v=>({...g,...v,parent:g.id})))
const byId=id=>goods.find(g=>g.id==id)||variants.find(g=>g.id==id),full=g=>`${g.brand} ${g.model} · ${g.name}`, icons={
 tiles:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 basket:'M2 3h3l3 13h11l3-10H6 M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 call:'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2C10 20 4 14 3 6q0-3 2-3Z',
 store:'M3 10l2-7h14l2 7M4 12v9h16v-9M9 21v-6h6v6M3 10q3 4 6 0 3 4 6 0 3 4 6 0',partner:'M2 20v-2a6 6 0 0 1 12 0v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 8v8m-4-4h8',arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',search:'M16 16l5 5M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0',plus:'M12 4v16M4 12h16',close:'M5 5l14 14M19 5 5 19',menu:'M3 6h18M3 12h18M3 18h18',list:'M6 5h12a2 2 0 0 1 2 2v14H4V7a2 2 0 0 1 2-2ZM9 3h6v4H9zM8 12h8M8 16h5',check:'M3 13l6 6L21 5',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',filter:'M3 7h7m4 0h7M3 17h12m4 0h2M10 4v6m5 4v6',upload:'M12 16V3M6 9l6-6 6 6M4 15v6h16v-6'};
const ic=k=>`<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
let seq=0;
function photo(k,label){return `<img class="original" src="assets/${k}.${k==='all'?'png':typeof k==='number'?'jpg':'svg'}" alt="${label}">`}
function pack(g){return `<img class="original" src="assets/${g.image}" alt="${enc(g.title)}" decoding="async">`}

const branches={
 vvo:{address:'ул. Светланская, 51',people:[['Андрей Башинский','Ведущий менеджер по продажам','914 340-10-98','m1'],['Александр Межерицкий','Региональный менеджер по продажам','966 292-64-85','m2'],['Лев Львов','Региональный менеджер по продажам','904 622-48-91','m10'],['Дмитрий Васильев','Руководитель отдела дистрибуции','904 625-26-61','m8']]},
 msk:{address:'ул. Южнопортовая, 5с8, офис 206А',people:[['Михаил Дибров','Руководитель отдела продаж','908 976-05-74','m5'],['Андрей Полищук','Региональный менеджер по продажам','908 975-95-18','m4'],['Олег Фомин','Региональный менеджер по продажам','902 075-30-13','m7']]},
 ekb:{people:[['Владимир Помякушин','Региональный менеджер по продажам','904 622-32-94','m11']]},
 krd:{people:[['Роман Хоружий','Региональный менеджер по продажам','902 065-92-53','m6']]}
};
let branch='vvo'
function branchContent(city){
 const b=branches[city]
 return `<div class="branchHead"><h3>${regions[city]}</h3>${b.address?`<span>${ic('pin')}${b.address}</span>`:''}</div>${b.people.map(([name,job,num,mail])=>`<div class="person"><div><b>${name}</b><small>${job}</small></div><a href="tel:+7${num.replace(/\D/g,'')}">+7 ${num}</a><a href="mailto:${mail}@silmac.ru">${mail}@silmac.ru</a></div>`).join('')}`
}
function offices(){return `<section class="directory ${screen==='home'?'wrap':''}"><div class="directoryTitle"><h2>Представительства</h2></div><div class="directoryGrid"><div class="directoryAside"><div class="towns">${Object.keys(branches).map(k=>`<button data-act="town" data-id="${k}" aria-pressed="${k===branch}">${regions[k]}${ic('arrow')}</button>`).join('')}</div><div class="directoryActions"><a href="#shops">${ic('store')} Где купить</a><a href="#dealer">${ic('partner')} Стать дилером</a></div></div><div id="team">${Object.keys(branches).map(k=>`<div class="teamPanel" data-city="${k}" aria-hidden="${k!==branch}" ${k!==branch?'inert':''}>${branchContent(k)}</div>`).join('')}</div></div></section>`}
const projects = {
 st:{title:'Монтаж фасадных панелей',brand:'SILMAC ST',photos:[5,4,0,1,3,2]},
 vova:{title:'Декор для интерьера',brand:'VOVA',photos:[4,1,0,2,3,5]}
}
function projectPhoto(key,index){
 return 'assets/projects/'+key+projects[key].photos[index]+'.jpg'
}
function siteProjects(single=false){
 const keys=single?['st']:['st','vova']
 return `<section class="projects section ${single?'oneProject':'wrap'}"><h2>${single?'SILMAC ST на объекте':'На объектах'}</h2>
 <div class="projectGrid">${keys.map(key=>`<div class="projectStory">
 <button class="projectLink" data-project="${key}"><img loading="lazy" src="${projectPhoto(key,0)}" alt=""><span>${projects[key].title}<small>Открыть ↗</small></span></button>
 <button class="clip" data-clip="${key}" aria-label="${key==='st'?'Смотреть видео: Герметизация шва':'Смотреть видео: Пены на стенде'}"><video muted loop playsinline preload="metadata" poster="${projectPhoto(key,0)}" src="assets/projects/${key}.mp4"></video><span>▶ &nbsp;${key==='st'?'Герметизация шва':'Пены на стенде'}</span></button>
 <div class="projectThumbs">
   ${projects[key].photos.slice(1).map((_,i)=>`
    <button data-project="${key}" data-frame="${i+1}" aria-label="${projects[key].brand}, фото ${i+2} из 6">
     <img loading="lazy" src="${projectPhoto(key,i+1)}" alt="">
    </button>`).join('')}
 </div>
 </div>`).join('')}</div></section>`
}
const closeBackdrop=d=>d.addEventListener('click',e=>{if(e.target===d)d.close()})
closeBackdrop(drawer)
const clipDialog=document.createElement('dialog')
clipDialog.className='projectView'
document.body.append(clipDialog)
clipDialog.onclose=()=>clipDialog.replaceChildren()
closeBackdrop(clipDialog)
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-clip]')
 if(!trigger)return
 clipDialog.innerHTML=`<video controls autoplay muted playsinline src="assets/projects/${trigger.dataset.clip}.mp4"></video><div><button aria-label="Закрыть">${ic('close')}</button></div>`
 clipDialog.querySelector('button').onclick=()=>clipDialog.close()
 clipDialog.showModal()
})
const previewObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting&&!matchMedia('(prefers-reduced-motion: reduce)').matches)entry.target.play().catch(()=>{})
  else entry.target.pause()
 }
})
function watchClips(){
 previewObserver.disconnect()
 document.querySelectorAll('.clip video').forEach(video=>previewObserver.observe(video))

}
const lightbox=document.createElement('dialog')
lightbox.className='projectView'
document.body.append(lightbox)
lightbox.onclose=()=>lightbox.replaceChildren()
closeBackdrop(lightbox)
let projectKey, frameIndex
function showFrame(index){
 const project=projects[projectKey]
 frameIndex=(index+project.photos.length)%project.photos.length
 lightbox.querySelector('img').src=projectPhoto(projectKey,frameIndex)
 lightbox.querySelector('span').textContent=project.brand+' · '+(frameIndex+1)+' / '+project.photos.length
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-project]')
 if(!button)return
 projectKey=button.dataset.project
 lightbox.innerHTML=`<img alt="${projects[projectKey].title}"><div><button aria-label="Назад">${ic('back')}</button><span aria-live="polite"></span><button aria-label="Вперёд">${ic('arrow')}</button><button aria-label="Закрыть">${ic('close')}</button></div>`
 const [previous,next,close]=lightbox.querySelectorAll('button')
 previous.onclick=()=>showFrame(frameIndex-1)
 next.onclick=()=>showFrame(frameIndex+1)
 close.onclick=()=>lightbox.close()
 showFrame(Number(button.dataset.frame||0))
 lightbox.showModal()
})
lightbox.onkeydown=event=>{
 if(event.key==='ArrowRight')showFrame(frameIndex+1)
 if(event.key==='ArrowLeft')showFrame(frameIndex-1)
}
function company(full=false){return `<section class="company ${full?'':'wrap'}"><div>${full?'<h1>Silmac Company</h1>':'<h2>О компании</h2>'}<p>С 2016 года поставляем строительную химию для профессионального монтажа и промышленного производства.</p><p>Под марками SILMAC и VOVA выпускаем монтажные пены, герметики, клеи и инструменты. Работаем с дистрибьюторами, торговыми сетями и строительными компаниями.</p>${full?link('dealer','Стать дилером','btn white'):link('about','О Silmac Company','btn white')}</div><img src="assets/fabric_png.png" alt="Производственная линия Silmac"></section>`}
function about(){return crumb('О компании')+company(true)+`<section class="story"><h2>От стройки до производства</h2><div><p>Группа компаний «ДСМ» вывела марку SILMAC на рынок в 2016 году. Опыт строительства промышленных объектов на Дальнем Востоке помог определить, какие материалы нужны монтажным бригадам.</p><p>Сегодня мы помогаем подобрать составы под конкретные основания, проверяем спецификации и согласуем оптовые поставки на объекты.</p>${link('spec','Передать спецификацию','textlink')}</div></section>`+offices()}
function news(){return `<section class="section ${screen==='home'?'wrap':''}"><div class="sectitle"><h2>Блог</h2>${screen==='home'?link('blog','Все статьи','textlink'):''}</div><div class="posts">${posts.map(([t,img],i)=>`<a href="#blog/${i}"><img src="assets/${img}" alt=""><div class="postBody"><h3>${t}</h3><span>Читать статью ${ic('arrow')}</span></div></a>`).join('')}</div></section>`}
function blog(id){if(!posts[id])return crumb('Блог')+news();let [title,img,body]=posts[id];return `<article class="reading"><a href="#blog" class="back">← Все статьи</a><h1>${title}</h1><img src="assets/${img}" alt="">${body}${link('catalog','В каталог')}</article>`}
function documents(g){return Object.keys(g.docs).length?`<div class="papers"><h3>Документы</h3>${Object.entries(g.docs).map(([label,url])=>`<a target="_blank" rel="noopener" href="${enc(url)}">${ic('list')}${enc(label)} <span>↗</span></a>`).join('')}</div>`:''}
function featuredGoods(){
 const silmac=goods.filter(g=>g.brand==='SILMAC'), vova=goods.filter(g=>g.brand==='VOVA');
 return [...silmac.slice(0,vova.length*2).flatMap((g,i)=>i%2===0?[g,vova[i/2]]:[g]),...silmac.slice(vova.length*2),...goods.filter(g=>g.brand.includes('/'))];
}
function relatedGoods(product){
 const current = product.parent || product.id
 const others = goods.filter(item => item.id !== current)
 const matches = others.filter(item => item.tasks.some(task => product.tasks.includes(task)))
 const sameType = others.filter(item => !matches.includes(item) && item.types.some(type => product.types.includes(type)))
 return [...new Set([...matches,...sameType,...others])].slice(0, Math.max(8,matches.length))
}
function startRotation(items){
 const rail = $('.rail')
 const viewport = rail.parentElement

 let first = 0, offset = 0, step = 0, last = 0
 let speed = 0, target = 0, initial = 0, elapsed = 0
 let manual = null
 const reduced = matchMedia('(prefers-reduced-motion: reduce)')
 function measure(){
   const distance = rail.children[1].getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left
   if(step) offset *= distance / step
   step = distance
 }
 measure()
 const observer = new ResizeObserver(measure)
 observer.observe(rail)
 rotation = () => { observer.disconnect(); cancelAnimationFrame(frame) }
 function move(delta){
   offset += delta
   while(offset >= step && step > 0){
     offset -= step
     rail.firstElementChild.remove()
     first = (first + 1) % items.length
     rail.insertAdjacentHTML('beforeend',card(items[(first + 4) % items.length]))
   }
   while(offset < 0 && step > 0){
     offset += step
     first = (first + items.length - 1) % items.length
     rail.lastElementChild.remove()
     rail.insertAdjacentHTML('afterbegin',card(items[first]))
   }
   rail.style.transform = 'translate3d(' + (-offset) + 'px,0,0)'
 }
 function advance(direction){
   if(reduced.matches){move(direction * step);return}
   manual = {remaining:direction * step + (manual?.remaining || 0), time:0}
 }
 $('.slideBack').onclick = () => advance(-1)
 $('.slideNext').onclick = () => advance(1)
 function tick(now){
   const dt = Math.min(50,now - (last || now))
   last = now
   const hold = reduced.matches || viewport.matches(':hover,:focus-within') || manual
   const next = hold ? 0 : 1.3 * Math.min(48,step * .17)
   if(next !== target){
     initial = speed
     target = next
     elapsed = 0
   }
   elapsed += dt
   const t = Math.min(1,elapsed / (target ? 520 : 360))
   speed = initial + (target - initial) * t * t * (3 - 2 * t)
   if(manual){
     const fraction = Math.min(1,dt / (520 - manual.time))
     const delta = manual.remaining * (1 - (1 - fraction) ** 3)
     move(delta)
     manual.remaining -= delta
     manual.time += dt
     if(fraction === 1) manual = null
   }else if(speed) move(speed * dt / 1000)
   frame = requestAnimationFrame(tick)
 }
 let frame = requestAnimationFrame(tick)
}


const logo=()=>`<a class="logo" href="#home" aria-label="Silmac, главная">${photo('header','SILMAC COMPANY')}</a>`;
const getStore=()=>{try{return JSON.parse(localStorage.getItem('silmac-list-v2')||'[]').filter(r=>byId(r.id))}catch{return []}};
let cart=getStore(),filters={q:'',task:'',cat:'',brand:'',season:''},draft={},file=null,city='vvo',scrollCat=0,prev='',intent='quote',fromPage='',focusBefore=null;
cart=cart.map(r=>{let g=byId(r.id);if(g&&!g.parent&&g.colors.length){let v=g.variants.find(x=>x.color===r.color);if(v)r.id=v.id}return r})
const save=()=>{try{localStorage.setItem('silmac-list-v2',JSON.stringify(cart))}catch{}};
const nav=`<a href="#catalog">Каталог</a><a href="#shops">Где купить</a><a href="#dealer">Дилерам</a><a href="#about">О компании</a><a href="#blog">Блог</a><a href="#contacts">Контакты</a>`;
function shell(){
 $('header').innerHTML=`
 <div class="wrap head mast">
   ${logo()}
   <a class="catalogKey" href="#catalog" aria-label="Каталог" title="Каталог">${ic('tiles')}<span>Каталог</span></a>
   <nav aria-label="Основное меню">${nav.slice(nav.indexOf('<a href="#shops"'))}</nav>
   <a class="phone" href="tel:88002508301" aria-label="Позвонить в отдел продаж 8 800 250-83-01">
     ${ic('call')}<span>8 800 250-83-01</span>
   </a>
   <a class="cart" href="#quote">${ic('basket')}<span>Корзина</span><b>${cart.length}</b></a>
   <button class="menu icon" data-act="menu" aria-label="Открыть меню">${ic('menu')}</button>
 </div>`;
 $('footer').innerHTML=`<div class="wrap foot">${logo()}<nav>${nav}</nav><a href="mailto:info@silmac.ru">info@silmac.ru</a><a href="tel:88002508301">8 800 250-83-01</a></div><div class="wrap legal">
  <div class="legalData">
   <strong>ООО «СИЛМАК»</strong>
   <span>ИНН 2536336581</span><span>КПП 253601001</span>
  </div>
  <address>Юридический адрес: 690091, Приморский край, г. Владивосток, ул. Светланская, д. 51, офис 2</address>
  <div class="legalLinks">
   <a href="https://silmac.ru/privacy" target="_blank" rel="noopener">Политика конфиденциальности</a>
   <a href="https://pichugin.pro/" target="_blank" rel="noopener">Сделано в <strong>Пичугин.Студио</strong></a>
  </div>
 </div>`
}
function link(to,label,style='btn'){return `<a href="#${to}" class="${style}">${label}${ic('arrow')}</a>`}
function crumb(label){return `<div class="crumb"><a href="#home">Главная</a><span>/</span>${label}</div>`}
const has=id=>cart.some(r=>r.id==id);
function addButton(g){return `<button class="btn add ${has(g.id)?'added':''}" data-act="add" data-id="${g.id}">${ic(has(g.id)?'check':'plus')}${has(g.id)?'В корзине':'В корзину'}</button>`}
function quickButton(g){
 const selected = [g,...g.variants].some(item=>has(item.id))
 const label = selected ? 'Изменить количество' : 'Добавить в корзину'
 return `<button type="button" class="quickBuy" data-quick="${g.id}" title="${label}" aria-label="${label} — ${enc(full(g))}" aria-haspopup="dialog" aria-expanded="false" data-selected="${selected}">${ic('basket')}</button>`
}
const picker=document.createElement('form')
picker.className='quickPicker'
picker.setAttribute('popover','auto')
picker.setAttribute('role','dialog')
picker.setAttribute('aria-labelledby','quickTitle')
document.body.append(picker)

function openPicker(trigger){
 const product=byId(trigger.dataset.quick)
 const choices=product.variants
 const units=product.box>1?{'шт.':'шт.','кор.':'кор.'}:[116,117].includes(product.id)?{'компл.':'компл.'}:{'шт.':'шт.'}
 const current=choices.find(v=>has(v.id))||choices[0]||product
 picker.innerHTML=`
   <div class="quickHeading"><b id="quickTitle">${product.brand} ${product.model}</b><button type="button" aria-label="Закрыть">${ic('close')}</button></div>
   <p>${product.name} ${product.pack}</p>
   ${choices.length?`<label>Цвет<select name="shade">${choices.map(v=>`<option value="${v.id}" ${current.id===v.id?'selected':''}>${v.color}</option>`).join('')}</select></label>`:''}
   <label for="quickQty">Количество</label>
   <div class="quickControls">
    <button type="button" aria-label="Уменьшить">−</button>
    <input id="quickQty" name="amount" type="number" min="1" max="1000000" required inputmode="numeric">
    <button type="button" aria-label="Увеличить">+</button>
    <select name="unit" aria-label="Единица измерения">${opts(units,'')}</select>
   </div>
   <small aria-live="polite"></small>
   <button class="btn" type="submit"></button>
   <button class="quickRemove" type="button" hidden>Убрать из корзины</button>`
 const {amount,unit,shade}=picker.elements
 const selectedId=()=>shade?Number(shade.value):product.id
 const [close,minus,plus,confirm,removeBtn]=picker.querySelectorAll('button')
 function totals(){
   minus.disabled=Number(amount.value)<=1
   plus.disabled=Number(amount.value)>=1000000
   picker.querySelector('small').textContent=unit.value==='кор.'?lineTotal({id:selectedId(),qty:amount.value,unit:unit.value}):product.box>1?`В коробке ${product.box} шт.`:''
 }
 function loadChoice(){
   const row=cart.find(r=>r.id===selectedId())
   amount.value=row?.qty||1
   unit.value=row?.unit||Object.keys(units)[0]
   confirm.textContent=row?'Сохранить количество':'В корзину'
   removeBtn.hidden=!row
   totals()
 }
 loadChoice()
 if(shade)shade.onchange=loadChoice
 picker.oninput=totals
 minus.onclick=()=>{amount.stepDown();totals()}
 plus.onclick=()=>{amount.stepUp();totals()}
 close.onclick=()=>picker.hidePopover()
 removeBtn.onclick=()=>{
   const id=selectedId()
   cart=cart.filter(r=>r.id!==id)
   updateList()
   trigger.outerHTML=quickButton(product)
   picker.hidePopover()
   document.querySelector(`[data-quick="${product.id}"]`)?.focus({preventScroll:true})
   toast('Убрано из корзины')
 }
 picker.onsubmit=event=>{
   event.preventDefault()
   event.stopPropagation()
   const id=selectedId()
   const row=cart.find(r=>r.id===id)
   const entry={id,qty:Number(amount.value),unit:unit.value}
   if(row)Object.assign(row,entry)
   else cart.push(entry)
   updateList()
   trigger.outerHTML=quickButton(product)
   picker.hidePopover()
   document.querySelector(`[data-quick="${product.id}"]`).focus({preventScroll:true})
   toast(`${row?'Количество обновлено':'Добавлено в корзину'} <a href="#quote">Открыть ${ic('arrow')}</a>`)
 }
 picker.showPopover()
 trigger.setAttribute('aria-expanded','true')
 picker.ontoggle=()=>trigger.setAttribute('aria-expanded',String(picker.matches(':popover-open')))
 const box=trigger.getBoundingClientRect()
 const pad=12
 const left=Math.max(pad,Math.min(box.right-picker.offsetWidth,innerWidth-picker.offsetWidth-pad))
 const top=box.top>picker.offsetHeight+pad?box.top-picker.offsetHeight-8:Math.min(box.bottom+8,innerHeight-picker.offsetHeight-pad)
 picker.style.left=left+'px'
 picker.style.top=Math.max(pad,top)+'px'
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-quick]')
 if(trigger)openPicker(trigger)
})

const colorPalette={Белый:'#fff',Серый:'#a6aeb8',Черный:'#1b1e23',Коричневый:'#78432c','Антрацит RAL 7016':'#383e42',Прозрачный:'repeating-linear-gradient(45deg,#c9d2de 0 2px,#fff 2px 4px)'};
function swatches(g){if(!g.colors?.length)return '';return `<span class="swatches" title="Цвета: ${g.colors.join(', ')}" aria-label="Доступные цвета: ${g.colors.join(', ')}">${g.colors.map(c=>`<i style="background:${colorPalette[c]||'#393e42'}"></i>`).join('')}</span>`}
function card(g,quick=false){
 const compact = ['Пистолеты','Аксессуары'].includes(g.cat) || [116,117,112,113].includes(g.id)
 const badge = g.mark ? `<span class="tag" data-mark="${g.mark}">${g.mark}</span>` : ''
 return `<article class="product">
  <a href="#product/${g.id}">
   <div class="shot item${g.id} ${compact?'compact':''}">
    ${g.brand.includes('/')?'':`<img class="stamp" src="assets/${g.brand}.svg" alt="${g.brand}">`}
    ${badge}${pack(g)}${swatches(g)}<span class="packsize">${g.pack}</span>
   </div>
   <h3>${g.brand} ${g.model}</h3><p>${g.name}</p>
  </a>
  <div class="cardbot"><a class="btn" href="#product/${g.id}">Подробнее ${ic('arrow')}</a>${quick===true?quickButton(g):''}</div>
 </article>`
}
function home(){
 return `<section class="studioHero"><div class="wrap">
 <h1>Строительная химия<br>для профессионалов</h1>
 <p>Монтажные пены, герметики и клеи SILMAC и VOVA оптом по России.</p>
 ${link('catalog','Открыть каталог')}
 </div></section>
<section class="wrap section"><h2>Бренды</h2><div class="brands">${['SILMAC','VOVA'].map(b=>`<a href="#catalog/${b}"><div class="brandFace">${photo(b,b)}</div><div class="brandBody"><p>${b==='SILMAC'?'Монтажные пены, клеи и герметики для строительства и производства':'Монтажные пены и силиконовые герметики для ремонта и монтажа'}</p><span>Каталог ${b} ${ic('arrow')}</span></div></a>`).join('')}</div></section>
 <section class="wrap section"><div class="sectitle"><h2>Продукция</h2><div class="slideTools"><button class="slideBack" aria-label="Предыдущий товар">${ic('back')}</button><button class="slideNext" aria-label="Следующий товар">${ic('arrow')}</button></div>${link('catalog','Все товары','textlink')}</div><div class="viewport"><div class="grid rail">${featuredGoods().slice(0,5).map(card).join('')}</div></div></section>

${siteProjects()}${news()}${company()}${offices()}`
}


const dict={task:taskNames,cat:Object.fromEntries(['Монтажные пены','Силиконовые герметики','Акриловые герметики','Полиуретановые герметики','Клеи','Клеевая система','Очистители','Пистолеты строительные','Аксессуары'].map(t=>[t,t])),brand:{SILMAC:'SILMAC',VOVA:'VOVA'},season:{Зимняя:"Зимняя",'Летняя':'Летняя','Всесезонная':'Всесезонная'}};
function opts(items,selected,blank){return (blank?`<option value="">${blank}</option>`:'')+Object.entries(items).map(([k,v])=>`<option value="${k}" ${selected===k?'selected':''}>${v}</option>`).join('')}
function fields(f){return '<fieldset><legend>Тип продукта</legend>'+Object.entries(dict.cat).filter(([v])=>goods.some(g=>g.types.includes(v)&&g.brand.includes(f.brand))).map(([v,t])=>`<label><input type="checkbox" name="cat" value="${v}" ${f.cat.split('|').includes(v)?'checked':''}>${t}</label>`).join('')+'</fieldset>'+Object.entries({task:'Назначение',season:'Сезонность'}).filter(([k])=>k!=='season'||!f.cat||f.cat.includes('Монтажные пены')).map(([k,title])=>`<label>${title}<select name="${k}">${opts(Object.fromEntries(Object.entries(dict[k]).filter(([v])=>goods.some(g=>(!f.brand||g.brand.includes(f.brand))&&(k==="task"?g.tasks.includes(v):g[k==="season"?"kind":k]===v)))),f[k],k==='task'?'Все задачи':'Все')}</select></label>`).join('')}
const normalize=s=>s.toLowerCase().replaceAll('ё','е').replaceAll('силмак','silmac').replaceAll('вова','vova').replace(/[^а-яa-z0-9]+/g,' ').trim();
function results(f=filters){return goods.filter(g=>{
 let terms=normalize(f.q).split(' ').filter(Boolean), all=normalize([g.title,...g.colors,full(g),g.kind,g.desc,g.sku,g.pack,g.cat,...g.tasks.map(k=>taskNames[k]),g.tasks.includes('wet')?'ванная ванна санитарный душ':g.tasks.includes('windows')?'окна окно двери монтаж окон':'',g.id===106?'вт 350 bt350':''].join(' '));
 return (!f.task||g.tasks.includes(f.task))&&(!f.cat||f.cat.split('|').some(t=>g.types.includes(t)))&&(!f.brand||g.brand.includes(f.brand))&&(!f.season||g.kind===f.season)&&terms.every(s=>all.includes(s)||s.length>4&&all.includes(s.slice(0,-2)))
})}
const count=n=>n+' '+(n%10===1&&n%100!==11?'товар':(n%100<11||n%100>14)&&n%10>=2&&n%10<=4?'товара':'товаров');
function resultHTML(){let items=results();return `<div class="resultshead"><b aria-live="polite">${count(items.length)}</b><div class="chips">${Object.keys(dict).filter(k=>k!=='brand').map(k=>filters[k]?`<button data-act="chip" data-key="${k}">${filters[k].split('|').map(v=>dict[k][v]).join(', ')}${ic('close')}</button>`:'').join('')}</div></div>`+(items.length?`<div class="grid">${items.map(g=>card(g,true)).join('')}</div>`:`<div class="empty"><h2>Ничего не нашлось</h2><p>Измените запрос или снимите часть фильтров. Если нужной позиции нет, внесите её в заявку своими словами.</p><div class="actions"><button class="btn" data-act="reset">Сбросить всё</button><button class="textlink" data-act="custom">Вписать в заявку ${ic('arrow')}</button></div></div>`)}
function specBanner(){return ` <section class="band specification"><div class="specInner"><div class="sheetPreview" aria-hidden="true"><div class="sheetTab">XLSX</div><div class="sheetPage"><b>Спецификация</b><table><thead><tr><th>Материал</th><th>Кол-во</th></tr></thead><tbody><tr><td>Пена монтажная</td><td>120</td></tr><tr><td>Герметик</td><td>48</td></tr><tr><td>Клей</td><td>24</td></tr></tbody></table></div></div><div><h2>Уже есть спецификация?</h2><p>Загрузите список закупки. Менеджер проверит позиции и свяжется с вами, чтобы сообщить цены и сроки поставки.</p>${link('spec','Загрузить спецификацию','btn white')}</div></div></section>`}
function activeFilterCount(f=filters){return (f.cat?f.cat.split('|').length:0)+(f.task?1:0)+(f.season?1:0)}
function filterTriggerHTML(){const n=activeFilterCount();return `${ic('filter')}Подбор${n?`<span class="filterBadge">${n}</span>`:''}`}
function catalog(){return `${crumb('Каталог')}<div class="sectitle"><h1>Каталог</h1></div><div class="catwrap catalogLayout">
 <aside class="filterColumn">
  <div class="catalogbar"><div class="switches brandFilter" role="group" aria-label="Бренд">
 ${['SILMAC','VOVA',''].map(brand=>`<button type="button" data-act="brand" data-id="${brand}" aria-pressed="${filters.brand===brand}">${brand?`<img src="assets/${brand}.svg" alt="${brand}">`:'<span class="allFull">Все товары</span><span class="allShort">Все</span>'}</button>`).join('')}
</div><button class="btn filtertrigger" data-act="filters">${filterTriggerHTML()}</button></div>
  <section id="filterpanel"><div class="sectitle"><h3 class="mob">Подбор</h3><button class="icon mob" aria-label="Закрыть" data-act="cancel">${ic('close')}</button></div><div id="fields">${fields(filters)}</div><button class="textlink" data-act="reset">Сбросить всё</button><button class="btn mob" data-act="apply">Показать ${count(results().length)}</button></section>
 </aside>
 <div class="catalogContent"><div class="search">${ic('search')}<input type="search" id="search" placeholder="Найти пену, герметик или клей" aria-label="Поиск по каталогу" value="${enc(filters.q)}"></div><div id="results">${resultHTML()}</div></div></div>${specBanner()}`}
function detail(g){if(!g.parent&&g.variants.length)g=byId(g.variants[0].id);return `<button class="textlink back" data-act="backcat">${ic('back')}Назад в каталог</button><div class="detail sku"><div class="bigshot">${pack(g)}</div><div><div class="eyebrow">${g.cat}</div><h1>${g.brand} ${g.model}</h1><h2>${g.name}</h2>${colors(g)}
 <dl>${[[g.id===123?'Длина':/к?г( |$)/.test(g.pack)?'Масса':'Объем',g.pack],['Сезон',g.kind],['Максимальный выход',g.yieldText],['В коробке',g.box>0?g.box+' шт.':''],['Артикул',g.sku]].filter(a=>a[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 <div class="actions">${addButton(g)}${link('shops','Купить в розницу','textlink')}</div><p class="small">Оптовая цена и срок поставки зависят от количества и региона.</p>
 ${documents(g)}<section class="description"><h2>Описание</h2><div class="rich"><p>${g.rich.replace(/^(<br\s*\/?>|\s)+/i,'')}</p></div></section></div></div>
 ${g.id===126?siteProjects(true):''}<section class="section"><div class="sectitle"><h2>Для похожих задач</h2><div class="slideTools"><button class="slideBack" aria-label="Предыдущий товар">${ic('back')}</button><button class="slideNext" aria-label="Следующий товар">${ic('arrow')}</button></div></div><div class="viewport"><div class="grid rail">${relatedGoods(g).slice(0,5).map(card).join('')}</div></div></section>`}
function input(k,label,placeholder='',required=false,type='text'){return `<label>${label}${required?' *':''}<input name="${k}" type="${type}" placeholder="${placeholder}" value="${enc(draft[k])}" ${required?'required':''} maxlength="130"></label>`}
const area=(k,label,ph)=>`<label>${label}<textarea name="${k}" rows="4" placeholder="${ph}">${enc(draft[k])}</textarea></label>`;
function lineTotal(r){let g=byId(r.id);return r.unit==='кор.'&&r.qty>0?`${g.box*r.qty} шт.`:''}
function row(r){let g=byId(r.id);return `<div class="row"><a href="#product/${g.id}"><b>${g.brand} ${g.model}</b><small>${g.name}${g.color?' · '+g.color:g.colors.length?' · Уточнить цвет':''}${g.sku?' · '+g.sku:''}${g.pack?' · '+g.pack:''}</small></a><div class="quant"><input type="number" min="1" max="1000000" step="1" required aria-label="Количество ${g.brand} ${g.model}" data-qty="${g.id}" value="${enc(r.qty)}"><select aria-label="Единица измерения" data-unit="${g.id}">${opts(g.box>1?{'шт.':'шт.','кор.':'кор.'}:[116,117].includes(g.id)?{'компл.':'компл.'}:{'шт.':'шт.'},r.unit)}</select><small data-total="${g.id}">${lineTotal(r)}</small></div><button type="button" aria-label="Удалить ${g.brand} ${g.model}" class="icon" data-act="remove" data-id="${g.id}">${ic('close')}</button></div>`}
function rowsHTML(){return cart.length?cart.map(row).join(''):'<p class="emptyRows">Товары из каталога пока не выбраны — добавьте их в каталоге или впишите список ниже.</p>'}
function quote(){return `${crumb('Корзина')}<h1>Корзина</h1><p class="lead">Для юридических лиц. Добавьте товары из каталога, впишите позиции или приложите готовую ведомость.</p>
 <form id="request" class="quote"><section><div class="sectitle"><h2>Список закупки</h2><a href="#catalog" class="textlink">${ic('plus')}Из каталога</a></div><div id="rows">${rowsHTML()}</div>
 ${area('lines','Свой список','Например, монтажная пена — 40 коробок, очиститель — 12 шт.')}
 <label class="upload">${ic('upload')}${file?'Заменить файл':'Прикрепить ведомость'}<input type="file" id="file" accept=".xls,.xlsx,.pdf,.csv,.txt"></label>
 <p class="small">Excel, PDF, CSV или TXT до 20 МБ. Файл остаётся на устройстве.</p><div id="picked">${picked()}</div>
 ${area('notes','Комментарий','Срок поставки, условия доставки, допустимые замены')}</section>
 <section class="side"><h2>Получатель</h2>${input('company','Компания','Название организации',true)}${input('city','Город поставки','Куда нужна поставка',true)}${input('contact','Телефон или почта','Как с вами связаться',true)}
 <p id="error" role="alert"></p><button type="submit" class="btn" data-act="review">Проверить заявку ${ic('arrow')}</button><p class="small">Демонстрационный режим. На следующем шаге можно скачать черновик. Данные не отправляются.</p></section></form>`}
const picked=()=>file?`<div class="picked">${enc(file.name)}<button type="button" class="icon" data-act="unfile" aria-label="Убрать файл">${ic('close')}</button></div>`:'';
const regions={vvo:'Владивосток',msk:'Москва',ekb:'Екатеринбург',krd:'Краснодар',other:'Другой город'};
const managers={vvo:['Андрей Башинский','m1'],msk:['Михаил Дибров','m5'],ekb:['Владимир Помякушин','m11'],krd:['Роман Хоружий','m6'],other:['Общий отдел продаж','info']};
const shopsData={vvo:[["РегионСтрой","https://vladivostok.rstroydv.ru/service/germetiki/"]],msk:[['TPO&EPDM','https://tpoepdm.ru/бренд/silmac/'],['GFLEX','https://gflex.ru/info/brands/silmac/']],ekb:[['TPO&EPDM','https://tpoepdm.ru/ekaterinburg/brand/silmac/']]};
const vendor=([label,url])=>`<a class="vendor" href="${url}" target="_blank" rel="noopener">${label}<span>↗</span></a>`;
function regionHTML(contacts=false){
 let [name,email]=managers[city],places=shopsData[city]||[];
 return `<div class="shopcols ${contacts?'contacts':''}">${contacts?'':`<section><h2>Магазины</h2>${places.length?places.map(vendor).join(''):`<p>Для этого города пока нет подтверждённых точек. Уточните доставку у интернет-магазина или спросите о ближайшем продавце в отделе продаж.</p>`}<h3>Интернет-магазины</h3>${[['ВсеИнструменты.ру','https://www.vseinstrumenti.ru/brand/silmac-2090917/'],['Ozon','https://www.ozon.ru/brand/silmac-101295996/']].map(vendor).join('')}<p class="small">Ссылки ведут к продавцам. Перед поездкой уточните наличие и условия выдачи.</p></section>`}
 <section class="side"><h2>Оптовые поставки</h2><p>${name}</p><a class="textlink" href="mailto:${email}@silmac.ru">${email}@silmac.ru</a><a class="textlink" href="tel:88002508301">8 800 250-83-01</a><button class="btn" data-act="regional">Перейти в корзину ${ic('arrow')}</button><p class="small">Офисы продаж не указаны как точки выдачи.</p></section>
 ${contacts?`<section><h2>Партнёрство</h2><p>Дмитрий Васильев, руководитель отдела дистрибуции</p><a class="textlink" href="mailto:m8@silmac.ru">m8@silmac.ru</a>${link('dealer','Стать дилером','textlink')}${link('shops','Розничные магазины','textlink')}</section>`:''}</div>`
}
function shops(contacts=false){if(contacts)return crumb('Контакты')+'<h1>Контакты</h1><div class="actions hotline"><a href="tel:88002508301">8 800 250-83-01</a><a href="mailto:info@silmac.ru">info@silmac.ru</a></div>'+offices();let title=contacts?'Контакты':'Где купить';return `${crumb(title)}<h1>${title}</h1>${contacts?offices():""}<p class="lead">${contacts?'Выберите город, чтобы найти отдел продаж.':'Для розничной покупки выберите магазин. Для поставки на объект обратитесь в оптовый отдел.'}</p><label class="region">${ic('pin')}<select aria-label="Выберите город" id="region">${opts(regions,city)}</select></label><div id="regionData">${regionHTML(contacts)}</div>`}
let dealerDraft={},quoteDraft=draft;
function dealer(){return `${crumb('Дилерам')}<h1>Стать дилером</h1><form id="request" class="quote"><section><h2>Поставки SILMAC и VOVA</h2><p class="lead">Для магазинов, региональных дистрибьюторов и оптовых компаний.</p><p>Укажите, где вы продаёте строительные материалы и какие товары хотите добавить в ассортимент. С отделом дистрибуции можно обсудить первую поставку, график отгрузок и материалы для витрины.</p><h3>Отдел дистрибуции</h3><a class="textlink" href="mailto:m8@silmac.ru">m8@silmac.ru</a><p>Ищете продавца для разовой покупки?</p>${link('shops','Посмотреть магазины','textlink')}</section><section class="side"><h2>Заявка дилера</h2>${input('company','Компания','Название организации',true)}${input('city','Регион продаж','Город или область',true)}${input('channel','Канал продаж','Магазины, опт, онлайн',true)}${area('notes','Интересующие товары','Какие группы и объёмы планируете закупать?')}${input('contact','Телефон или почта','Как с вами связаться',true)}<p id="error" role="alert"></p><button class="btn" data-act="review">Проверить заявку ${ic('arrow')}</button><p class="small">Демонстрационный режим. Заявка не отправляется.</p></section></form>`}
function summary(){if(intent==='spec')return ['Запрос по спецификации',draft.company,draft.city,draft.contact,draft.notes,'Приложить файл отдельно: '+file?.name].join('\n');return [intent==='quote'?'Запрос на поставку':'Заявка дилера',draft.company,draft.city,draft.contact,draft.channel,...(intent==='quote'?[...cart.map(r=>`${full(byId(r.id))}, ${byId(r.id).pack} ${byId(r.id).color||""} ${byId(r.id).sku||""} — ${r.qty} ${r.unit}`),draft.lines,file?'Файл (приложить отдельно) — '+file.name:'']:[]),draft.notes].filter(Boolean).join('\n')}
function review(){return `${crumb('Проверка заявки')}<h1>Проверьте заявку</h1><div class="quote"><section><pre>${enc(summary())}</pre><button class="textlink" data-act="edit">${ic('back')}Исправить данные</button></section><section class="side"><h2>Черновик готов</h2><p>В демонстрационной версии отправка отключена. Скачайте текст и при необходимости направьте его на <b>${intent==='dealer'?'m8':'info'}@silmac.ru</b>.</p>${intent==='quote'&&file?'<p>Прикрепите исходную ведомость к письму отдельно.</p>':''}<button class="btn" data-act="download">Скачать черновик</button></section></div>`}


let screen='',pending=null,timer;
function toast(html){let n=$('#notice');n.innerHTML=html;n.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('on'),4000)}
function updateList(){save();$('.cart b').textContent=cart.length;document.querySelectorAll('[data-act=add]').forEach(el=>el.outerHTML=addButton(byId(el.dataset.id)));if($('#rows'))$('#rows').innerHTML=rowsHTML()}
const searchExamples = ['Монтажная пена', 'SILMAC 70', 'Санитарный герметик', 'VOVA X-PRO', 'Клей для фасада', 'Пистолет для пены']
let searchTimer
function animateSearch(input) {
 const fallback = 'Поиск по каталогу'
 const reduced = matchMedia('(prefers-reduced-motion: reduce)')
 let index = 0, length = 0, deleting = false
 function tick() {
   if (!input.isConnected) return
   if (input.value || document.activeElement === input || reduced.matches || document.hidden) {
     input.placeholder = fallback
     searchTimer = setTimeout(tick, 400)
     return
   }
   const phrase = searchExamples[index]
   length += deleting ? -1 : 1
   input.placeholder = phrase.slice(0, length) + '│'
   let delay = deleting ? 45 : 95
   if (length === phrase.length) {
     deleting = true
     delay = 1900
   } else if (!length) {
     deleting = false
     index = (index + 1) % searchExamples.length
     delay = 350
   }
   searchTimer = setTimeout(tick, delay)
 }
 input.addEventListener('focus', () => { input.placeholder = fallback })
 tick()
}

function render(){clearTimeout(searchTimer);picker.hidePopover();rotation?.(); rotation=null;
 if(drawer.open)drawer.close();
 $('#notice').classList.remove('on');document.body.classList.remove('filtering');pending=null;
 let [page,id]=location.hash.slice(1).split('/'); if(page==='product'&&!byId(id))page='catalog';
 if(page==='review'&&(!draft.company||!draft.contact||!draft.city||intent==='quote'&&!cart.length&&!file&&!draft.lines?.trim()))page=intent;
 let back=screen==='product'||screen==='quote';
 if(screen==='catalog')scrollCat=window.scrollY;
 if(page==='catalog'&&['SILMAC','VOVA'].includes(id)){filters={q:'',brand:id,task:'',cat:'',season:''};history.replaceState(null,'','#catalog')}
 if(page==='catalog'&&id&&taskNames[id]){filters={q:'',brand:'',task:id,cat:'',season:''};history.replaceState(null,'','#catalog');back=false}
 if(['quote','dealer','spec'].includes(page)){if(intent==='spec')specFile=file;else if(intent==='quote')quoteFile=file;intent=page;file=page==='spec'?specFile:quoteFile;draft=page==='spec'?specDraft:page==='quote'?quoteDraft:dealerDraft}
 screen=page||'home';
 main.className=screen==='home'?'':'wrap inner';let build={home,about,blog:()=>blog(id),spec,catalog,product:()=>detail(byId(id)),quote,shops:()=>shops(),contacts:()=>shops(true),dealer,review}[screen];
 main.innerHTML=typeof build==='function'?build():home();watchClips();if(screen==="catalog")animateSearch($("#search"));if(screen==='home')startRotation(featuredGoods());if(screen==='product')startRotation(relatedGoods(byId(id)));document.title=($('main h1')?.innerText||'Строительная химия')+' — Silmac';
 document.querySelectorAll('header nav a, header .catalogKey, header .cart').forEach(a=>{const on=a.hash==='#'+(screen==='product'?'catalog':screen);a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 main.focus({preventScroll:true});window.scrollTo(0,screen==='catalog'&&back?scrollCat:0)
}
history.scrollRestoration='manual';
function showStart(){if($('.catwrap')?.getBoundingClientRect().top<0)window.scrollTo(0,window.scrollY+$('.catwrap').getBoundingClientRect().top-100)}
function drawResults(){document.querySelectorAll('.switches button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===filters.brand));if($('.filtertrigger'))$('.filtertrigger').innerHTML=filterTriggerHTML();if($('#results'))$('#results').innerHTML=resultHTML()}
function setFields(){ $('#fields').innerHTML=fields(pending||filters);if(pending)$('[data-act=apply]').textContent='Показать '+count(results(pending).length);else drawResults() }
function closePanel(){pending=null;document.body.classList.remove('filtering');if($('#filterpanel')){$('#filterpanel').removeAttribute('aria-modal');$('#filterpanel').removeAttribute('role');setFields();$('.filtertrigger')?.focus({preventScroll:true})}}
function navigate(s){if(location.hash==='#'+s)render();else location.hash=s}
document.addEventListener('click',e=>{
 if(pending&&!e.target.closest('#filterpanel')&&!e.target.closest('[data-act=filters]')){closePanel();return}
 let a=e.target.closest('a[href^="#"]');if(a){if(drawer.open)drawer.close();if(a.hash===location.hash){e.preventDefault();if(screen==='catalog')scrollTo(0,0);else render()}return}
 let el=e.target.closest('[data-act]');if(!el)return;let {act,id,key}=el.dataset;
 if(act==='brand'){showStart();filters={q:filters.q,brand:id,task:'',cat:'',season:''};main.querySelector('.switches').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));setFields();return}
 if(act==='menu'){const cur='#'+(screen==='product'?'catalog':screen);drawer.innerHTML=`<button class="icon" aria-label="Закрыть меню" data-act="close">${ic('close')}</button><nav>${nav}<a href="#quote"><span>Корзина</span>${cart.length?`<b>${cart.length}</b>`:''}</a></nav><a class="drawerPhone" href="tel:88002508301">${ic('call')}8 800 250-83-01</a>`;drawer.querySelectorAll('nav a').forEach(x=>{const on=x.hash===cur;x.classList.toggle('active',on);if(on)x.setAttribute('aria-current','page')});drawer.showModal()}
 if(act==='close')drawer.close();
 if(act==='filters'){pending={...filters};document.body.classList.add('filtering');$('#filterpanel').setAttribute('role','dialog');$('#filterpanel').setAttribute('aria-modal','true');setFields();$('[name=cat]').focus()}
 if(act==='cancel')closePanel();
 if(act==='apply'){filters=pending||filters;$('#search').value=filters.q;closePanel();showStart()}
 if(act==='reset'){let f={q:'',task:'',cat:'',brand:'',season:''};if(pending)pending=f;else{filters=f;$('#search').value=''}setFields()}
 if(act==='chip'){filters[key]='';setFields()}
 if(act==='custom'){if(filters.q.trim())quoteDraft.lines=[quoteDraft.lines,filters.q.trim()].filter(Boolean).join('\n');navigate('quote')}
 if(act==='backcat')navigate('catalog');
 if(act==='town'){branch=id;document.querySelectorAll('.towns button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));$('#team').querySelectorAll('.teamPanel').forEach(panel=>{panel.inert=panel.dataset.city!==id;panel.setAttribute('aria-hidden',String(panel.inert))});return}
 if(act==='choose')navigate('product/'+id)
 
 if(act==='shade'){history.replaceState(null,'','#product/'+id);$('.detail').outerHTML=new DOMParser().parseFromString(detail(byId(id)),'text/html').querySelector('.detail').outerHTML;document.querySelector('[data-act=shade][aria-pressed=true]').focus({preventScroll:true});return}
 if(act==='add'){if(has(id)){navigate('quote');return}let g=byId(id);cart.push({id:g.id,unit:[116,117].includes(g.id)?'компл.':'шт.',qty:1});updateList();toast(`Добавлено в корзину <a href="#quote">Открыть ${ic('arrow')}</a>`)}
 if(act==='remove'){cart=cart.filter(r=>r.id!=id);updateList()}
 if(act==='unfile'){file=null;$('#file').value='';$('#picked').innerHTML='';$('.upload').childNodes[1].nodeValue='Прикрепить ведомость'}
 if(act==='regional'){if(city!=='other')quoteDraft.city=regions[city];navigate('quote')}
 if(act==='edit')navigate(intent);
 if(act==='download'){const blob=new Blob(['\uFEFF'+summary()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),l=document.createElement('a');l.href=url;l.download='Silmac — черновик заявки.txt';l.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
});
document.addEventListener('input',e=>{
 let el=e.target;
 if(el.id==='search'){filters.q=el.value;drawResults()}
 if(el.closest('#request')){
 if(el.name)draft[el.name]=el.value;
 let id=el.dataset.qty||el.dataset.unit;
 if(id){let r=cart.find(r=>r.id==id);if(el.dataset.qty)r.qty=el.value;else r.unit=el.value;$(`[data-total="${id}"]`).textContent=lineTotal(r);save()}
 $('#error').textContent=''
 }
});
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.closest('#fields')){let f=pending||filters;if(el.name==='cat')f.cat=Array.from(document.querySelectorAll('[name=cat]:checked'),x=>x.value).join('|');else f[el.name]=el.value;if(f.cat&&!f.cat.includes('Монтажные пены'))f.season='';setFields();if(!pending)showStart();$(el.name==='cat'?`[name=cat][value="${el.value}"]`:`[name="${el.name}"]`)?.focus({preventScroll:true})}
 if(el.id==='region'){city=el.value;$('#regionData').innerHTML=regionHTML(screen==='contacts')}
 if(el.id==='file'){let x=el.files[0];if(!x)return;if(x.size>20971520||!x.size||!/\.(pdf|xlsx?|csv|txt)$/i.test(x.name)){el.value='';$('#error').textContent='Файл не подходит. Выберите непустой Excel, PDF, CSV или TXT до 20 МБ.';toast('Проверьте тип и размер файла');return}file=x;$('#picked').innerHTML=picked();$('.upload').childNodes[1].nodeValue='Заменить файл'}
});
document.addEventListener('submit',e=>{
 e.preventDefault();let err=$('#error');if(!err)return;
 if(intent==='spec'&&!file){err.textContent='Прикрепите спецификацию.';return} if(intent==='quote'&&!cart.length&&!file&&!draft.lines?.trim()){err.textContent='Добавьте товар, впишите позиции или приложите файл.';$('[name=lines]').focus();return}
 if(!draft.company?.trim()||!draft.city?.trim()||intent==='dealer'&&!draft.channel?.trim()){err.textContent='Заполните обязательные поля.';return}
 let contact=draft.contact?.trim()||'';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)&&!(/^[+\d ()-]+$/.test(contact)&&/^\d{7,15}$/.test(contact.replace(/\D/g,'')))){err.textContent='Укажите корректный телефон или электронную почту.';$('[name=contact]').focus();return}
 navigate('review')
});
window.addEventListener('keydown',e=>{if(!pending)return;if(e.key==='Escape')closePanel();if(e.key==='Tab'){let a=$('[data-act=cancel]'),b=$('[data-act=apply]');if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}});
let rotation,specFile=null,quoteFile=null,specDraft={}
function colors(g){if(!g.parent)return '';return `<div class="pal"><b>Цвет</b><div>${g.variants.map(v=>`<button data-act="shade" data-id="${v.id}" aria-pressed="${v.id===g.id}"><i style="background:${colorPalette[v.color]||'#393e42'}"></i>${v.color}</button>`).join('')}</div></div>`}

function spec(){return `${crumb('Спецификация')}<h1>Загрузить спецификацию</h1><form id="request" class="quote"><section><h2>Список закупки</h2><p>Менеджер проверит ассортимент и количество, уточнит наличие и подготовит предложение с ценами и сроками.</p><label class="upload">${ic('upload')}${file?'Заменить файл':'Выбрать файл'}<input type="file" id="file" accept=".xls,.xlsx,.pdf,.csv,.txt"></label><p class="small">Excel, PDF, CSV или TXT до 20 МБ</p><div id="picked">${picked()}</div>${area('notes','Комментарий','Срок поставки и допустимые замены')}</section><section class="side"><h2>Куда ответить</h2>${input('company','Компания','',true)}${input('city','Город поставки','',true)}${input('contact','Телефон или почта','',true)}<p id="error" role="alert"></p><button type="submit" class="btn">Проверить заявку</button><p class="small">Демонстрационный режим. Файл остаётся на устройстве, отправка отключена.</p></section></form>`}








window.addEventListener('resize',()=>{if(picker.matches(':popover-open'))picker.hidePopover();if(innerWidth>850&&pending)closePanel()});window.addEventListener('hashchange',render);shell();render()