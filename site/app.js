import {restorePath,showScene} from './adventure.js'
import {illustrate} from './reader.js'
import {stories} from './stories.js'
import {icon} from './icons.js'
import {art} from './art.js'

const $ = s=>document.querySelector(s)
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const search=$('#query'), sort=$('select'), reader=$('#reader')
const tabs=['الكل','واقعي','خيال','غموض','مغامرة']
const shelf=['المحفوظة','أتابع قراءتها','المكتملة']
const key='warraq.v1'
let data={},library=false,filter=0,current,index,font=24,timer,storage=true
try { data=JSON.parse(localStorage.getItem(key)) || {} } catch { storage=false }
const state=id=>data[id]??={}
const preferences=state('preferences')
let path=''
const interactive=()=>current?.id==='jaffa'
const clean=s=>s.replace(/[\u0640\u064B-\u065F]/g,'').replace(/[إأآ]/g,'ا').trim()
const length=s=>s.pages.join(' ').split(/\s+/).length
const time=s=>length(s)>115?'دقيقتان':'دقيقة واحدة'
function toast(text){
  clearTimeout(timer)
  const el=$('#toast')

  el.textContent=text
  el.classList.add('visible')
  timer=setTimeout(()=>el.classList.remove('visible'),2300)
}
function store(){
  try {localStorage.setItem(key,JSON.stringify(data))} catch { storage=false }
  if(!storage) toast('الحفظ غير متاح في هذا المتصفّح')
}
function bookmark(s,extra=''){
  const yes=!!state(s.id).saved
  return `<button class="save ${extra}" data-save="${s.id}" aria-label="حفظ ${s.title}" aria-pressed="${yes}">
    ${icon(yes?'bookmark-check':'bookmark',21)}${extra?(yes?'محفوظة':'حفظ') : ''}</button>`
}
function feature(s){
  const progress=state(s.id)
  return `<div class="scene">${art(s.id)}</div><div class="copy">
    <div class="pick">${icon('git-fork',19)} قصة تفاعلية <span>•</span> ${progress.found?.length?'اكتشفت '+progress.found.length+' من 4 نهايات':'أربع نهايات'}</div>
    <h2>${s.title}</h2><p>${s.intro}</p>
    <div class="actions"><button class="primary" data-read="${s.id}">${icon('book-open')}${progress.done?'جرّب مسارًا آخر':progress.started?'تابع القصة':'ابدأ المغامرة'}${icon('arrow-left',18)}</button>
    ${bookmark(s,'wide')}</div></div>`
}
function card(s){
  const st=state(s.id)
  let status=st.done?'اكتملت':st.started?'صفحة '+(st.index+1)+' من '+s.pages.length:time(s)
  return `<div class="card"><button class="open" data-read="${s.id}">
    <span class="cover">${art(s.id)}</span>
    <strong>${s.title}</strong><span class="meta">${s.id==='jaffa'?'تفاعلية':s.genre}<b>·</b>${icon(st.done?'book-open-check':st.started?'history':'clock-3',16)}${status}</span>
    </button>${bookmark(s)}</div>`
}
function render(){
  const q=clean(search.value)
  const hero=!library&&!q&&filter===0&&sort.selectedIndex===0
  $('#hero').hidden=!hero
  $('#hero').innerHTML=hero?feature(stories[0]):''
  $('#hint').hidden=!library
  $('#heading').textContent=q?'نتائج البحث':library?'مكتبتي':'تصفّح القصص'
  $('#sortText').textContent=sort.value
  $('#filters').innerHTML=(library?shelf:tabs).map((t,i)=>
    `<button data-filter="${i}" aria-pressed="${filter===i}">${t}</button>`).join('')
  let list=stories.filter(s=>{
    const st=state(s.id)
    return (!hero||s!==stories[0])&&clean(s.title).includes(q)&&
      (library?[st.saved,st.started&&!st.done,st.done][filter]:!filter||s.genre===tabs[filter])
  })
  if(sort.selectedIndex===1)list.sort((a,b)=>length(a)-length(b))
  if(sort.selectedIndex===2)list.sort((a,b)=>a.title.localeCompare(b.title,'ar'))
  $('#results').textContent='عدد القصص المعروضة في القائمة '+list.length
  $('#grid').innerHTML=list.map(card).join('')||`<div class="empty">${icon(q?'search':'library-big',36)}
    <h2>${q?'لم نجد قصة بهذا العنوان':['لم تحفظ أي قصة بعد','لا توجد قصص قيد القراءة','لم تُكمل أي قصة بعد'][filter]}</h2>
    <p>${q?'جرّب كلمة أقصر أو اعرض كل القصص.':'اختر قصة من «اكتشف» وابدأ القراءة أو اضغط على علامة الحفظ.'}</p>
    <button class="primary" id="reset">تصفّح كل القصص ${icon('arrow-left')}</button></div>`
}
function navigate(){
  library=location.hash==='#library'
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash===(library?'#library':'#discover')?'page':'false'))
  filter=sort.selectedIndex=0
  search.value=''
  render()
  window.scrollTo(0,0)
}
function openReader(id,push=false){
  if(push){
    history.replaceState({...history.state,scroll:window.scrollY},'')
    history.pushState({fromBrowse:true},'',id==='jaffa'?'#jaffa':'#read/'+id)
  }
  current=stories.find(s=>s.id===id)
  const st=state(id)
  path=interactive()&&!st.done?restorePath(st):''
  index=st.done?0:st.index||0
  $('#browse').hidden=true
  reader.hidden=false
  document.title=current.title+' | ورّاق'
  read()
}
function restoreBrowse(){
  reader.hidden=true
  $('#browse').hidden=false
  document.title='ورّاق | قصص عربية قصيرة'
  if(library!==(location.hash==='#library'))navigate()
  else render()
  window.scrollTo(0,history.state?.scroll||0)
  ;($(`[data-read="${current.id}"]`)||$('#catalog')).focus({preventScroll:true})
}
function closeReader(){
  if(history.state?.fromBrowse) history.back()
  else{
    history.replaceState(null,'','#discover')
    restoreBrowse()
  }
}
function route(){
  const target=location.hash==='#jaffa'?'jaffa':location.hash.startsWith('#read/')?location.hash.slice(6):''
  if(stories.some(s=>s.id===target))openReader(target)
  else if(!reader.hidden)restoreBrowse()
  else if(location.hash!=='#catalog')navigate()
}
function updateZoomControls(){
  $('#increase').disabled=!$('#map').hidden||font>=32
  $('#decrease').disabled=!$('#map').hidden||font<=20
}
function toggleMap(open){
  $('#map').hidden=!open
  $('article').hidden=open
  $('#prev').disabled=open||index===0
  $('#routes').setAttribute('aria-expanded',String(open))
  $('#routes').innerHTML=open?icon('book-open')+'القصة':icon('route')+'المسارات'
  if(open)$('#mapTitle').focus()
  updateZoomControls()
}
function read(){
  const st=state(current.id)
  if(interactive()){
    index=path.length
    st.path=path
  }
  toggleMap(false)
  reader.classList.toggle('adventure',interactive())
  $('#rTitle').textContent=current.title
  $('#readerSave').innerHTML=bookmark(current)
  $('progress').max=current.pages.length
  $('progress').value=index+1
  $('#options').hidden=$('#sceneTitle').hidden=!interactive()
  $('#next').hidden=false
  $('#routes').hidden=true
  $('#next').innerHTML=index===current.pages.length-1?'أنهيت القراءة '+icon('check'):'التالية '+icon('arrow-left')
  if(interactive())showScene(current,st,path)
  else{
    $('#prev').innerHTML=icon('arrow-right')+'السابقة'
    illustrate(current.id,index)
    $('#passage').textContent=current.pages[index]
    $('#page').textContent=`صفحة ${index+1} من ${current.pages.length}`
  }
  const passage=$('#passage')
  const paragraphs=passage.textContent.split('\n\n').map(text=>{
    const line=document.createElement('span')
    line.textContent=text
    return line
  })
  passage.replaceChildren(...paragraphs)
  $('article').scrollTop=0
  ;(interactive()?$('#sceneTitle'):$('article')).focus({preventScroll:true})
  Object.assign(st,{index,started:true,done:false})
  store()
}
function applyPreferences(){
  font=Math.max(20,Math.min(32,preferences.font||24))
  $('#passage').style.fontSize=font+'px'
  updateZoomControls()
  reader.classList.toggle('night',!!preferences.night)
  $('#theme').setAttribute('aria-pressed',String(!!preferences.night))
  $('#theme').innerHTML=icon(preferences.night?'sun':'moon')
}
applyPreferences()
$('#theme').onclick=()=>{preferences.night=!preferences.night;applyPreferences();store()}
$('#increase').onclick=()=>{preferences.font=font+2;applyPreferences();store()}
$('#decrease').onclick=()=>{preferences.font=font-2;applyPreferences();store()}
$('#routes').onclick=()=>toggleMap($('#map').hidden)
$('#prev').onclick=()=>{
  if(interactive())path=path.slice(0,-1)
  else index--
  read()
}
$('#next').onclick=()=>{
  if(index+1<current.pages.length){index++;read();return}
  state(current.id).done=true
  store()
  closeReader()
  if(storage)toast('أُضيفت القصة إلى «المكتملة»')
}
reader.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  if(!$('#map').hidden&&e.key==='Escape'){
    e.preventDefault()
    toggleMap(false)
    $('#routes').focus()
  }else if(e.key==='Escape')closeReader()
  else if(e.key==='ArrowRight'&&!$('#prev').disabled)$('#prev').click()
  else if(e.key==='ArrowLeft'&&!interactive()&&index+1<current.pages.length)$('#next').click()
})
$('#close').onclick=closeReader
document.addEventListener('click',e=>{
  const btn=e.target.closest('button,a')
  if(!btn)return
  const {filter:f,save,read:id}=btn.dataset
  if(f!=null){
    filter=Number(f)
    render()
    $(`[data-filter="${f}"]`).focus({preventScroll:true})
  }else if(save){
    const st=state(save)
    st.saved=!st.saved
    store()
    if(storage)toast(st.saved?'حُفظت القصة في مكتبتي':'أُزيلت القصة من المحفوظة')
    if(!reader.hidden)$('#readerSave').innerHTML=bookmark(current)
    else render()
    ;(document.querySelector((!reader.hidden?'#reader ':'')+`[data-save="${save}"]`)||$('#catalog')).focus({preventScroll:true})
  }else if(btn.hasAttribute('data-path')){
    path=btn.dataset.path
    read()
  }else if(id){
    openReader(id,true)
  }else if(btn.id==='reset'||(btn.hash&&btn.hash!=='#catalog')){
    e.preventDefault()
    const hash=btn.hash||'#discover'
    if(location.hash===hash)navigate()
    else location.hash=hash
  }
})
search.oninput=render
sort.onchange=render
window.onpopstate=route
window.onkeydown=e=>{
  if(e.key==='/'&&reader.hidden&&document.activeElement!==search){e.preventDefault();search.focus()}
}
navigate()
if(location.hash)route()
