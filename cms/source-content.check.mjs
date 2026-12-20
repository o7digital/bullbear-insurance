import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { parseHTML } from 'linkedom';
import { forms } from './forms.mjs';
const data=JSON.parse(await readFile('src/data/original-content.json','utf8'));
const services=JSON.parse(await readFile('src/data/services.json','utf8'));
const audit=JSON.parse(await readFile('docs/source/content-2026-11-10/migration-audit.json','utf8'));
let snapshot;
try{snapshot=JSON.parse(gunzipSync(await readFile('docs/source/content-2026-11-10/pages.json.gz')));}catch{snapshot=JSON.parse(await readFile('docs/source/content-2026-11-10/pages.json','utf8'));}
const compact=value=>value.normalize('NFC').replace(/\s+/g,'');
const output=async path=>parseHTML(await readFile('dist'+(path==='/'?'/index.html':path+'index.html'),'utf8')).document;

test('the source archive retains every migrated block, including content rewritten for the guides',async()=>{
 let verified=0;
 for(const page of audit.pages){
  const document=await output(page.path);
  const archive=compact(JSON.stringify([data.pages[page.path],data.shared]));
  for(const record of page.widgets){assert.ok(['retained','mapped','duplicate','decorative','excluded-theme'].includes(record.status),page.path+' '+record.id);
   if(record.status!=='retained')continue;
   for(const text of record.texts||[]){
    assert.ok(archive.includes(compact(text)),`${page.path} #${record.id}: ${text}`);
    if (page.path === '/reclutamiento/') assert.ok(compact(document.querySelector('main').textContent).includes(compact(text)));
    verified++;
   }
  }
 }
 assert.ok(verified>400,`Only ${verified} source blocks were checked.`);
});

test('original articles and privacy paragraphs are complete, without shortening',async()=>{
 for(const page of snapshot.filter(page=>page.path.includes('protege-a-tus-')||page.path.includes('todo-lo-que-')||page.path==='/aviso-de-privacidad/')){
  const source=parseHTML(page.html).document;
  const container=page.path==='/aviso-de-privacidad/'?source.querySelector('[data-id="c942cdb"]'):source.querySelector('.entry-content');assert.ok(container,page.path);
  const target=compact((await output(page.path)).querySelector('main').textContent);
  const paragraphs=[...container.querySelectorAll('p,li')].filter(el=>!el.parentElement.closest('p,li')).map(el=>el.textContent.trim()).filter(Boolean);
  assert.ok(paragraphs.length>10,page.path);
  for(const text of paragraphs)assert.ok(target.includes(compact(text)),`${page.path}: ${text}`);
 }
});

test('source files keep their checksums and the new page images resolve to local files',async()=>{
 for(const asset of data.assets){const bytes=await readFile('public'+asset.path);assert.equal(bytes.length,asset.bytes,asset.path);assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,asset.path);}
 for(const path of Object.keys(data.pages)){
  const document=await output(path);
  for(const image of document.querySelectorAll('img')){
   const files=[image.getAttribute('src'),...(image.getAttribute('srcset')||'').split(',').filter(Boolean).map(item=>item.trim().split(' ')[0])];
   for(const file of files){
    assert.ok(file.startsWith('/assets/'),file);
    const bytes=await readFile('dist'+file);
    assert.ok(bytes.length>0,file);
    if(file.endsWith('.webp'))assert.equal(bytes.subarray(8,12).toString(),'WEBP',file);
   }
  }
  if(path.startsWith('/service/')){
   const cover=data.pages[path].widgets.find(w=>w.id==='37617846').images[0].src;
   const fingerprint=cover.split('/').pop().split('-')[0];
   assert.ok(document.querySelector('.page-cover img').getAttribute('src').includes(fingerprint),path);
  }
 }
 assert.equal(data.assets.filter(asset=>asset.kind==='document').length,2);
});

