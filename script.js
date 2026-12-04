const projectData = {
  fashion: [
    ['HERO / Model + Outfit','IMAGE','var(--pink)'],['Architectural Walk','IMAGE','var(--lime)'],['Portrait','IMAGE','var(--coral)'],['Pool','IMAGE','var(--turquoise)'],['Fashion Detail','IMAGE','var(--yellow)'],['Staircase','IMAGE','var(--pink)'],['Staircase / Open Space','IMAGE','var(--lime)'],['Storyboard','IMAGE','var(--turquoise)'],['Video','VIDEO','var(--coral)']
  ],
  jewelry: [
    ['Photo 02','IMAGE','var(--pink)'],['Video','VIDEO','var(--coral)'],['Photo 01','IMAGE','var(--yellow)']
  ],
  fragrance: [
    ['Video 02','VIDEO','var(--moss)'],['Photo 01','IMAGE','var(--pink)'],['Photo 02','IMAGE','var(--yellow)'],['Photo 03','IMAGE','var(--lime)'],['Photo 04','IMAGE','var(--turquoise)'],['Photo 05','IMAGE','var(--coral)'],['Photo 06','IMAGE','var(--pink)'],['Video 01','VIDEO','var(--moss)']
  ]
};
// Add supplied originals here. Values can be a path string or {src, poster}.
// Example: 'fashion|HERO / Model + Outfit': 'assets/fashion/01-hero.jpg'
const mediaManifest = {
  'fashion|HERO / Model + Outfit': 'assets/fashion/01-model-outfit-web.jpg',
  'fashion|Architectural Walk': 'assets/fashion/02-architectural-walk.png',
  'fashion|Portrait': 'assets/fashion/03-portrait.png',
  'fashion|Pool': 'assets/fashion/04-pool.png',
  'fashion|Fashion Detail': 'assets/fashion/05-fashion-detail.png',
  'fashion|Staircase': 'assets/fashion/06-staircase.png',
  'fashion|Staircase / Open Space': 'assets/fashion/07-staircase-open-space.png',
  'fashion|Storyboard': 'assets/fashion/08-storyboard.png',
  'fashion|Video': 'assets/fashion/09-video.mp4',
  'jewelry|Photo 02': 'assets/jewelry/01-leo-photo-02.jpg',
  'jewelry|Video': 'assets/jewelry/02-leo-video.mp4',
  'jewelry|Photo 01': 'assets/jewelry/03-leo-photo-01.jpg',
  'fragrance|Video 02': 'assets/fragrance/01-video-02.mp4',
  'fragrance|Photo 01': 'assets/fragrance/02-photo-01.png',
  'fragrance|Photo 02': 'assets/fragrance/03-photo-02.png',
  'fragrance|Photo 03': 'assets/fragrance/04-photo-03.png',
  'fragrance|Photo 04': 'assets/fragrance/05-photo-04.jpeg',
  'fragrance|Photo 05': 'assets/fragrance/06-photo-05.png',
  'fragrance|Photo 06': 'assets/fragrance/07-photo-06.png',
  'fragrance|Video 01': 'assets/fragrance/08-video-01.mp4',
  'gallery:beauty|PINK LIQUID — CANDY POP BEAUTY': 'assets/explorations/beauty-candy-pop.png',
  'gallery:beauty|CARAMEL BONBONS': 'assets/explorations/beauty-caramel-perfume.mp4',
  'gallery:beauty|DIOR ADDICT LIP GLOW OIL 104 BLACK CHERRY': 'assets/explorations/beauty-dior-lip-glow-oil.png',
  'gallery:fashion|THE WIND DRESS': 'assets/explorations/fashion-wind-dress.mp4',
  'gallery:fashion|THE IMPOSSIBLE BAG — DIOR LADY D-LITE': 'assets/explorations/fashion-dior-bag.jpeg',
  'gallery:fashion|GLITTER MAKEUP': 'assets/explorations/fashion-glitter-makeup.png',
  'gallery:surreal|GIANT STRAWBERRY CAKE': 'assets/explorations/surreal-strawberry-cake.png',
  'gallery:surreal|MANGO PASSION COCKTAIL': 'assets/explorations/surreal-mango-cocktail.png',
  'gallery:surreal|LEMON HOTEL': 'assets/explorations/surreal-lemon-hotel.png',
  'gallery:surreal|BABY DRAGON PIZZA CHEF': 'assets/explorations/surreal-dragon-chef.mp4'
};
const explorationData = [
  {id:'beauty',title:{uk:'КРАСА ТА ПРОДУКТИ',en:'BEAUTY & PRODUCT'},description:{uk:'Образи у сфері краси, предметна фотографія та візуальні концепції, що передають настрій і відчуття.',en:'Beauty, product imagery and sensory visual concepts.'},layout:'beauty',items:[['DIOR ADDICT LIP GLOW OIL 104 BLACK CHERRY','IMAGE'],['PINK LIQUID — CANDY POP BEAUTY','IMAGE'],['CARAMEL BONBONS','VIDEO']]},
  {id:'surreal',title:{uk:'СЮРРЕАЛІЗМ І ГРА',en:'SURREAL & PLAYFUL'},description:{uk:'Вигадані світи, сюрреалістичні образи й несподівані візуальні історії.',en:'Imaginative worlds, surreal concepts and unexpected visual storytelling.'},layout:'surreal',items:[['GIANT STRAWBERRY CAKE','IMAGE'],['LEMON HOTEL','IMAGE'],['BABY DRAGON PIZZA CHEF','VIDEO'],['MANGO PASSION COCKTAIL','IMAGE']]},
  {id:'fashion',title:{uk:'МОДА Й ОБ’ЄКТИ',en:'FASHION & OBJECTS'},description:{uk:'Модні образи, виразні предмети й експерименти з естетикою.',en:'Fashion-inspired visuals, statement objects and experimental aesthetics.'},layout:'fashion',items:[['THE WIND DRESS','VIDEO'],['GLITTER MAKEUP','IMAGE'],['THE IMPOSSIBLE BAG — DIOR LADY D-LITE','IMAGE']]},
];
let currentLanguage='uk';
const workLabelsUk={'HERO / Model + Outfit':'Образ і стиль','Architectural Walk':'Архітектура в русі','Portrait':'Портрет','Pool':'Біля басейну','Fashion Detail':'Деталі образу','Staircase':'Сходи','Staircase / Open Space':'Сходи й відкритий простір','Storyboard':'Сторіборд','Video':'Відео','Photo 01':'Фото 01','Photo 02':'Фото 02','Photo 03':'Фото 03','Photo 04':'Фото 04','Photo 05':'Фото 05','Photo 06':'Фото 06','Video 01':'Відео 01','Video 02':'Відео 02','DIOR ADDICT LIP GLOW OIL 104 BLACK CHERRY':'Блиск-олія для губ Dior Addict Lip Glow Oil 104 Black Cherry','PINK LIQUID — CANDY POP BEAUTY':'Рожевий флюїд — Candy Pop Beauty','CARAMEL BONBONS':'Карамельні цукерки','THE WIND DRESS':'Сукня на вітрі','GLITTER MAKEUP':'Макіяж із глітером','THE IMPOSSIBLE BAG — DIOR LADY D-LITE':'Неможлива сумка — Dior Lady D-Lite','GIANT STRAWBERRY CAKE':'Полуничний торт-велетень','MANGO PASSION COCKTAIL':'Коктейль «Манго та маракуя»','LEMON HOTEL':'Лимонний готель','BABY DRAGON PIZZA CHEF':'Дракон-кухар із піцою'};
function localizedWorkLabel(label,lang){return lang==='uk'?(workLabelsUk[label]||label):label}
function localizedSlideLabel(project,label,lang){return localizedWorkLabel(label,lang)}
const langButtons=[...document.querySelectorAll('[data-lang]')];
function languageFromPath(){return /\/ua\/?$/.test(window.location.pathname)?'uk':/\/en\/?$/.test(window.location.pathname)?'en':'en'}
function languageBasePath(){const path=window.location.pathname.replace(/\/(?:en|ua)\/?$/,'/');return path.endsWith('/')?path:path.slice(0,path.lastIndexOf('/')+1)}
function setLanguage(lang,updateUrl=false){
  if(updateUrl){const route=languageBasePath()+(lang==='uk'?'ua':'en')+'/';if(window.location.pathname!==route)window.history.pushState({language:lang},'',route+window.location.search+window.location.hash)}
  currentLanguage=lang; document.documentElement.lang=lang;
  langButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===lang)));
  document.querySelectorAll('[data-uk][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});
  document.querySelectorAll('.email-placeholder').forEach(el=>{el.textContent=`bogdasha.khudyakova@gmail.com ↗`;el.setAttribute('aria-label',lang==='uk'?'Написати на bogdasha.khudyakova@gmail.com':'Email bogdasha.khudyakova@gmail.com')});
  document.querySelectorAll('.carousel').forEach(el=>{const names=lang==='uk'?{fashion:'Карусель модної історії',jewelry:'Карусель ювелірної кампанії',fragrance:'Карусель парфумерної кампанії'}:{fashion:'Fashion Editorial carousel',jewelry:'Luxury Jewelry carousel',fragrance:'Fragrance Campaign carousel'};el.setAttribute('aria-label',names[el.dataset.carousel]||'Carousel')});
  document.querySelectorAll('.carousel-arrow.prev').forEach(el=>el.setAttribute('aria-label',lang==='uk'?'Попередній слайд':'Previous slide'));
  document.querySelectorAll('.carousel-arrow.next').forEach(el=>el.setAttribute('aria-label',lang==='uk'?'Наступний слайд':'Next slide'));
  document.querySelectorAll('.progress').forEach(el=>el.setAttribute('aria-label',lang==='uk'?'Навігація слайдами':'Slide navigation'));
  document.querySelectorAll('.placeholder-hint').forEach(el=>{el.textContent=el.dataset.kind==='VIDEO'?(lang==='uk'?'ВІДЕО · ДОДАЙТЕ ОРИГІНАЛ':'VIDEO · ADD ORIGINAL'):(lang==='uk'?'МЕДІА-СЛОТ · ДОДАЙТЕ ОРИГІНАЛ':'MEDIA SLOT · ADD ORIGINAL')});
  document.querySelectorAll('[data-video-toggle]').forEach(button=>button.setAttribute('aria-label',button.closest('.video-frame').querySelector('video').paused?(lang==='uk'?'Відтворити відео':'Play video'):(lang==='uk'?'Призупинити відео':'Pause video')));
  document.querySelectorAll('.explore-group .group-head p').forEach((el,index)=>{el.textContent=explorationData[index].description[lang]});
  document.querySelectorAll('.explore-group .group-head h3').forEach((el,index)=>{el.innerHTML=explorationData[index].title[lang].replace(/&/g,'<span class="ampersand">&amp;</span>')});
  document.querySelectorAll('.slide').forEach(el=>{el.setAttribute('aria-roledescription',lang==='uk'?'слайд':'slide');const label=localizedSlideLabel(el.closest('.project')?.dataset.project,el.dataset.label||'',lang),n=el.dataset.slideIndex,total=el.dataset.slideCount;el.setAttribute('aria-label',`${n} ${lang==='uk'?'із':'of'} ${total}: ${label}`);const image=el.querySelector('img');if(image){image.alt=label;image.setAttribute('aria-label',`${label} — ${lang==='uk'?'відкрити зображення у повному розмірі':'open full-size image'}`)}const video=el.querySelector('video');if(video)video.setAttribute('aria-label',label)});
  document.querySelectorAll('.progress button').forEach(button=>{const label=localizedSlideLabel(button.closest('.project')?.dataset.project,button.dataset.label||'',lang);button.setAttribute('aria-label',`${lang==='uk'?'Перейти до слайда':'Go to slide'} ${button.dataset.slideIndex}: ${label}`)});
  document.querySelectorAll('.work-item').forEach(item=>{const label=localizedWorkLabel(item.dataset.title||'',lang),image=item.querySelector('img'),video=item.querySelector('video');if(image){image.alt=label;image.setAttribute('aria-label',`${label} — ${lang==='uk'?'відкрити зображення у повному розмірі':'open full-size image'}`)}if(video)video.setAttribute('aria-label',label)});
  lightbox.setAttribute('aria-label',lang==='uk'?'Перегляд медіа':'Media preview');lightboxClose.setAttribute('aria-label',lang==='uk'?'Закрити попередній перегляд':'Close image preview');
}
langButtons.forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.lang,true)));
window.addEventListener('popstate',()=>setLanguage(languageFromPath()));
if('scrollRestoration' in window.history)window.history.scrollRestoration='manual';
window.scrollTo(0,0);window.addEventListener('load',()=>window.scrollTo(0,0),{once:true});
const lightbox=document.createElement('dialog');lightbox.className='media-lightbox';lightbox.setAttribute('aria-label','Media preview');
const lightboxClose=document.createElement('button');lightboxClose.type='button';lightboxClose.className='lightbox-close';lightboxClose.setAttribute('aria-label','Close image preview');lightboxClose.textContent='×';
const lightboxImage=document.createElement('img');lightboxImage.className='lightbox-image';
const lightboxVideo=document.createElement('video');lightboxVideo.className='lightbox-video';lightboxVideo.controls=true;lightboxVideo.playsInline=true;lightboxVideo.preload='metadata';lightboxVideo.hidden=true;
lightboxVideo.addEventListener('play',()=>{window.setTimeout(()=>{if(!lightboxVideo.paused)lightboxVideo.controls=false},650)});
lightboxVideo.addEventListener('pause',()=>{lightboxVideo.controls=true});
lightboxVideo.addEventListener('ended',()=>{lightboxVideo.controls=true});
lightboxVideo.addEventListener('click',()=>{if(!lightboxVideo.controls&&!lightboxVideo.paused)lightboxVideo.pause()});
lightbox.append(lightboxClose,lightboxImage,lightboxVideo);document.body.append(lightbox);
let lightboxTrigger=null;
function openImage(image){lightboxTrigger=image;lightboxVideo.pause();lightboxVideo.removeAttribute('src');lightboxVideo.load();lightboxVideo.hidden=true;lightboxImage.hidden=false;lightboxImage.src=image.currentSrc||image.src;lightboxImage.alt=image.alt;lightbox.showModal()}
function openVideo(video){lightboxTrigger=video;lightboxVideo.controls=true;lightboxImage.hidden=true;lightboxVideo.hidden=false;lightboxVideo.src=video.currentSrc||video.querySelector('source')?.src||'';lightboxVideo.poster=video.poster||'';lightboxVideo.muted=false;lightbox.showModal();lightboxVideo.play().catch(()=>{})}
lightboxClose.addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
lightbox.addEventListener('close',()=>{lightboxImage.removeAttribute('src');lightboxVideo.pause();lightboxVideo.removeAttribute('src');lightboxVideo.load();lightboxVideo.controls=true;const trigger=lightboxTrigger;if(trigger){trigger.classList.add('lightbox-return-focus');trigger.addEventListener('blur',()=>trigger.classList.remove('lightbox-return-focus'),{once:true});trigger.focus({preventScroll:true})}lightboxTrigger=null});
const videoPreloadObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const video=entry.target;video.preload='metadata';video.load();videoPreloadObserver.unobserve(video)}}),{rootMargin:'500px 0px'}):null;
function makePlaceholder(title,kind,bg){
  const box=document.createElement('div');box.className='asset-placeholder';box.style.setProperty('--slot',bg);
  const copy=document.createElement('div');copy.className='placeholder-copy';
  const mark=document.createElement('span');mark.className='video-mark';mark.setAttribute('aria-hidden','true');mark.textContent='▶';
  const hint=document.createElement('span');hint.className='placeholder-hint';hint.dataset.kind=kind;hint.textContent=kind==='VIDEO'?'ВІДЕО · ДОДАЙТЕ ОРИГІНАЛ':'МЕДІА-СЛОТ · ДОДАЙТЕ ОРИГІНАЛ';
  if(kind==='VIDEO')copy.append(mark);copy.append(hint);box.append(copy);return box;
}
function makeMedia(title,kind,bg,key){
  const entry=mediaManifest[key];if(!entry)return makePlaceholder(title,kind,bg);
  const source=typeof entry==='string'?entry:entry.src;
  if(!source)return makePlaceholder(title,kind,bg);
  if(kind==='VIDEO'){
    const frame=document.createElement('div');frame.className='video-frame';
    const video=document.createElement('video');video.className='portfolio-video';video.controls=false;video.preload='none';video.autoplay=false;video.muted=true;video.pause();video.playsInline=true;video.setAttribute('aria-label',title);if(typeof entry==='object'&&entry.poster)video.poster=entry.poster;
    const sourceEl=document.createElement('source');sourceEl.src=source;video.append(sourceEl);if(videoPreloadObserver)videoPreloadObserver.observe(video);else{video.preload='metadata';video.load()}
    const toggle=document.createElement('button');toggle.type='button';toggle.className='video-toggle';toggle.dataset.videoToggle='';toggle.setAttribute('aria-label',currentLanguage==='uk'?'Відтворити відео':'Play video');
    toggle.innerHTML='<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg><svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.5h3v13h-3zm6 0h3v13h-3z"/></svg>';
    const updateToggle=()=>{frame.classList.toggle('is-playing',!video.paused);toggle.setAttribute('aria-label',video.paused?(currentLanguage==='uk'?'Відтворити відео':'Play video'):(currentLanguage==='uk'?'Призупинити відео':'Pause video'))};
    frame.addEventListener('click',event=>{if(!event.target.closest('.video-toggle'))openVideo(video)});
    video.addEventListener('loadedmetadata',()=>{
      if(key.startsWith('gallery:')&&video.videoWidth&&video.videoHeight){
        const work=frame.closest('.work-item');
        work?.style.setProperty('--media-ratio',`${video.videoWidth} / ${video.videoHeight}`)
      }
      if(video.paused)video.currentTime=Math.max(video.duration-.06,0)
    });
    video.addEventListener('play',()=>{document.querySelectorAll('.portfolio-video').forEach(other=>{if(other!==video)other.pause()});frame.classList.add('is-playing');updateToggle()});
    video.addEventListener('pause',()=>{frame.classList.remove('is-playing');updateToggle()});
    video.addEventListener('ended',()=>{video.currentTime=Math.max(video.duration-.06,0);updateToggle()});
    toggle.addEventListener('click',()=>{if(video.paused){video.muted=false;if(video.currentTime>=video.duration-.2)video.currentTime=0;video.play().catch(()=>updateToggle())}else video.pause()});
    frame.append(video,toggle);return frame;
  }
  const image=document.createElement('img');image.className='portfolio-image';image.src=source;image.alt=title;image.loading=(key.startsWith('jewelry|')||key==='fashion|HERO / Model + Outfit')?'eager':'lazy';image.fetchPriority=key.startsWith('jewelry|')||key==='fashion|HERO / Model + Outfit'?'high':'auto';image.decoding=key.startsWith('jewelry|')?'sync':'async';if(key.startsWith('jewelry|'))image.decode().catch(()=>{});image.tabIndex=0;image.setAttribute('role','button');image.setAttribute('aria-label',`${title} — open full-size image`);image.addEventListener('click',()=>openImage(image));image.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();const slide=image.closest('.slide');if(slide&&!slide.classList.contains('is-active'))slide.click();else openImage(image)}});return image;
}
const carousels=[];
document.querySelectorAll('.project').forEach(project=>{
  const id=project.dataset.project, carousel=project.querySelector('.carousel'),track=project.querySelector('.carousel-track'),progress=project.querySelector('.progress');
  const slides=projectData[id];let active=0;const slideElements=[];
  slides.forEach(([label,kind,bg],index)=>{
    const slide=document.createElement('div');slide.className='slide';slide.dataset.label=label;slide.dataset.slideIndex=String(index+1);slide.dataset.slideCount=String(slides.length);slide.setAttribute('role','group');slide.setAttribute('aria-roledescription','slide');slide.setAttribute('aria-label',`${index+1} ${currentLanguage==='uk'?'із':'of'} ${slides.length}: ${localizedSlideLabel(id,label,currentLanguage)}`);const media=makeMedia(localizedSlideLabel(id,label,currentLanguage),kind,bg,`${id}|${label}`);slide.append(media);slide.addEventListener('click',event=>{if(index!==active){event.preventDefault();event.stopImmediatePropagation();show(index)}},true);track.append(slide);if((id==='fashion'||id==='jewelry')&&media instanceof HTMLImageElement){const setRatio=()=>{if(media.naturalWidth&&media.naturalHeight)slide.style.aspectRatio=`${media.naturalWidth} / ${media.naturalHeight}`};if(media.complete)setRatio();else media.addEventListener('load',()=>{setRatio();if(id==='jewelry')requestAnimationFrame(()=>positionTrack(active+1,false))},{once:true})}slideElements.push(slide);
    const dot=document.createElement('button');dot.type='button';dot.dataset.slideIndex=String(index+1);dot.dataset.label=label;dot.setAttribute('aria-label',`${currentLanguage==='uk'?'Перейти до слайда':'Go to slide'} ${index+1}: ${localizedSlideLabel(id,label,currentLanguage)}`);dot.innerHTML='<span></span>';dot.addEventListener('click',()=>show(index));progress.append(dot);
  });
  const dots=[...progress.querySelectorAll('button')];
  const isJewelry=id==='jewelry';
  let trackPosition=1,loopTarget=null,headClone=null,tailClone=null;
  if(isJewelry&&slideElements.length>1){
    headClone=slideElements[slideElements.length-1].cloneNode(true);
    tailClone=slideElements[0].cloneNode(true);
    [headClone,tailClone].forEach(clone=>{clone.classList.add('is-loop-clone');clone.setAttribute('aria-hidden','true');clone.querySelectorAll('button,[tabindex]').forEach(el=>el.setAttribute('tabindex','-1'));clone.querySelectorAll('video').forEach(video=>{video.pause();video.preload='none'});clone.querySelector('img')?.decode().catch(()=>{})});
    track.prepend(headClone);track.append(tailClone);
  }
  function updateActive(){
    slideElements.forEach((el,i)=>{
      let d=(i-active+slides.length)%slides.length;if(d>slides.length/2)d-=slides.length;
      const wrapped=Math.abs(d)>1;el.classList.toggle('is-active',i===active);el.dataset.offset=wrapped?'far':String(d);el.setAttribute('aria-hidden',String(wrapped));
      if(i!==active)el.querySelector('video')?.pause()
    });
    dots.forEach((dot,i)=>{if(i===active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
    headClone?.classList.toggle('is-loop-clone-active',loopTarget==='head');
    tailClone?.classList.toggle('is-loop-clone-active',loopTarget==='tail');
  }
  function positionTrack(position,animate=true){
    trackPosition=position;track.style.transition=animate?'':'none';
    const target=track.children[position];if(!target)return;
    const shift=carousel.clientWidth/2-(target.offsetLeft+target.offsetWidth/2);
    track.style.transform=`translate3d(${shift}px,0,0)`;
    if(!animate){track.getBoundingClientRect();track.style.transition=''}
  }
  function show(index,animate=true){
    const previous=active,next=(index+slides.length)%slides.length;
    if(isJewelry&&slideElements.length>1){
      const forward=(next===0&&(index===slides.length||previous===slides.length-1));
      const backward=(next===slides.length-1&&(index===-1||previous===0));
      loopTarget=forward?'tail':backward?'head':null;
      active=next;updateActive();
      positionTrack(forward?slides.length+1:backward?0:next+1,animate);
      return;
    }
    active=next;updateActive();
  }
  if(isJewelry&&slideElements.length>1){
    track.addEventListener('transitionend',event=>{
      if(event.target!==track||event.propertyName!=='transform')return;
      if(trackPosition===0){positionTrack(slides.length,false);loopTarget=null;updateActive()}
      else if(trackPosition===slides.length+1){positionTrack(1,false);loopTarget=null;updateActive()}
    });
    window.addEventListener('resize',()=>positionTrack(active+1,false));
  }
  project.querySelector('.prev').addEventListener('click',()=>show(active-1));project.querySelector('.next').addEventListener('click',()=>show(active+1));
  carousel.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();show(active-1)}if(event.key==='ArrowRight'){event.preventDefault();show(active+1)}});
  let startX=0,startY=0;carousel.addEventListener('pointerdown',event=>{if(event.target.closest('button'))return;startX=event.clientX;startY=event.clientY});carousel.addEventListener('pointerup',event=>{if(!startX)return;const dx=event.clientX-startX,dy=event.clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)show(active+(dx<0?1:-1));startX=0;startY=0});
  show(0,false);carousels.push({show});
});
const gallery=document.querySelector('#exploration-groups');
explorationData.forEach((group,index)=>{
  const section=document.createElement('section');section.className='explore-group';section.dataset.group=group.id;section.setAttribute('aria-labelledby',`group-${group.id}`);
  const head=document.createElement('header');head.className='group-head';const h=document.createElement('h3');h.id=`group-${group.id}`;h.innerHTML=group.title[currentLanguage].replace(/&/g,'<span class="ampersand">&amp;</span>');const desc=document.createElement('p');desc.textContent=group.description.uk;head.append(h,desc);
  const grid=document.createElement('div');grid.className='work-grid';grid.dataset.layout=group.layout;
  group.items.forEach(([title,kind],itemIndex)=>{const item=document.createElement('div');item.className=`work-item${kind==='VIDEO'?' video-work':''}`;item.dataset.title=title;const palette=['var(--yellow)','var(--pink)','var(--turquoise)','var(--coral)'];item.append(makeMedia(localizedWorkLabel(title,currentLanguage),kind,palette[itemIndex%palette.length],`gallery:${group.id}|${title}`));grid.append(item)});
  section.append(head,grid);gallery.append(section);
});
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets=document.querySelectorAll('.project,.explore-group');
if('IntersectionObserver' in window&&!reduceMotion){
  revealTargets.forEach(el=>el.classList.add('scroll-reveal'));
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');revealObserver.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -5% 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}
setLanguage(languageFromPath());
