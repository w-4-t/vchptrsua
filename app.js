const $=id=>document.getElementById(id);
const dict={
 uk:{contents:'Зміст',introduction:'Вступ',conclusion:'Завершення',pages:'Сторінки',cancel:'Скасувати',home:'Бібліотека',rules:'Правила',intro:'Вступ до кампанії',chapter:'Глави',prologues:'Прологи',library:'Обери сценарій',subtitle:'Настільна гра · супровідний застосунок',start:'Розпочати',resume:'Продовжити',back:'Назад',board:'Ігрове поле',jump:'Перейти до сторінки',next:'Далі',finish:'Завершити',finished:'Завершено',restart:'Почати заново',confirm:'Скинути прогрес цього сценарію?',close:'Закрити',choose:'Обрати',page:'Сторінка',event:'Події',dialogue:'Діалоги',investigation:'Розслідування',deduction:'Остаточний висновок',guess:'Припущення',map:'Схема поля',mapMissing:'Оригінальна схема ще не імпортована. Координати нижче — технічні дані експорту, не заміна схеми.',tokens:'Координати жетонів (з експорту)',missingAssets:'Тестова версія: частина ілюстрацій і схем ще відсутня.',manual:'Виконуй перевірки й змінюй показники персонажів за ігровим столом або на віртуальній платформі. Тут обирай відповідний результат.',manualPage:'Перехід до сторінки відкриває сюжетний текст. Обирайте тільки номер, дозволений правилами поточної сцени.',resumeBoard:'Повернутися до поля',notFound:'Сторінка відсутня у цьому наборі.',offline:'Зберегти сценарії та ілюстрації офлайн',offlineDone:'Сценарії та ілюстрації збережено для роботи офлайн у цьому браузері.',offlineErr:'Не вдалося підготувати офлайн-кеш.',legal:'Неофіційний некомерційний застосунок для приватної ігрової групи. Права на гру, ілюстрації, оригінальні сценарії та світ Vampire: The Masquerade належать відповідним правовласникам FLYOS і Paradox Interactive. Не пов’язаний з ними.',ruUA:'Українська книга правил',ruEN:'English rulebook',ruDE:'Німецьку книгу правил ще не імпортовано.',save:'Прогрес зберігається у цьому браузері.',version:'Версія',continueChapter:'До глави 1',prologue:'Пролог',chapterOne:'Глава 1',campaign:'Кампанія',missing:'Ресурс відсутній',loading:'Завантаження…',bad:'Не вдалося завантажити дані.',visit:'Відвідані сторінки',firstEvent:'Перейти до E.1',selectEvent:'Обрати початкові події котерії',openingEvents:'Початкові події',openingHint:'Прочитай початкову подію для кожного персонажа котерії.',read:'Читати',noLinks:'Дотримуйся ігрових інструкцій і повернися до поля.',card:'карток',references:'Довідники',returnToReading:'Назад до читання',returnToLibrary:'Назад до бібліотеки',inventoryItem:'Предмет',inventoryPrice:'Ціна, Boons',retry:'Повторити'},
 en:{contents:'Table of contents',introduction:'Introduction',conclusion:'Conclusion',pages:'Pages',cancel:'Cancel',home:'Library',rules:'Rules',intro:'Campaign introduction',chapter:'Chapters',prologues:'Prologues',library:'Choose a scenario',subtitle:'Board game · companion application',start:'Start',resume:'Continue',back:'Back',board:'Game board',jump:'Go to page',next:'Next',finish:'Finish',finished:'Completed',restart:'Restart',confirm:'Reset progress for this scenario?',close:'Close',choose:'Choose',page:'Page',event:'Events',dialogue:'Dialogues',investigation:'Investigations',deduction:'Final deduction',guess:'Guesses',map:'Board setup',mapMissing:'Original setup image has not been imported. Coordinates below are raw export data, not a replacement for the setup.',tokens:'Token coordinates (export)',missingAssets:'Preview: some artwork and setup images are still missing.',manual:'Resolve checks and update character stats at the table or on your virtual tabletop. Select the matching outcome here.',manualPage:'A page jump reveals story content. Open only the number authorized by your current instructions.',resumeBoard:'Resume playing',notFound:'This page is not available in this deck.',offline:'Cache scenarios and artwork for offline use',offlineDone:'Scenarios and artwork cached for offline use in this browser.',offlineErr:'Unable to prepare offline cache.',legal:'Unofficial noncommercial companion for a private play group. Game, artwork, original scenarios and Vampire: The Masquerade belong to their respective rightsholders, FLYOS and Paradox Interactive. Not affiliated with them.',ruUA:'Ukrainian rulebook',ruEN:'English rulebook',ruDE:'German rulebook not imported yet.',save:'Progress is saved in this browser.',version:'Version',continueChapter:'Go to Chapter 1',prologue:'Prologue',chapterOne:'Chapter 1',campaign:'Campaign',missing:'Resource unavailable',loading:'Loading…',bad:'Could not load data.',visit:'Visited pages',firstEvent:'Go to E.1',selectEvent:'Choose opening events for your coterie',openingEvents:'Opening events',openingHint:'Read the opening event for each character in your coterie.',read:'Read',noLinks:'Follow the game instructions and return to the board.',card:'cards',references:'References',returnToReading:'Back to reading',returnToLibrary:'Back to library',inventoryItem:'Item',inventoryPrice:'Price, Boons',retry:'Retry'},
 de:{contents:'Inhaltsverzeichnis',introduction:'Einleitung',conclusion:'Schluss',pages:'Seiten',cancel:'Abbrechen',home:'Bibliothek',rules:'Regeln',intro:'Einführung in die Kampagne',chapter:'Kapitel',prologues:'Prologe',library:'Szenario auswählen',subtitle:'Brettspiel · Begleitanwendung',start:'Beginnen',resume:'Fortsetzen',back:'Zurück',board:'Spielfeld',jump:'Zu einer Seite',next:'Weiter',finish:'Abschließen',finished:'Abgeschlossen',restart:'Neu starten',confirm:'Fortschritt dieses Szenarios zurücksetzen?',close:'Schließen',choose:'Auswählen',page:'Seite',event:'Ereignisse',dialogue:'Dialoge',investigation:'Nachforschungen',deduction:'Abschließende Vermutung',guess:'Schlussfolgerungen',map:'Spielaufbau',mapMissing:'Der Original-Spielaufbau wurde noch nicht importiert. Die Koordinaten sind Rohdaten und ersetzen den Aufbauplan nicht.',tokens:'Markerkoordinaten (Export)',missingAssets:'Testversion: Einige Illustrationen und Aufbaupläne fehlen noch.',manual:'Führt Proben am Spieltisch oder auf eurer virtuellen Plattform durch und passt dort die Charakterwerte an. Wählt hier das passende Ergebnis.',manualPage:'Ein Seitensprung enthüllt den Handlungstext. Öffnet nur die Nummer, die eure aktuellen Anweisungen erlauben.',resumeBoard:'Weiterspielen',notFound:'Diese Seite ist in diesem Stapel nicht verfügbar.',offline:'Szenarien und Bilder offline speichern',offlineDone:'Szenarien und Bilder für die Offline-Nutzung in diesem Browser gespeichert.',offlineErr:'Offline-Speicherung fehlgeschlagen.',legal:'Inoffizielle, nicht kommerzielle Begleitanwendung für eine private Spielgruppe. Spiel, Bilder, Originalszenarien und Vampire: The Masquerade gehören den jeweiligen Rechteinhabern FLYOS und Paradox Interactive. Keine Verbindung zu diesen Unternehmen.',ruUA:'Ukrainisches Regelbuch',ruEN:'Englisches Regelbuch',ruDE:'Deutsches Regelbuch noch nicht importiert.',save:'Der Fortschritt wird in diesem Browser gespeichert.',version:'Version',continueChapter:'Zu Kapitel 1',prologue:'Prolog',chapterOne:'Kapitel 1',campaign:'Kampagne',missing:'Ressource fehlt',loading:'Lädt…',bad:'Daten konnten nicht geladen werden.',visit:'Besuchte Seiten',firstEvent:'Zu E.1',selectEvent:'Startereignisse für euren Klüngel auswählen',openingEvents:'Startereignisse',openingHint:'Lest das Startereignis für jeden Charakter in eurem Klüngel.',read:'Lesen',noLinks:'Befolgt die Spielanweisungen und kehrt zum Spielfeld zurück.',card:'Karten',references:'Nachschlagewerke',returnToReading:'Zurück zum Lesen',returnToLibrary:'Zurück zur Bibliothek',inventoryItem:'Gegenstand',inventoryPrice:'Preis, Gefallen',retry:'Erneut versuchen'}
};
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
const btn=(txt,fn,cls='')=>{const n=el('button',cls,txt);n.type='button';n.addEventListener('click',fn);return n;};
const storeKey='chapters-companion-preview-v1';let state={lang:'uk',deck:null,progress:{}};try{const s=JSON.parse(localStorage.getItem(storeKey)||'null');if(s&&dict[s.lang])state={...state,...s};}catch{}
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(state));}catch{}};
let catalog,presentation={variants:{},commands:{},assets:{},glyphs:{}},assetIndex=new Set(),missingCount=0,current=null,requestSerial=0,view='home',activeReference=null,referenceOrigin=null,referenceSections=new Set();const cache=new Map();
const t=key=>dict[state.lang][key]??dict.en[key]??key;
const dmeta=id=>catalog.decks.find(d=>d.id===id);
const dname=d=>d.labels[state.lang]||d.name;
const referenceMeta=id=>catalog.references?.find(ref=>ref.id===id);
const referenceName=ref=>ref.labels?.[state.lang]||ref.labels?.en||ref.id;
let libraryScroll=0;
const progress=id=>state.progress[id]||(state.progress[id]={page:null,history:[],visited:[],complete:false});
const RELEASE="1.0.2";
const sourceURL=path=>new URL(path,document.baseURI).href;
function versioned(path){const u=new URL(path,document.baseURI);u.searchParams.set("v",RELEASE);return u.href;}
const GLYPHS={"chapter:0":"assets/glyphs/chapter-30.png","chapter:1":"assets/glyphs/chapter-31.png","chapter:2":"assets/glyphs/chapter-32.png","chapter:3":"assets/glyphs/chapter-33.png","chapter:4":"assets/glyphs/chapter-34.png","chapter:b":"assets/glyphs/chapter-62.png","chapter:c":"assets/glyphs/chapter-63.png","chapter:d":"assets/glyphs/chapter-64.png","chapter:e":"assets/glyphs/chapter-65.png","chapter:l":"assets/glyphs/chapter-6c.png","chapter:m":"assets/glyphs/chapter-6d.png","chapter:n":"assets/glyphs/chapter-6e.png","chapter:q":"assets/glyphs/chapter-71.png","clan:g":"assets/glyphs/clan-67.png","discipline:a":"assets/glyphs/discipline-61.png","discipline:d":"assets/glyphs/discipline-64.png","discipline:n":"assets/glyphs/discipline-6e.png","discipline:s":"assets/glyphs/discipline-73.png"};
async function json(url){const r=await fetch(versioned(url),{cache:"no-cache"});if(!r.ok)throw Error(`${r.status} ${url}`);return r.json();}
async function getDeck(id,lang=state.lang){const key=lang+'/'+id;if(!cache.has(key))cache.set(key,await json('data/'+key+'.json'));return cache.get(key);}
async function getReference(id,lang=state.lang){const key='references/'+lang+'/'+id;if(!cache.has(key))cache.set(key,await json('data/'+key+'.json'));return cache.get(key);}
function chrome(){document.documentElement.lang=state.lang;document.documentElement.dataset.view=view;$('language').value=state.lang;$('rules').textContent=t('rules');$('foot').className='foot';$('foot').replaceChildren(el('div','',t('legal')),el('div','',`${t('version')} ${catalog?.version||'1.0.2'} · ${t('save')}`));const a=el('a','','Official CHAPTERS');a.href='https://app.vampirethemasqueradechapters.com/';a.target='_blank';a.rel='noopener noreferrer';$('foot').append(a);}
function setMain(node){$('main').replaceChildren(node);window.scrollTo(0,0);}
function error(err){view='error';chrome();const n=el('div','error',t('bad')+' '+String(err.message||err));if(catalog)n.append(btn(t('home'),home,'quiet'));setMain(n);}
const dialog=$('dialog');
let outside=false;
function onBackdrop(e){
 const r=dialog.getBoundingClientRect();
 return e.target===dialog&&(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom);
}
dialog.addEventListener('pointerdown',e=>{outside=onBackdrop(e);});
dialog.addEventListener('click',e=>{if(outside&&onBackdrop(e))dialog.close();outside=false;});
function openDialog(title,body){
 const head=el('div','dialog-title'),h=el('h2','',title);
 h.id='dialog-heading';dialog.setAttribute('aria-labelledby',h.id);
 const close=iconButton('×',t('close'),()=>dialog.close(),'dialog-close');
 head.append(h,close);body.classList.add('dialog-scroll');
 dialog.replaceChildren(head,body);outside=false;
 if(!dialog.open)dialog.showModal();
 close.focus({preventScroll:true});
}
function referenceButtons(){
 const actions=el('div','actions reference-actions');
 for(const ref of catalog.references||[]){const b=btn(referenceName(ref),()=>openReference(ref.id),'quiet');b.dataset.reference=ref.id;actions.append(b);}
 return actions;
}
function referenceBackButton(){return btn(t(referenceOrigin?.view==='reader'?'returnToReading':'returnToLibrary'),returnFromReference,'quiet reference-back');}
async function openReference(id){
 const meta=referenceMeta(id);if(!meta)return;
 const reopening=view==='inventory';
 const scroll=reopening?window.scrollY:0;
 if(!reopening){
  referenceOrigin={view:view==='reader'?'reader':'home',deck:state.deck,page:state.deck?state.progress[state.deck]?.page:null,scroll:window.scrollY};
  referenceSections=new Set(['initial']);
 }
 const ticket=++requestSerial;activeReference=id;view='inventory';
 if($('dialog').open)$('dialog').close();
 chrome();setMain(el('div','loading',t('loading')));document.title='CHAPTERS · '+referenceName(meta);
 try{
  const data=await getReference(id);
  if(ticket!==requestSerial||view!=='inventory'||activeReference!==id)return;
  renderReference(meta,data);
  if(reopening)window.scrollTo(0,scroll);else $('main').querySelector('.reference-back')?.focus({preventScroll:true});
 }catch(err){
  if(ticket!==requestSerial)return;
  const root=el('section','reference-view');root.append(referenceBackButton(),el('h1','',referenceName(meta)),el('p','error',t('bad')+' '+String(err.message||err)),btn(t('retry'),()=>openReference(id),'quiet'));setMain(root);
 }
}
function renderReference(meta,data){
 const root=el('section','reference-view inventory-reference');root.dataset.reference=meta.id;
 const header=el('header','reference-heading');header.append(referenceBackButton(),el('div','eyebrow',t('references')),el('h1','',data.title||referenceName(meta)));root.append(header);
 if(data.introduction?.length){const intro=el('div','reference-introduction');for(const paragraph of data.introduction)intro.append(el('p','',paragraph));root.append(intro);}
 for(const section of data.sections){
  const panel=el('details','inventory-section');panel.dataset.section=section.id;panel.open=referenceSections.has(section.id);
  const summary=el('summary'),heading=el('span','inventory-section-heading'),title=el('strong','inventory-section-title',section.title);
  title.id='inventory-title-'+section.id;heading.append(title,el('span','inventory-availability',section.availability));summary.append(heading);panel.append(summary);
  const table=el('table','inventory-table');table.setAttribute('aria-labelledby',title.id);
  const head=table.createTHead().insertRow();for(const label of ['#',t('inventoryItem'),t('inventoryPrice')]){const th=el('th','',label);th.scope='col';head.append(th);}
  const body=table.createTBody();
  for(const item of section.items){
   const row=body.insertRow();row.dataset.itemId=item.id;
   row.append(el('td','inventory-number',String(item.number)));
   const name=el('th','inventory-name',item.name);name.scope='row';row.append(name,el('td','inventory-price',String(item.boons)));
  }
  panel.append(table);panel.addEventListener('toggle',()=>{if(panel.open)referenceSections.add(section.id);else referenceSections.delete(section.id);});root.append(panel);
 }
 const footer=el('div','reference-footer');footer.append(referenceBackButton());root.append(footer);setMain(root);
}
async function returnFromReference(){
 const origin=referenceOrigin;activeReference=null;referenceOrigin=null;
 if(origin?.view==='reader'&&origin.deck&&origin.page){
  await openDeck(origin.deck,origin.page);
  if(view==='reader'&&state.deck===origin.deck&&state.progress[origin.deck]?.page===origin.page)window.scrollTo(0,origin.scroll);
 }else{await home();if(view==='home')window.scrollTo(0,origin?.scroll||0);}
}
function bindReferenceAction(node,id){
 node.dataset.reference=id;node.classList.add('linkblock','reference-link');node.setAttribute('role','button');node.setAttribute('aria-label',referenceName(referenceMeta(id)));node.tabIndex=0;
 node.addEventListener('click',event=>{event.stopPropagation();openReference(id);});
 node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();if(!event.repeat)openReference(id);}});
}
function labelFor(c){const prefix={event:'E',dialogue:'D',investigation:state.lang==='de'?'N':'IN',guess:state.lang==='de'?'S':'G',deduction:state.lang==='de'?'AV':'FD'}[c.kind];return prefix&&c.n!=null?`${prefix}.${c.n}`:c.kind==='interlude'?`${t('page')} ${c.n}`:c.kind==='intro'?t('intro'):c.kind==='conclusion'?t('finish'):c.person||c.title||t('page');}
const menuText=value=>String(value||'').replace(/\s+/g,' ').trim();
function openingEvent(c){return dmeta(current.id)?.openingEvents?.find(entry=>entry.id===c.id);}
function openingCards(){return (dmeta(current.id)?.openingEvents||[]).map(entry=>current.cards.find(c=>c.id===entry.id&&c.kind==='event')).filter(Boolean);}
function navigationLabel(c){
 const code=labelFor(c),opening=openingEvent(c);
 if(opening){const clan=dmeta(opening.prologue);return [code,clan&&dname(clan),menuText(c.title)].filter(Boolean).join(' — ');}
 const group=current.groups.find(g=>g.id===c.group);
 if(group)return [menuText(group.name)||'#'+group.number,code].join(' · ');
 // Opening characters are public information. Reveal other event titles only
 // after the page has been visited, so the menu does not expose future outcomes.
 if(c.kind==='event'&&progress(current.id).visited.includes(c.id)&&menuText(c.title))return code+' — '+menuText(c.title);
 return code;
}
function openingEventList(){
 const body=el('div','opening-events');body.append(el('p','muted',t('openingHint')));
 const list=el('div','actions named-pages');
 for(const c of openingCards())list.append(btn(navigationLabel(c),()=>goto(c.id),'quiet'));
 body.append(list);return body;
}
function chooseOpeningEvents(){openDialog(t('openingEvents'),openingEventList());}
function flattenBlocks(blocks,fn){for(const b of blocks){fn(b);if(b.children)flattenBlocks(b.children,fn);}}
function firstImage(c){let p=null;flattenBlocks(c?.blocks||[],b=>{if(!p&&b.t==='image')p=b.path;});return p;}
async function home(){const ticket=++requestSerial;view='home';activeReference=null;referenceOrigin=null;current=null;state.deck=null;persist();chrome();const root=el('div');const heading=el('div','intro-row'),h=el('div');h.append(el('div','eyebrow',t('subtitle')),el('h1','',t('library')),el('p','muted',t('manual')));heading.append(h);const offline=btn(t('offline'),cacheOffline,'quiet');heading.append(offline);root.append(heading);if(missingCount)root.append(el('div','banner',`${t('missingAssets')} (${missingCount})`));if(catalog.references?.length){const refs=el('section','reference-access');refs.append(el('h2','',t('references')),referenceButtons());root.append(refs);}root.append(el('h2','',t('prologues')));const grid=el('div','scenario-list');root.append(grid);const campaign=el('div','scenario-list');root.append(el('h2','',t('campaign')),campaign);setMain(root);
 for(const d of catalog.decks){
  const p=progress(d.id),isPro=d.kind==='prologue';
  const status=!p.page||p.page===d.start?'start':p.complete?'finished':'resume';
  const row=btn('',()=>{libraryScroll=window.scrollY;openDeck(d.id);},'scenario '+(isPro?'deck':'campaign-card'));
  row.dataset.status=status;row.dataset.deck=d.id;
  const title=d.titles?.[state.lang]||d.titles?.en;
  row.append(el('span','scenario-name',dname(d)),el('strong','',title===dname(d)?'':title),el('small','',t(status)));
  (isPro?grid:campaign).append(row);
 }
 window.scrollTo(0,libraryScroll);
}
async function openDeck(id,requested){const ticket=++requestSerial;const meta=dmeta(id);if(!meta)return home();view='reader';state.deck=id;persist();chrome();$('main').replaceChildren(el('div','loading',t('loading')));try{const data=await getDeck(id);if(ticket!==requestSerial)return;current=data;const p=progress(id);let page=requested||p.page||meta.start;if(!data.cards.some(c=>c.id===page))page=meta.start;p.page=page;if(!p.visited.includes(page))p.visited.push(page);persist();renderReader();}catch(e){if(ticket===requestSerial)error(e);}}
function goto(id){if(!current?.cards.some(c=>c.id===id)){openDialog(t('missing'),el('p','',t('notFound')));return;}const p=progress(current.id);if(p.page!==id){if(p.page)p.history.push(p.page);p.forward=[];p.page=id;if(!p.visited.includes(id))p.visited.push(id);persist();}if($('dialog').open)$('dialog').close();renderReader();}
function goBack(){const p=progress(current.id);if(!p.history.length)return;const id=p.history.pop();(p.forward??=[]).push(p.page);p.page=id;persist();renderReader();}
function goForward(){const p=progress(current.id);if(!p.forward?.length)return;p.history.push(p.page);p.page=p.forward.pop();persist();renderReader();}
function restart(){const actions=el('div','actions');
 actions.append(btn(t('cancel'),()=>dialog.close(),'quiet'),btn(t('restart'),()=>{dialog.close();const id=current.id;state.progress[id]={page:null,history:[],visited:[],complete:false};persist();openDeck(id);},'primary'));openDialog(t('confirm'),actions);}