test('homepage preserves the approved Atelier hero and adds the source themes without dropping their content',async()=>{
 const source=parseHTML(snapshot.find(page=>page.path==='/').html).document,target=await output('/');
 assert.equal(target.querySelector('h1').innerHTML,'Lo que importa<br>no se deja<br><em>al azar.</em>');
 assert.equal(target.querySelector('#hero-subtitle').textContent,'Asesoría en seguros para proteger lo que has construido y todo lo que viene.');
 assert.equal(target.querySelector('[data-hero-image="0"]').getAttribute('src'),'/assets/architecture-hero.webp');
 assert.ok(!target.querySelector('[data-hero-image="0"]').hasAttribute('hidden'));
 assert.equal(target.querySelectorAll('[data-hero-control]').length,4);
 const meaningfulSlides=[...source.querySelectorAll('sr7-slide')].filter(slide=>slide.querySelector('sr7-txt'));
 for(const [index,slide]of meaningfulSlides.entries()){
  const bank=target.querySelector(`[data-hero-slide="${index+1}"]`),text=slide.querySelectorAll('sr7-txt');
  assert.equal(compact(bank.querySelector('[data-slide-title]').textContent),compact(text[1].textContent));
  assert.equal(compact(bank.querySelector('[data-slide-subtitle]').textContent),compact(text[0].textContent));
 }
 assert.equal(target.querySelectorAll('.hero-bottom a').length,4);
 assert.equal(target.querySelectorAll('.spotlight article').length,3);
 assert.equal(target.querySelectorAll('.reading-list article').length,2);
 assert.equal(target.querySelectorAll('.faq-item').length,3);
});

test('the directory presents all services once and every guide has a valid quote destination in six languages',async()=>{
 const quoteForms=Object.values(forms);
 const details=new Set();
 for(const prefix of ['','/en','/fr','/it','/de','/ru']){
  const home=await output(prefix+'/');
  const paths=services.map(service=>prefix+'/service/'+service.slug+'/');
  const links=[...home.querySelectorAll('.finder-results a')].map(a=>a.getAttribute('href'));
  assert.deepEqual(links.sort(),[...paths].sort());
  for(const [index,path] of paths.entries()){
   const page=await output(path), service=services[index];
   const topics=[...page.querySelectorAll('.topics li')];
   assert.equal(topics.length,service.topics.length,path);
   if(!prefix){
    assert.equal(page.querySelector('h1').textContent,service.title);
    for(const [i,topic] of topics.entries())assert.ok(topic.textContent.includes(service.topics[i]),path);
    details.add(page.querySelector('.guide-topics > p:nth-of-type(2)').textContent);
   }
   const related=[...page.querySelectorAll('.guide-related .catalogue a')].map(a=>a.getAttribute('href'));
   assert.ok(related.length>=2&&related.length<=3&&related.every(href=>href!==path&&paths.includes(href)));
   assert.equal(new Set(related).size,related.length);
   const buttons=[...page.querySelectorAll('main .button')];
   assert.equal(buttons.length,2);
   assert.equal(buttons[0].getAttribute('href'),buttons[1].getAttribute('href'));
   for(const link of [...buttons,...page.querySelectorAll('.topics a')]){
    const url=new URL(link.getAttribute('href'),'https://example.org');
    const form=quoteForms.find(form=>prefix+(prefix&&form.path==='/contacto/'?'/contact/':form.path)===url.pathname);
    assert.ok(form,url.pathname);
    if(url.search)assert.ok(form.choices.some(c=>c.value===url.searchParams.get('tipo')),url.href);
   }
   assert.ok(!page.querySelector('main').textContent.includes('D&D&O'));
  }
 }
 assert.equal(details.size,services.length);
});

test('original form choices and required contact fields are restored for every legacy route',async()=>{
 for(const [variant,config]of Object.entries(forms)){
  const page=snapshot.find(page=>page.path===config.path),source=parseHTML(page.html).document,target=await output(config.path);
  const choices=[...source.querySelectorAll('input[type="radio"]')].map(input=>input.getAttribute('value'));
  assert.deepEqual(config.choices.map(choice=>choice.label),choices,variant);
  for(const id of ['name','last-name','email'])assert.ok(target.querySelector('#'+id)?.hasAttribute('required'),variant+' '+id);
  assert.ok(target.querySelector('#phone'),variant+' phone');
  assert.equal(Boolean(target.querySelector('#message')),config.message,variant+' message');
 }
});

test('all six language versions keep their PDF links on the shared static document paths',async()=>{
 for(const locale of ['','en/','fr/','it/','de/','ru/']){
  for(const path of [locale?(locale+'about/'):'sobre-nosotros/',locale?(locale+'service/protector-de-capital-privado/'):'service/protector-de-capital-privado/']){
   const document=await output('/'+path);const links=[...document.querySelectorAll('a[download]')];assert.ok(links.length,path);
   for(const anchor of links){const href=anchor.getAttribute('href');assert.ok(href.startsWith('/documents/'),path+' '+href);assert.ok((await readFile('dist'+href)).subarray(0,5).equals(Buffer.from('%PDF-')));}
  }
 }
});
