import {icon} from './icons.js'
import {illustrate} from './reader.js'
import {art} from './art.js'

// A path is the sequence of the reader's decisions. The first path preserves
// the letter and the lemon tree ending from the original three-page edition.
const jaffa = {
  '': {title:'موعد على الرصيف', image:'jaffa', choices:[
    ['أفتح العلبة','mail'], ['أتّجه إلى المنارة','compass']
  ]},
  a: {title:'رسالة بخطّي', image:'letter', choices:[
    ['أقلب الورقة','rotate-ccw'], ['أسألها عن أبي','book-open']
  ]},
  b: {title:'وميض في العتمة', image:'beacon',
    text:'صعدتُ الدرج الحلزونيّ، والمرأة خلفي تحمل العلبة. على الجدار صورة لأبي، وبجوارها جهاز لاسلكيّ قديم. انبعث منه صوت متقطّع ينادي اسمي.\n\nأشارت المرأة إلى البحر. كان قارب صغير يردّ على ضوء المنارة بومضتين قصيرتين.',
    choices:[['أردّ عبر اللاسلكي','radio'], ['أرسل ومضتين بالقنديل','sparkles']]},
  aa: {title:'شجرة الليمون', image:'lemon'},
  ab: {title:'ساعي بريد البحر', image:'post',
    text:'قالت إنّ أبي كان يجمع رسائل الأطفال كلّ خميس ويأخذها إلى المنارة. هناك، في ضوء المصباح، كان يرسم لكلّ طفل جوابًا.\n\nفتحت جيب معطفي. في البطانة شقّ صغير، وفيه قلم أبي. سألتها إن كان في الميناء أطفال ينتظرون ردًّا. أخرجت من القارب كيسًا كاملًا.'},
  ba: {title:'صوت من القارب', image:'boat',
    text:'«هنا يونس». صمت الجهاز لحظات، ثم سمعت امرأة تضحك. «أخيرًا! منذ متى وصوتك يشبه صوت أبيك؟»\n\nعلى الرصيف انتظرتُ امرأةً لا أعرف من ملامحها إلّا ما حفظته من صورة قديمة. حين رست أخذتني من يدي وسألتني إن كانت شجرة الليمون ما زالت في مكانها.'},
  bb: {title:'خريطة الضوء', image:'lights',
    text:'أرسلت ومضتين، فأضاءت نافذة على التلّ، ثم أخرى عند السوق. توالت الأضواء حتّى رسمت طريقًا يصل الميناء ببيتنا.\n\nفتحت المرأة العلبة. في داخلها رسم للمدينة بالثقوب ذاتها. قالت إنّ أبي علّمهم الإشارة يوم رحل آخر مرّة. رفعت القنديل عاليًا. هذه المرّة كان دوري أن أدلّ العائدين على الطريق.'}
}
const endings=Object.keys(jaffa).filter(k=>k.length===2)
const $=sel=>document.querySelector(sel)
export function restorePath(st){
  // Migrate saved positions from the linear version.
  return Object.hasOwn(jaffa,st.path??'invalid') ? st.path : 'aa'.slice(0,st.index||0)
}
export function showScene(story,st,path){
  const scenes=story.tree??jaffa
  const scene=scenes[path]
  const found=st.found??=[]
  if(!scene.choices&&!found.includes(path))found.push(path)
  illustrate(story.id,path.length,scene.image)
  $('#sceneTitle').textContent=(scene.choices?'':'النهاية · ')+scene.title
  $('#passage').textContent=scene.text??story.pages[path.length]
  $('#options').innerHTML=scene.choices?
    `<strong>ماذا أفعل الآن؟</strong>`+scene.choices.map(([text,symbol],i)=>
      `<button data-path="${path+'ab'[i]}">${icon(symbol,21)}${text}${icon('arrow-left',18)}</button>`).join(''):
    `<p>${icon('book-open-check')} اكتشفت ${found.length} من 4 نهايات</p>
    <button data-path="">${icon('rotate-ccw')} جرّب مسارًا آخر</button>`
  $('#page').textContent=`مشهد ${path.length+1} من 3`
  $('#prev').innerHTML=icon('arrow-right',18)+'رجوع'
  $('#next').hidden=!!scene.choices
  $('#routes').hidden=!scene.choices
  $('#map').innerHTML=`<h2 id="mapTitle" tabindex="-1">مسارات القصة</h2>
    <p>اكتشفت ${found.length} من 4 نهايات. اضغط على نهاية اكتشفتها لقراءتها مجددًا.</p>
    <button class="root" data-path="">${icon('git-fork')} العودة إلى بداية القصة</button>
    <div class="branches">${['a','b'].map((branch,i)=>`<div>
      <strong>${scenes[''].choices[i][0]}</strong>
      ${endings.filter(k=>k[0]===branch).map(k=>found.includes(k)?
        `<button data-path="${k}">${art(scenes[k].image)}${scenes[k].title}</button>`:
        `<div class="locked">${icon('lock-keyhole')}نهاية مخفيّة</div>`).join('')}
    </div>`).join('')}</div>`
}
