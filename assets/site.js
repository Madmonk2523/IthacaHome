(()=>{'use strict';document.documentElement.classList.add('has-js');
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=$('#header'),progress=$('.reading-progress');
const scrollTick=()=>{const y=window.scrollY;header?.classList.toggle('is-condensed',y>48);if(progress){const total=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${total?Math.min(1,y/total):0})`}};
window.addEventListener('scroll',scrollTick,{passive:true});scrollTick();
const toggle=$('.ih-toggle'),menu=$('#ih-nav'),language=$('.ih-header .language-menu');
if(toggle&&menu){
 const narrow=window.matchMedia('(max-width: 1023px)');
 const isOpen=()=>toggle.getAttribute('aria-expanded')==='true';
 const setMenu=(open,returnFocus=false)=>{
  toggle.setAttribute('aria-expanded',String(open));
  menu.hidden=narrow.matches&&!open;
  if(returnFocus)toggle.focus({preventScroll:true});
 };
 const sync=()=>{toggle.hidden=!narrow.matches;setMenu(false);};
 sync();narrow.addEventListener('change',sync);
 toggle.addEventListener('click',()=>{if(language?.open)language.open=false;setMenu(!isOpen());});
 language?.addEventListener('toggle',()=>{if(language.open&&isOpen())setMenu(false);});
 menu.addEventListener('click',e=>{const link=e.target.closest('a');if(!link||!narrow.matches)return;
  const url=new URL(link.href);
  const samePage=url.origin===location.origin&&url.pathname===location.pathname&&url.search===location.search;
  setMenu(false,samePage);
 });
 document.addEventListener('click',e=>{
  if(isOpen()&&!header?.contains(e.target))setMenu(false);
  if(language?.open&&!language.contains(e.target))language.open=false;
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(language?.open){language.open=false;language.querySelector('summary')?.focus();}
  else if(isOpen())setMenu(false,true);
 });
}
if('IntersectionObserver' in window&&!reduce){const ob=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');ob.unobserve(entry.target)}}),{threshold:.09,rootMargin:'0px 0px -25px 0px'});$$('.reveal').forEach(el=>ob.observe(el))}else{$$('.reveal').forEach(el=>el.classList.add('visible'))}
// Just a small amount of parallax on the large hero image. No motion on touch devices.
const heroImg=$('.hero-picture .hero-photo');if(heroImg&&!reduce&&window.matchMedia('(hover:hover) and (min-width: 900px)').matches){let ticking=false;window.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const rect=heroImg.parentElement.getBoundingClientRect();const offset=Math.max(-30,Math.min(30,-rect.top*.04));heroImg.style.transform=`translateY(${offset}px) scale(1.06)`;ticking=false})},{passive:true})}
const finderFilters=$('.finder-filters');
if(finderFilters){
 const buttons=$$('[data-plan-filter]',finderFilters),rows=$$('[data-plan-beds]'),status=$('.finder-status');
 const showPlans=key=>{let n=0;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.planFilter===key)));rows.forEach(row=>{row.hidden=key!=='all'&&row.dataset.planBeds!==key;if(!row.hidden)n++});status.textContent=status.dataset.label?n+' '+status.dataset.label:n+' '+(n===1?'layout':'layouts')+(key==='all'?'':' · '+key+' bedrooms');};
 finderFilters.hidden=false;buttons.forEach(b=>b.addEventListener('click',()=>showPlans(b.dataset.planFilter)));showPlans('all');
}
const chips=$$('.filter-chip');const floors=$$('.floor-row');
function filterFloors(val){chips.forEach(b=>{let active=b.dataset.filter===val;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))});floors.forEach(r=>r.hidden=val!=='all'&&r.dataset.beds!==val)}
chips.forEach(chip=>chip.addEventListener('click',()=>filterFloors(chip.dataset.filter)));
const plansDialog=$('.plan-viewer');
let lastPlanLink;
$$('[data-plan-image]').forEach(link=>link.addEventListener('click',e=>{
 if(!plansDialog?.showModal || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return;
 e.preventDefault();lastPlanLink=link;
 const title=link.dataset.planTitle;
 $('#plan-viewer-title').textContent=title;
 const drawing=$('img',plansDialog);drawing.alt=title+' · '+(plansDialog.dataset.drawingLabel||'reference floor-plan drawing');drawing.src=link.href;
 $('.plan-full-image',plansDialog).href=link.href;
 plansDialog.showModal();
}));
plansDialog?.addEventListener('close',()=>lastPlanLink?.focus());
const gallery=$('[data-gallery]'),more=$('.gallery-more'),dialog=$('#lightbox');let items=[],pos=0,lastFocus=null;
function allVisible(){return $$('.gallery-item:not([hidden])',gallery)}
more?.addEventListener('click',()=>{const expanded=more.getAttribute('aria-expanded')==='true';$$('.gallery-item[data-hidden]',gallery).forEach(e=>e.hidden=expanded);more.setAttribute('aria-expanded',String(!expanded));more.textContent=expanded?'View all photographs':'Show fewer photographs'});
if(gallery&&more){$$('.gallery-item[data-hidden]',gallery).forEach(el=>el.hidden=true)}
function renderImg(){let item=items[pos];if(!item)return;let im=$('img',item);$('#lightbox-img').src=im.currentSrc||im.src;$('#lightbox-img').alt=im.alt;$('#lightbox-caption').textContent=item.dataset.caption||im.alt;$('#lightbox-count').textContent=`${String(pos+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`}
function openPhoto(item){items=$$('.gallery-item',gallery).filter(el=>!el.querySelector('img')?.classList.contains('image-error'));pos=items.indexOf(item);if(pos<0)return;lastFocus=document.activeElement;renderImg();if(dialog?.showModal){dialog.showModal();document.body.classList.add('locked')}else{dialog?.setAttribute('open','');document.body.classList.add('locked')}}
function closePhoto(){dialog?.close?.();dialog?.removeAttribute('open');document.body.classList.remove('locked');lastFocus?.focus?.()}
gallery?.addEventListener('click',e=>{const item=e.target.closest('.gallery-item');if(item)openPhoto(item)});
$('.lightbox-close')?.addEventListener('click',closePhoto);$('.lightbox-prev')?.addEventListener('click',()=>{pos=(pos-1+items.length)%items.length;renderImg()});$('.lightbox-next')?.addEventListener('click',()=>{pos=(pos+1)%items.length;renderImg()});
dialog?.addEventListener('click',e=>{if(e.target===dialog)closePhoto()});dialog?.addEventListener('close',()=>{document.body.classList.remove('locked');lastFocus?.focus?.()});
document.addEventListener('keydown',e=>{if(!dialog?.open)return;if(e.key==='ArrowLeft'){pos=(pos-1+items.length)%items.length;renderImg()}if(e.key==='ArrowRight'){pos=(pos+1)%items.length;renderImg()}});
// Hide missing galleries rather than substituting a repeated photograph.
$$('.gallery-item img').forEach(im=>im.addEventListener('error',()=>{im.classList.add('image-error');im.parentElement.hidden=true}));
// Keep only property, bedrooms, layout and intent when switching languages.
const form=$('#inquiry-form');
const query=new URLSearchParams(location.search);
const inquiryStarts={
 tour:'I’d like to arrange a tour. Could you share available times and how to plan a visit?',
 availability:'Could you tell me what homes are available for my preferred move-in month?',
 prices:'Could you confirm the current rent, any fees, and which utilities are included?',
 leasing:'Could you explain the application process and next steps for renting?'
};
const layouts={
 'Plaza East':{'2':['apartment-2','townhouse-2.5'],'3':['apartment-3','townhouse-3.5'],'4':['residence-4.5']},
 Summerhill:{'2':['townhouse-1.5','townhouse-2.5'],'3':['townhouse-2','townhouse-2.5','townhouse-3.5']}
};
const requestedProperty=query.get('property')==='SummerHill'?'Summerhill':query.get('property');
const selectedProperty=['Plaza East','Summerhill','Either'].includes(requestedProperty)?requestedProperty:'';
const requestedBed=query.get('bedrooms');
const selectedBed=['2','3','4'].includes(requestedBed) && !(selectedProperty==='Summerhill'&&requestedBed==='4')?requestedBed:'';
const selectedLayout=layouts[selectedProperty]?.[selectedBed]?.includes(query.get('layout'))?query.get('layout'):'';
const intent=query.get('intent');
const selectedIntent=intent==='photos'||Object.hasOwn(inquiryStarts,intent)?intent:'';
const baseHash=location.hash;
const languageLinks=$$('.ih-header .language-menu a[hreflang]');
const pageName=location.pathname.split('/').pop();
const isInquiryPage=pageName==='contact.html'||baseHash==='#inquiry-form'||Boolean(form&&(selectedProperty||selectedBed||selectedIntent));
const replaceLocaleLinks=(property=selectedProperty,bed=selectedBed,layout=selectedLayout,inquiry=isInquiryPage,keepIntent=true)=>{
 languageLinks.forEach(link=>{
  const english=link.hreflang==='en',target=new URL(link.dataset.localeBase||link.href);
  if(!link.dataset.localeBase)link.dataset.localeBase=target.href;
  if(inquiry){
   if(english)target.pathname=target.pathname.replace(/[^/]*$/,'contact.html');
   if(property)target.searchParams.set('property',property);
   if(bed)target.searchParams.set('bedrooms',bed);
   if(layout)target.searchParams.set('layout',layout);
   if(keepIntent&&selectedIntent)target.searchParams.set('intent',selectedIntent);
   target.hash='inquiry-form';
  }else{
   const pageSections={'plaza-east.html':'#plaza-east','summerhill.html':'#summerhill','neighborhood.html':'#neighborhood','privacy.html':'#privacy'};
   if(english&&['#plaza-east','#summerhill','#neighborhood','#privacy'].includes(baseHash))target.pathname=target.pathname.replace(/[^/]*$/,baseHash.slice(1)+'.html');
   else if(!english&&pageSections[pageName])target.hash=pageSections[pageName];
   else if(['#layouts','#floorplans'].includes(baseHash))target.hash=english?'floorplans':'layouts';
   else if(['#faq','#virtual-tours'].includes(baseHash))target.hash=baseHash;
  }
  link.href=target.href;
 });
};
replaceLocaleLinks();
if(form){
 const {property,bedrooms,message}=form.elements,feedback=$('#form-feedback'),submit=$('.form-submit');
 if(selectedProperty)property.value=selectedProperty;
 if(selectedBed)bedrooms.value=selectedBed;
 let authored=Boolean(message.value),allowPrefill=true;
 const syncBedrooms=()=>{
  const four=bedrooms.querySelector('option[value="4"]');four.disabled=property.value==='Summerhill';
  if(four.disabled&&bedrooms.value==='4')bedrooms.value='';
 };
 const syncInquiry=(editing=false)=>{
  syncBedrooms();
  const matchingLayout=allowPrefill&&property.value===selectedProperty&&bedrooms.value===selectedBed?selectedLayout:'';
  if(!authored){
   let prefill='';
   if(matchingLayout){
    const [kind,baths]=matchingLayout.split('-');
    const template=selectedIntent==='photos'?form.dataset.prefillPhotosLayout:form.dataset.prefillLayout;
    prefill=template?template.replace('{bed}',selectedBed).replace('{bath}',baths):'I’m interested in the '+selectedBed+'-bedroom, '+baths+'-bath '+kind+'. Could you share current rent and availability?';
   }else if(allowPrefill&&Object.hasOwn(inquiryStarts,selectedIntent)){
    prefill=form.dataset['prefill'+selectedIntent[0].toUpperCase()+selectedIntent.slice(1)]||inquiryStarts[selectedIntent];
   }
   message.value=prefill;
  }
  replaceLocaleLinks(property.value,bedrooms.value,matchingLayout,isInquiryPage||editing,allowPrefill&&(selectedIntent!=='photos'||Boolean(matchingLayout)));
 };
 message.addEventListener('input',()=>{authored=true;});
 property.addEventListener('change',()=>syncInquiry(true));
 bedrooms.addEventListener('change',()=>syncInquiry(true));
 syncInquiry();
form.addEventListener('submit',async e=>{e.preventDefault();feedback.classList.remove('success');feedback.textContent='';if(location.protocol==='file:'){feedback.textContent=form.dataset.offline||'This offline preview cannot send an inquiry. Please use the leasing email above.';return}if(!form.checkValidity()){form.reportValidity();return}const data=Object.fromEntries(new FormData(form));submit.disabled=true;submit.textContent=form.dataset.sending||'Sending…';try{const response=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await response.json().catch(()=>({}));if(!response.ok||result?.ok!==true)throw Error(result?.error||'We could not send your message. Please email rentals@ithacahome.com instead.');feedback.classList.add('success');feedback.textContent=form.dataset.sent||'Your message has been sent. The leasing team will follow up by email.';form.reset();authored=false;allowPrefill=false;syncInquiry()}catch(err){feedback.textContent=form.dataset.failed||err.message||'Unable to send. Please email rentals@ithacahome.com instead.'}finally{submit.disabled=false;submit.textContent=form.dataset.send||'Send leasing inquiry'}})}
$('#year')&&($('#year').textContent=new Date().getFullYear());
})();
