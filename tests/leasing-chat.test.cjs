'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {newState,choose,interpret,inquiryUrl,welcome}=require('../assets/leasing-chat');
const unwrap=href=>new URL(href,'https://preview.example/');
const id=(data,key)=>data.options.find(option=>option[0]===key);
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'../assets/leasing-chat.js'),'utf8');

test('intro gives topic suggestions without requesting personal information',()=>{
  const intro=welcome('');
  assert.equal(intro.options.length,7);
  for(const name of ['compare','availability','tour','layouts','prices','basics','location']) assert.ok(id(intro,name));
});
test('tour guides property and bedroom selection, then links to the prefillable inquiry',()=>{
  const s=newState();
  assert.match(choose(s,'tour').text,/by appointment/);
  assert.ok(id(choose(s,'property-summer'),'beds-3'));
  const handoff=choose(s,'beds-3'), dest=unwrap(handoff.links[0].href);
  assert.equal(dest.pathname,'/contact.html');
  assert.equal(dest.hash,'#inquiry-form');
  assert.deepEqual(Object.fromEntries(dest.searchParams),{property:'Summerhill',bedrooms:'3',intent:'tour'});
  assert.match(handoff.text,/doesn’t schedule a visit/);
  assert.match(handoff.text,/Nothing has been sent/);
});
test('text maps straightforward availability, rent, location, layouts and virtual tour',()=>{
  const s=newState();
  const room=interpret(s,'Is there a two-bedroom at Plaza East available for August?');
  assert.match(room.text,/doesn’t have live availability/);
  assert.equal(unwrap(room.links[0].href).searchParams.get('bedrooms'),'2');
  assert.match(interpret(s,'how much is rent?').text,/doesn’t quote prices/);
  assert.match(interpret(s,'How close to Cornell?').text,/222 Summerhill Drive/);
  assert.ok(interpret(s,'floor plans').links.every(l=>l.href.endsWith('#floorplans')));
  assert.match(interpret(s,'Where are the 3D tours?').links[0].href,/#virtual-tours$/);
});
test('four bedroom mismatch is explicit and only appropriate property proceeds',()=>{
  const s=newState();
  const mismatch=interpret(s,'I want to tour a 4 bedroom at Summerhill');
  assert.match(mismatch.text,/2 or 3 bedrooms/);
  assert.ok(id(mismatch,'plaza-four'));
  assert.equal(mismatch.links.length,0);
  const plaza=choose(s,'plaza-four');
  assert.match(plaza.text,/confirm the published four-bedroom layout/);
  assert.equal(unwrap(plaza.links[0].href).searchParams.get('property'),'Plaza East');
  assert.equal(unwrap(inquiryUrl('Summerhill','4','tour')).searchParams.has('bedrooms'),false);
});
test('guided free text can choose Either and flexible bedrooms',()=>{
  const s=newState();
  interpret(s,'I am looking to book an apartment');
  interpret(s,'either');
  const handoff=interpret(s,'not sure');
  const url=unwrap(handoff.links[0].href);
  assert.equal(url.searchParams.get('property'),'Either');
  assert.equal(url.searchParams.has('bedrooms'),false);
  assert.equal(url.searchParams.get('intent'),'leasing');
});
test('verified leasing basics answer specifically and route unit terms to leasing',()=>{
  const basics=choose(newState(),'basics');
  for(const theme of ['pets','terms','internet','furnished','sublet']) assert.ok(id(basics,theme));
  assert.match(interpret(newState(),'Do you allow pets and dogs?').text,/Pets are permitted with conditions/);
  assert.match(interpret(newState(),'How long are leases?').text,/typically one year/);
  assert.match(interpret(newState(),'Does cable come with rent?').text,/Spectrum internet and cable are listed/);
  assert.match(interpret(newState(),'Is the apartment furnished?').text,/generally unfurnished/);
  assert.match(interpret(newState(),'Can I sublet the apartment?').text,/management and from your roommates, if applicable/);
});
test('unknowns and unconfirmed policies are routed to leasing rather than guessed',()=>{
  assert.match(interpret(newState(),'What do utilities cost?').text,/Rent and fees/);
  const unknown=interpret(newState(),'<img src=x onerror=oops> Does the building have a swimming pool?');
  assert.match(unknown.text,/don’t have a confirmed answer/);
  assert.ok(unknown.links.some(l=>l.href==='mailto:rentals@ithacahome.com'));
});
test('only allowlisted handoff preferences can enter the query',()=>{
  const built=unwrap(inquiryUrl('https://bad.example','123456','untrusted'));
  assert.equal(built.pathname,'/contact.html');
  assert.equal(built.search,'');
  assert.doesNotMatch(source,/\b(?:fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|innerHTML)\b/);
});

const {createGuide,languageOf}=require('../assets/leasing-chat');
const samples={
  es:{label:'Solicitar una visita',tour:'¿Puedo visitar Plaza East y ver un apartamento de tres dormitorios?',who:'No se ha enviado nada',layout:'¿Dónde están los planos?',pet:'¿Se admiten mascotas?',petsAnswer:'Se admiten mascotas con condiciones',sublet:'¿Puedo subarrendar?',subletAnswer:'aprobación de la administración',flexible:'sin preferencia'},
  fr:{label:'Demander une visite',tour:'Puis-je visiter un appartement de trois chambres à Plaza East ?',who:'Rien n’a été envoyé',layout:'Où sont les plans ?',pet:'Puis-je avoir un animal ?',petsAnswer:'acceptés sous certaines conditions',sublet:'Puis-je sous-louer ?',subletAnswer:'accord de la gestion',flexible:'aucune préférence'},
  pt:{label:'Solicitar uma visita',tour:'Posso visitar uma casa de três quartos em Plaza East?',who:'Nada foi enviado',layout:'Onde estão as plantas?',pet:'Posso levar meu cachorro?',petsAnswer:'permitidos sob certas condições',sublet:'Posso sublocar a casa?',subletAnswer:'aprovação da administração',flexible:'não sei'},
  zh:{label:'预约看房',tour:'我想预约Plaza East三居室看房',who:'尚未发送任何信息',layout:'有哪些户型图？',pet:'可以养猫吗？',petsAnswer:'可以养宠物，但有条件',sublet:'可以转租吗？',subletAnswer:'管理方批准',flexible:'没有偏好'}
};
test('correctly resolves localized language tags',()=>{
 for(const [tag,key] of Object.entries({'en-US':'en','es-MX':'es','fr-CA':'fr','pt-BR':'pt','zh-Hans':'zh','xx':'en'})) assert.equal(languageOf(tag),key);
});
for(const [key,s] of Object.entries(samples)) test(key+' localized suggestions, guided tour, typed facts and destinations',()=>{
  const g=createGuide(key);
  assert.equal(id(g.welcome(''),'tour')[1],s.label);
  assert.ok(g.welcome('').options.every(([key,label])=>label!==id(welcome(''),key)[1]));
  const guided=g.newState();
  g.choose(guided,'tour');
  g.choose(guided,'property-either');
  const selected=g.interpret(guided,s.flexible);
  assert.equal(unwrap(selected.links[0].href).pathname,'/'+key+'.html');
  assert.equal(unwrap(selected.links[0].href).searchParams.get('property'),'Either');
  assert.match(selected.text,new RegExp(s.who));
  const text=g.interpret(g.newState(),s.tour),url=unwrap(text.links[0].href);
  assert.equal(url.pathname,'/'+key+'.html');
  assert.equal(url.hash,'#inquiry-form');
  assert.deepEqual(Object.fromEntries(url.searchParams),{property:'Plaza East',bedrooms:'3',intent:'tour'});
  assert.match(text.text,new RegExp(s.who));
  assert.ok(g.interpret(g.newState(),s.layout).links.every(link=>link.href.endsWith(key+'.html#layouts')));
  assert.ok(g.interpret(g.newState(),s.pet).text.includes(s.petsAnswer));
  assert.ok(g.interpret(g.newState(),s.sublet).text.includes(s.subletAnswer));
  assert.ok(g.choose(g.newState(),'compare').links.some(link=>link.href.endsWith(key+'.html#plaza-east')));
  assert.ok(g.choose(g.newState(),'compare').links.some(link=>link.href.endsWith(key+'.html#summerhill')));
  assert.ok(g.choose(g.newState(),'location').links.some(link=>link.href.endsWith(key+'.html#neighborhood')));
  assert.ok(g.choose(g.newState(),'basics').options.every(([topic,label])=>id(choose(newState(),'basics'),topic)[1]!==label));
});

test('a specific media question in every language keeps the correct floor plan and baths',()=>{
 const inputs={
   en:'Show me photos of the Summerhill 3-bedroom 2.5-bath',
   es:'Fotos de Summerhill 3 dormitorios 2,5 baños',
   fr:'Photos à Summerhill 3 chambres 2,5 salles de bain',
   pt:'Fotos de Summerhill 3 quartos 2,5 banheiros',
   zh:'请问 Summerhill 三室 2.5 卫生间有照片或 3D 看房吗？'
 };
 for(const [lang,input] of Object.entries(inputs)){
   const g=createGuide(lang), answer=g.interpret(g.newState(),input);
   assert.equal(answer.links.length,3,lang);
   assert.match(answer.links[0].href,/#summer-3-25$/);
   assert.equal(answer.links[1].href,'https://my.matterport.com/show/?m=4J8H72Tqgez');
   assert.equal(unwrap(answer.links[2].href).searchParams.get('layout'),'townhouse-2.5');
   assert.equal(unwrap(answer.links[2].href).searchParams.get('intent'),'photos');
 }
});
test('a layout without a verified model does not borrow a different model',()=>{
 const r=interpret(newState(),'Can I see photos of the Summerhill 3-bedroom 2-bath?');
 assert.equal(r.links.length,2);
 assert.match(r.links[0].href,/#summer-3-2$/);
 assert.ok(r.links.every(link=>!link.href.includes('matterport')));
});
