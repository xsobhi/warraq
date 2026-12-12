import {stories} from './stories.js'
import {icon} from './icons.js'
import {art} from './art.js'

const $ = s=>document.querySelector(s)
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const search=$('#query'), sort=$('select'), dialog=$('dialog')
const tabs=['الكل','واقعي','خيال','غموض','مغامرة']
const shelf=['المحفوظة','أتابع قراءتها','المكتملة']
const key='warraq.v1'
let data={},library=false,filter=0,current,index,font=24,timer,storage=true
try { data=JSON.parse(localStorage.getItem(key)) || {} } catch { storage=false }
const state=id=>data[id]??={}
const clean=s=>s.replace(/[\u0640\u064B-\u065F]/g,'').replace(/[إأآ]/g,'ا').trim()
const length=s=>s.pages.join(' ').split(/\s+/).length
const time=s=>length(s)>115?'دقيقتان':'دقيقة واحدة'
function toast(text){
  clearTimeout(timer)
  const el=$('#toast')
  ;(dialog.open?dialog:document.body).append(el)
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
    <div class="pick">${icon('sparkles',18)} اختيار ورّاق</div>
    <h2>${s.title}</h2><p>${s.intro}</p>
    <div class="actions"><button class="primary" data-read="${s.id}">${icon('book-open')}${progress.done?'اقرأ مجددًا':progress.started?'تابع القراءة':'ابدأ القراءة'}${icon('arrow-left',18)}</button>
    ${bookmark(s,'wide')}</div></div>`
}
function card(s){
  const st=state(s.id)
  let status=st.done?'اكتملت':st.started?'صفحة '+(st.index+1)+' من '+s.pages.length:time(s)
  return `<div class="card"><button class="open" data-read="${s.id}">
    <span class="cover">${art(s.id)}</span>
    <strong>${s.title}</strong><span class="meta">${s.genre}<b>·</b>${icon(st.done?'book-open-check':st.started?'history':'clock-3',16)}${status}</span>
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
function read(){
  $('#rTitle').textContent=current.title
  $('#readerSave').innerHTML=bookmark(current)
  $('#banner').innerHTML=index===0?art(current.id):''
  $('#passage').textContent=current.pages[index]
  $('progress').max=current.pages.length
  $('progress').value=index+1
  $('#prev').disabled=index===0
  $('#page').textContent=`صفحة ${index+1} من ${current.pages.length}`
  $('#next').innerHTML=index===current.pages.length-1?'أنهيت القراءة '+icon('check'):'التالية '+icon('arrow-left')
  $('article').scrollTop=0
  Object.assign(state(current.id),{index,started:true,done:false})
  store()
}
function resize(delta){
  font=Math.max(20,Math.min(32,font+delta))
  $('#passage').style.fontSize=font+'px'
  $('#increase').disabled=font>=32
  $('#decrease').disabled=font<=20
}
$('#increase').onclick=()=>resize(2)
$('#decrease').onclick=()=>resize(-2)
$('#prev').onclick=()=>{index--;read()}
$('#next').onclick=()=>{
  if(index+1<current.pages.length){index++;read();return}
  state(current.id).done=true
  store()
  dialog.close()
  if(storage)toast('أُضيفت القصة إلى «المكتملة»')
}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{
  document.body.append($('#toast'))
  render()
  ;($(`[data-read="${current.id}"]`)||$('#catalog')).focus({preventScroll:true})
}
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
    if(dialog.open)$('#readerSave').innerHTML=bookmark(current)
    else render()
    ;(document.querySelector((dialog.open?'dialog ':'')+`[data-save="${save}"]`)||$('#catalog')).focus({preventScroll:true})
  }else if(id){
    current=stories.find(s=>s.id===id)
    const st=state(id)
    index=st.done?0:st.index||0
    dialog.showModal()
    read()
  }else if(btn.id==='reset'||(btn.hash&&btn.hash!=='#catalog')){
    e.preventDefault()
    const hash=btn.hash||'#discover'
    if(location.hash===hash)navigate()
    else location.hash=hash
  }
})
search.oninput=render
sort.onchange=render
window.onhashchange=()=>{if(location.hash!=='#catalog'){if(dialog.open)dialog.close();navigate()}}
window.onkeydown=e=>{
  if(e.key==='/'&&!dialog.open&&document.activeElement!==search){e.preventDefault();search.focus()}
}
navigate()