// Template names and typography are derived from the source display definitions.
const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const nameClass=b=>b.name?' node-'+slug(b.name):'';

function bindTarget(n,b){n.dataset.target=b.target;n.addEventListener('click',()=>goto(b.target));}
// Semantic image and symbol rendering uses the original template node names.
const backgroundName=b=>['background-image','backgroundimage','chapterendbackground','chapter-end-background'].includes(slug(b.name));
const isBackground=b=>b.t==='image'&&backgroundName(b);
function sourceProfile(c){return presentation.variants[c.template]||{mode:c.kind==='interlude'?'interlude':'scene'};}
function backgroundOn(n,path,{shade=0}={}){
 if(/Booklet_(Investigation|Dialog)_Separator/.test(path)&&!assetIndex.has(path))path=presentation.assets.blackMarble;
 if(!path)return false;
 n.classList.add('has-source-background');n.dataset.background=path;
 n.style.backgroundImage=(shade?`linear-gradient(rgba(13,14,16,${shade}),rgba(13,14,16,${shade})),`:'')+`url("${sourceURL(path)}")`;
 return true;
}
// Separate full-page and terminal-panel backgrounds from normal flow, including
// both root-level background wrappers and nested image nodes. Do not mutate cards.
function composePage(c,profile){
 let background=null,ending=null,campaignEnd=null,swipeHint=null,endLine=null;
 const transform=b=>{
  const k=slug(b.name);
  if(isBackground(b)){background=b.path;return null;}
  if(b.t==='group'&&k==='end'&&b.children?.some(x=>slug(x.name)==='conclusion-text')){ending=b;return null;}
  if(b.t==='group'&&k==='endline'){endLine=b;return null;}
  if(b.t==='group'&&k==='endpagecontainer'){campaignEnd=b;return null;}
  if(profile.mode==='interlude'&&b.t==='group'&&b.children?.length===1&&b.children[0].t==='image'&&/\/Icon_Swipe_Black\.webp$/i.test(b.children[0].path)){swipeHint=b.children[0];return null;}
  if(b.children){const children=b.children.map(transform).filter(Boolean);if(!children.length&&!b.target)return null;return {...b,children};}
  return b;
 };
 let blocks=c.blocks.map(transform).filter(Boolean);
 // Interlude has a distinct authored column composition. Unwrap its page root,
 // since width is controlled by the reading column, not by the background.
 if(profile.mode==='interlude'&&blocks.length===1&&['main','maincontainer'].includes(slug(blocks[0].name)))blocks=blocks[0].children;
 return {blocks,background:background||profile.sourceBackground,ending,campaignEnd,swipeHint,endLine};
}
function renderSymbol(run,b){
 const code=run.s.trim(),set=run.symbolSet||'chapter',k=slug(b.name);
 const n=el('span','game-symbol');n.dataset.symbolSet=set;n.dataset.symbolCode=code;
 if(set==='clan'&&code==='tb'){const pair=el('span','clan-pair');for(const s of code)pair.append(renderSymbol({...run,s},b));return pair;}
 const exact=presentation.glyphs?.[set+':'+code]||GLYPHS[set+':'+code];
 if(exact){
  n.classList.add('source-glyph');n.dataset.glyphPath=exact;n.style.setProperty('--glyph-image',`url("${versioned(exact)}")`);
  if(set==='chapter'&&/^[0-4]$/.test(code))n.title=code==='0'?t('deduction'):t('investigation')+' #'+code;
  else if(set==='chapter'&&code==='l'){n.classList.add('source-loss-glyph');n.title=t('restart');}
  else if(set==='chapter'&&/^[b-e]$/i.test(code)){n.classList.add('source-action-glyph');n.title='Action token '+String(code.toLowerCase().charCodeAt(0)-97);}
  else if(set==='chapter'&&code==='n')n.title=t('dialogue');
  else n.title='Source '+set+' symbol: '+code;
  n.setAttribute('role','img');n.setAttribute('aria-label',n.title);return n;
 }
 const investigation=set==='chapter'&&/^[0-4]$/.test(code)&&['investigation-icon','icon'].includes(k);
 if(investigation){
  n.classList.add('investigation-glyph');const m=el('span','microscope-mark');n.append(m);
  if(code!=='0')n.append(el('span','investigation-number',code));
  n.title=code==='0'?t('deduction'):t('investigation')+' #'+code;
 }else if(set==='chapter'&&code==='l'){
  n.classList.add('defeat-skull');n.title=t('restart');
 }else if(set==='chapter'&&k==='action-token'&&/^[b-e]$/.test(code)){
  n.classList.add('numbered-action');n.append(el('span','action-bolt','ϟ'),el('span','action-number',String(code.charCodeAt(0)-97)));n.title='Action token '+String(code.charCodeAt(0)-97);
 }else if(set==='chapter'&&code==='n'&&k==='bubble-icon'){n.classList.add('bubble-mark');n.textContent='…';n.title=t('dialogue');}
 else if(set==='chapter'&&code==='m'&&k==='blood-drop-icon'){n.classList.add('blood-drop-mark');n.title='Blood drop';}
 else{n.classList.add('unresolved-glyph');n.textContent=code;n.title='Source '+set+' symbol: '+code+' (artwork unavailable)';}
 n.setAttribute('aria-label',n.title);return n;
}
function renderText(b){
 const n=el(b.target?'button':'div','text-block'+(b.target?' linkblock':'')+nameClass(b)+(b.font?' font-'+b.font:'')+(b.tone?' tone-'+b.tone:'')+(b.caps?' caps':''));
 if(b.target){n.type='button';bindTarget(n,b);}
 if(b.p.length&&b.p.flat().length&&b.p.flat().every(r=>r.font==='symbol'))n.classList.add('symbol-only');
 for(const p of b.p){const pn=el('p');for(const run of p){
  let child=document.createTextNode(run.s);
  if(run.font==='symbol')child=renderSymbol(run,b);
  for(const [mark,tag] of [['b','strong'],['i','em'],['u','u']])if(run.m?.includes(mark)){const sp=el(tag);sp.append(child);child=sp;}
  if(run.tone||run.caps||run.font==='display'||run.weight){const sp=el('span',(run.tone?'tone-'+run.tone+' ':'')+(run.caps?'caps ':'')+(run.font==='display'?'inline-display ':'')+([300,400,500,600,700,800,900].includes(run.weight)?'weight-'+run.weight:''));sp.append(child);child=sp;}
  if(run.target){const link=el('button','inline-event');link.type='button';bindTarget(link,run);link.append(child);child=link;}
  pn.append(child);
 }n.append(pn);}return n;
}
// Source deck tables start with column headings. A single text child spans a
// row and labels the data rows that follow it.
function renderDeckTable(rows){
 const table=el('table','deck-table');
 const columnCount=rows[0].children.length;
 const head=table.createTHead().insertRow();
 for(const entry of rows[0].children){
  const heading=el('th');heading.scope='col';
  heading.append(renderBlock(entry));head.append(heading);
 }
 let body;
 for(const row of rows.slice(1)){
  const category=row.children.length===1&&row.children[0].t==='text';
  if(category||!body)body=table.createTBody();
  const tr=body.insertRow();
  if(category){
   const heading=el('th');heading.scope='rowgroup';heading.colSpan=columnCount;
   heading.append(renderBlock(row.children[0]));tr.append(heading);
  }else{
   for(const entry of row.children)tr.insertCell().append(renderBlock(entry));
  }
 }
 return table;
}
function renderBlock(b){
 if(b.t==='group'&&slug(b.name)==='table'&&b.children?.[0]?.children?.length>1&&
    b.children.every(row=>row.row&&row.children?.length))return renderDeckTable(b.children);
 if(b.t==='text')return renderText(b);
 if(b.t==='separator')return el('div','separator');
 if(b.t==='group'||b.t==='cta'){
  const n=el('div',b.t+' '+(b.role||'')+nameClass(b)+(b.row?' source-row':''));
  if(b.row&&b.children.length>1){
   const k=slug(b.name);
   // Page-level collections are sequences, even when the authoring slot is a row.
   // Overlay containers are not ordinary rows.
   if(!['npcs','investigation-icon-container'].includes(k)){
    n.classList.add('authored-row');
    for(const ch of b.children){const leaf=ch.children?.length===1?ch.children[0]:ch;
     if(leaf.t==='image'||(leaf.t==='text'&&leaf.p?.flat().every(r=>r.font==='symbol'))||['icon','blood-drop'].includes(slug(ch.name)))n.classList.add('has-fixed-art');
    }
   }
  }
  if(b.t==='cta'){
   const spec=presentation.commands[b.id];
   if(spec){
    if(spec.textAlign)n.dataset.commandAlign=spec.textAlign;
    if(spec.divider)n.dataset.commandDivider=spec.divider;
    n.dataset.sourceSurface=spec.surface;n.dataset.sourceBorder=spec.border;if(spec.terminal==='loss')n.classList.add('defeat-result');}
  }
  for(const ch of b.children){const child=renderBlock(ch);if(n.classList.contains('authored-row')){
    const leaf=ch.children?.length===1?ch.children[0]:ch;
    if(leaf.t==='image'||(leaf.t==='text'&&leaf.p?.flat().every(r=>r.font==='symbol'))||['icon','blood-drop','page-number','dash'].includes(slug(ch.name)))child.classList.add('row-fixed');
   }n.append(child);}
  if(b.t==='group'){
   const head=n.querySelector(':scope > .node-black-box'),body=head?.nextElementSibling;
   if(body?.matches('.node-dotted-box,.node-flavor')){
    n.classList.add('conditional-panel');
    head.classList.add('conditional-heading');
    body.classList.add('conditional-body');
    n.setAttribute('role','group');
    n.setAttribute('aria-label',head.querySelector('.text-block')?.textContent.trim()||head.textContent.trim());
   }
  }
  if(b.t==='cta'&&b.name.startsWith('MAKE THE 5 SKILL CHECKS')){
   const note=n.firstElementChild?.lastElementChild;
   note?.classList.add('check-note');
   note?.querySelector(':scope > .node-container')?.classList.add('check-benefit');
  }
  if(b.t==='cta'&&b.name.includes('WITH RULE GRAY BOX'))
   n.querySelector(':scope > .node-skill-check > .node-container')?.classList.add('check-modifier');
  const referenceAction=b.t==='cta'?presentation.commands[b.id]?.action:null;
  if(referenceAction&&referenceMeta(referenceAction))bindReferenceAction(n,referenceAction);
  else if(b.target){n.classList.add('linkblock');n.setAttribute('role','button');n.tabIndex=0;bindTarget(n,b);n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goto(b.target);}});}
  return n;
 }
 if(b.t==='image'){
  if((b.path?.endsWith('/Special/Alex.webp')||b.path?.endsWith('/Special/Interlude2_Key.webp')||/Booklet_(Investigation|Dialog)_Separator/.test(b.path))&&!assetIndex.has(b.path))return document.createDocumentFragment();
  const isIcon=/icon|portrait|token/i.test(b.name||'')||/\/icons\//i.test(b.path)||/(Success|Failure)_Black/i.test(b.path);
  const n=el('div','image'+nameClass(b)+(isIcon?' icon':'')+(/(Success|Failure)_Black/i.test(b.path)?' invert-icon':'')+(!assetIndex.has(b.path)?' missing':''));
  if(assetIndex.has(b.path)){const im=el('img');im.src=b.path;im.alt=b.alt||'';im.loading='lazy';im.addEventListener('error',()=>n.classList.add('missing'));n.append(im);}return n;
 }
 if(b.t==='map'){
  const n=el('div','map'),msg=el('div','map-missing',t('mapMissing'));
  if(assetIndex.has(b.path)){const im=el('img');im.src=b.path;im.alt=t('map');im.loading='lazy';msg.hidden=true;im.addEventListener('error',()=>{im.hidden=true;msg.hidden=false;});n.append(im);}n.append(msg);
  if(!assetIndex.has(b.path)){const details=el('details');details.append(el('summary','',t('tokens')));const list=el('div','token-list');for(const token of b.tokens)list.append(el('div','token',`${token.name} · (${token.position?.x}, ${token.position?.y})`));details.append(list);n.append(details);}return n;
 }return el('span');
}
function iconButton(symbol,label,fn,cls=''){
 const n=btn(symbol,fn,cls);n.title=label;n.setAttribute('aria-label',label);const icons={'‹':'previous','›':'next','←':'back','→':'forward','☷':'contents','⌂':'home'};if(icons[symbol]){n.dataset.icon=icons[symbol];n.textContent='';}return n;
}
function renderReader(){
 if(!current)return;view='reader';chrome();
 const d=dmeta(current.id),p=progress(current.id),c=current.cards.find(x=>x.id===p.page);if(!c)return error(Error(t('notFound')));
 if(p.page===d.start&&p.complete){p.complete=false;persist();}
 const profile=sourceProfile(c),isCampaignIntro=profile.mode==='interlude';
 const root=el('section','reader reader-'+slug(c.kind)+' source-layout-'+profile.mode+(isCampaignIntro?' campaign-introduction':''));root.dataset.template=c.template||'';
 const shell=el('article','reader-shell');const body=el('div','scene-body');
 const composed=composePage(c,profile);
 if(composed.background){
  // Preserve scene illustrations. Substitute the dark texture only for the
  // white booklet material, leaving Campaign Introduction on its authored paper.
  const usesBookletPaper=!isCampaignIntro && composed.background===presentation.assets.whiteMarble;
  const background=usesBookletPaper ? presentation.assets.blackMarble : composed.background;
  shell.classList.toggle('booklet-paper',usesBookletPaper);
  const shade=usesBookletPaper || profile.mode==='back' ? .20 :
              profile.mode==='conclusion' ? .16 : profile.mode==='scene' ? .18 : 0;
  if(backgroundOn(shell,background,{shade}))root.classList.add('source-artwork');
 }
 if(profile.titleSize)root.style.setProperty('--source-title-size',profile.titleSize+'px');

 let hasTitle=false;flattenBlocks(c.blocks,b=>{if(b.t==='text'&&/^(Event Number - Title|Page Title|Title|Introduction|PageTitle)$/i.test(b.name||''))hasTitle=true;});
 if(!hasTitle&&c.kind!=='interlude'&&c.kind!=='back'){const h=el('h1','fallback-title',c.title||c.person||labelFor(c));body.append(h);}
 // Backgrounds and terminal panels are handled once for every page template.
 let {ending,campaignEnd,swipeHint,endLine}=composed;
 const introRoot=isCampaignIntro;
 for(const b of composed.blocks)body.append(renderBlock(b));
 if(profile.mode==='back'&&profile.backAnkh&&assetIndex.has(profile.backAnkh)){
  const target=body.querySelector('.node-ankh');if(target){const image=el('img','back-ankh');image.src=profile.backAnkh;image.alt='';target.prepend(image);}
 }
 const lower=el('div','reader-bottom');
 if(c.kind==='interlude'){
  const idx=current.cards.indexOf(c);
  const advance=()=>{if(idx<current.cards.length-1)goto(current.cards[idx+1].id);else{p.complete=true;persist();const nextDeck=catalog.decks[catalog.decks.findIndex(x=>x.id===d.id)+1];if(d.kind==='interlude')home();else if(nextDeck)openDeck(nextDeck.id);else home();}};
  if(introRoot&&campaignEnd){
   // Preserve the authored ending text and background on the full-width panel.
   const backdrop=campaignEnd.children.find(b=>b.t==='image'&&(isBackground(b)||b.path===profile.panelBackground));
   const panel=el('div','scene-body campaign-intro-end');
   backgroundOn(panel,backdrop?.path||profile.panelBackground);
   for(const b of campaignEnd.children)if(b!==backdrop)panel.append(renderBlock(b));
   const action=panel.querySelector('.node-storybook-you-may-now-play');
   if(action&&d.kind!=='interlude'){action.classList.add('campaign-next-chapter');action.setAttribute('role','button');action.setAttribute('aria-label',(d.kind==='interlude'?t('finish'):t('continueChapter')));action.tabIndex=0;action.addEventListener('click',advance);action.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();advance();}});}
   else panel.append(btn((d.kind==='interlude'?t('finish'):t('continueChapter')),advance,'story-action'));
   campaignEnd=panel;
  }else if(introRoot&&swipeHint&&idx<current.cards.length-1){
   const nextPage=btn('',advance,'campaign-swipe');nextPage.setAttribute('aria-label',t('next'));nextPage.title=t('next');
   const im=el('img');im.src=swipeHint.path;im.alt='';nextPage.append(im);lower.append(nextPage);
  }else lower.append(btn(idx<current.cards.length-1?t('next')+' ›':(d.kind==='interlude'?t('finish'):t('continueChapter')),advance,'story-action'));
 }
 else if(c.kind==='intro'||c.kind==='cover'){const events=current.cards.filter(x=>x.kind==='event');if(c.kind==='cover')lower.append(btn(t('start'),()=>goto(d.start),'story-action'));else if(openingCards().length)lower.append(btn(t('selectEvent'),chooseOpeningEvents,'story-action'));else if(d.openingEvent&&events.some(x=>x.id===d.openingEvent))lower.append(btn(t('read')+' '+labelFor(events.find(x=>x.id===d.openingEvent)),()=>goto(d.openingEvent),'story-action'));else if(d.kind==='prologue'&&events.length)lower.append(btn(t('firstEvent'),()=>goto(events.find(x=>x.n===1)?.id||events[0].id),'story-action'));else lower.append(btn(t('selectEvent'),board,'story-action'));}
 else if(c.kind==='conclusion'||c.kind==='back'){lower.append(btn(t('finish'),()=>{p.complete=true;persist();home();},'story-action'));}
 else if(c.kind==='dialogueCover'){const g=current.groups.find(x=>x.id===c.id);if(g?.entry&&g.entry!==c.id)lower.append(btn(t('read'),()=>goto(g.entry),'story-action'));}
 else if(!ending&&!c.blocks.some(b=>b.target)){let hasLink=false;flattenBlocks(c.blocks,b=>{if(b.target)hasLink=true;});if(!hasLink)lower.append(btn(t('resumeBoard'),board,'story-action'));}
 if(openingEvent(c))lower.append(btn(t('openingEvents'),chooseOpeningEvents,'story-action'));
 body.append(lower);shell.append(body);
 if(campaignEnd&&introRoot){shell.classList.add('has-campaign-end');shell.append(campaignEnd);}
 if(ending){
  shell.classList.add('has-chapter-end');const panel=el('div','scene-body chapter-end-panel');
  const bg=ending.children.find(b=>b.t==='image'&&(isBackground(b)||b.path===profile.panelBackground));
  backgroundOn(panel,bg?.path||profile.panelBackground||presentation.assets.blackMarble,{shade:.2});
  const failed=Boolean(endLine)||ending.children.some(b=>b.children?.some(x=>slug(x.name)==='start-over'));
  if(failed)panel.classList.add('terminal-loss');
  if(endLine)panel.append(renderBlock(endLine));
  panel.append(renderBlock({...ending,children:ending.children.filter(b=>b!==bg)}));
  const restartText=panel.querySelector('.node-start-over');
  if(restartText&&!restartText.dataset.target){restartText.classList.add('linkblock');restartText.setAttribute('role','button');restartText.tabIndex=0;restartText.addEventListener('click',restart);restartText.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();restart();}});}
  shell.append(panel);
 }
 root.append(shell);
 const previous=iconButton('‹',t('back'),goBack,'side-arrow side-prev');previous.disabled=!p.history.length;
 const next=iconButton('›',t('next'),()=>{if(p.forward?.length)goForward();else if(c.kind==='interlude'&&current.cards.indexOf(c)<current.cards.length-1)goto(current.cards[current.cards.indexOf(c)+1].id);},'side-arrow side-next');next.disabled=!(p.forward?.length||c.kind==='interlude'&&current.cards.indexOf(c)<current.cards.length-1);
 root.append(previous,next);
 const nav=el('nav','reader-nav'),inner=el('div','reader-nav-inner'),title=el('div','reader-nav-title');
 const cover=current.cards.find(x=>x.id===d.cover);const character=d.kind==='prologue'?cover?.title?.replace(/\/--\//g,' ').replace(/\s+/g,' ').trim():dname(d);
 title.title=character||dname(d);
 title.append(el('small','',d.kind==='prologue'?t('prologue')+' '+dname(d):dname(d)),el('strong','',d.titles?.[state.lang]||character||dname(d)));
 const controls=el('div','reader-nav-controls');
 const back=iconButton('←',t('back'),goBack,'nav-icon');back.disabled=!p.history.length;
 const forward=iconButton('→',t('next'),()=>{if(p.forward?.length)goForward();else if(c.kind==='interlude'&&current.cards.indexOf(c)<current.cards.length-1)goto(current.cards[current.cards.indexOf(c)+1].id);},'nav-icon');forward.disabled=next.disabled;
 controls.append(back,forward,iconButton('☷',t('contents'),board,'nav-icon'),iconButton('⌂',t('home'),home,'nav-icon'));
 const select=el('select','reader-language');select.setAttribute('aria-label','Language');for(const [v,label] of [['uk','UA'],['en','EN'],['de','DE']]){const o=el('option','',label);o.value=v;select.append(o);}select.value=state.lang;select.addEventListener('change',async e=>{state.lang=e.target.value;persist();await openDeck(state.deck,progress(state.deck).page);});
 controls.append(select);inner.append(title,controls);nav.append(inner);root.append(nav);setMain(root);document.title='CHAPTERS · '+dname(d);
}
function board(){
 const body=el('div','board-menu'),p=progress(current.id),cards=current.cards;
 function link(id,label,cls='toc-link'){
  const b=btn(label,()=>goto(id),cls);b.dataset.page=id;
  if(id===p.page)b.setAttribute('aria-current','page');
  return b;
 }
 function section(parent,title,count){
  const box=el('details','toc-section'),head=el('summary','',title);
  head.append(el('span','',count));box.append(head);parent.append(box);return box;
 }
 function pages(parent,list,named=false){
  const grid=el('div',named?'toc-named':'toc-pages');
  for(const c of list){
   const b=link(c.id,named?navigationLabel(c):labelFor(c));
   b.title=navigationLabel(c);grid.append(b);
  }
  parent.append(grid);
 }
 const d=dmeta(current.id),top=el('div','toc-top');
 const end=cards.find(c=>c.kind==='conclusion');
 top.append(link(d.start,t('introduction'),'toc-main'));
 if(end)top.append(link(end.id,t('conclusion'),'toc-main'));
 body.append(top);
 const opening=openingCards();
 if(opening.length)pages(section(body,t('openingEvents'),opening.length),opening,true);
 const types={dialogueCover:'dialogue',investigationCover:'investigation',deductionCover:'deduction'};
 for(const [kind,key] of Object.entries(types)){
  const groups=current.groups.filter(g=>g.kind===kind);
  const direct=cards.filter(c=>c.kind===key&&!groups.some(g=>g.id===c.group));
  if(!groups.length&&!direct.length)continue;
  const box=section(body,t(key),groups.length+direct.length);
  if(direct.length)pages(box,direct);
  for(const [i,g] of groups.entries()){
   const list=cards.filter(c=>c.group===g.id&&!c.kind.endsWith('Cover'));
   const name=menuText(g.name)||t(key),row=el('div','toc-group');
   row.append(link(g.entry,(g.number||i+1)+'. '+name));
   if(list.length)pages(section(row,t('pages'),list.length),list);
   box.append(row);
  }
 }
 for(const [kind,key] of [['event','event'],['interlude','pages']]){
  const list=cards.filter(c=>c.kind===kind&&!openingEvent(c));
  if(list.length)pages(section(body,t(key),list.length),list);
 }
 const visited=p.visited.map(id=>cards.find(c=>c.id===id)).filter(Boolean);
 if(visited.length)pages(section(body,t('visit'),visited.length),visited,true);
 const form=el('section','page-form');form.append(el('h3','',t('jump')));
 const select=el('select');select.setAttribute('aria-label',t('jump'));
 const blank=el('option','',t('choose'));blank.value='';select.append(blank);
 for(const c of current.cards){
  if(!['dialogue','investigation','guess','deduction','event'].includes(c.kind))continue;
  const op=el('option','',navigationLabel(c));op.value=c.id;select.append(op);
 }
 const jump=btn(t('read'),()=>{if(select.value)goto(select.value);},'primary');jump.disabled=true;
 select.addEventListener('change',()=>jump.disabled=!select.value);form.append(select,jump);body.append(form);
 if(select.options.length===1)form.remove();
 const secondary=el('div','actions');
 secondary.append(btn(t('rules'),rules,'quiet'),btn(t('restart'),restart,'quiet'));
 body.append(secondary);
 if(catalog.references?.length)body.append(referenceButtons());
 openDialog(t('contents'),body);
}
function rules(){const n=el('div','rules-list');for(const [l,f] of [['ruUA','rulebook-uk.pdf'],['ruEN','rulebook-en.pdf']]){const a=el('a','',t(l));a.href='rules/'+f;a.target='_blank';a.rel='noopener';n.append(a);}n.append(el('p','muted',t('ruDE')));openDialog(t('rules'),n);}
async function cacheOffline(){try{if(!('caches' in window))throw Error();const c=await caches.open('chapters-v1002');const paths=['./','index.html','app.js?v=1.0.2','app.css?v=1.0.2','manifest.webmanifest','assets/icon.svg','assets/microscope-fallback.svg','assets/icon-192.png','assets/icon-512.png','data/catalog.json','data/presentation.json?v=1.0.2','data/assets-present.json','data/assets-missing.json'];for(const d of catalog.decks)for(const lang of catalog.languages)paths.push(`data/${lang}/${d.id}.json`);for(const ref of catalog.references||[])for(const lang of catalog.languages)paths.push(`data/references/${lang}/${ref.id}.json`);paths.push(...assetIndex,...Object.values({...GLYPHS,...presentation.glyphs}).map(versioned));await c.addAll([...new Set(paths.map(x=>/\.json(?:\?|$)/.test(x)?versioned(x):x))].map(x=>new Request(x,{cache:'reload'})));alert(t('offlineDone'));}catch{alert(t('offlineErr'));}}
$('home').addEventListener('click',home);$('rules').addEventListener('click',rules);$('language').addEventListener('change',async e=>{state.lang=e.target.value;persist();if(view==='inventory'&&activeReference)await openReference(activeReference);else if(view==='reader'&&state.deck)await openDeck(state.deck,progress(state.deck).page);else await home();});
(async()=>{try{catalog=await json('data/catalog.json');presentation=await json('data/presentation.json?v=1.0.2');assetIndex=new Set(await json('data/assets-present.json'));missingCount=(await json('data/assets-missing.json')).length;chrome();if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});if(state.deck&&dmeta(state.deck))await openDeck(state.deck);else await home();}catch(e){error(e);}})();
