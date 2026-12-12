import {stories} from './stories.js'
import {art} from './art.js'

const pages={
  orange:['orange','juice','tap'],star:['star','jar','falling'],
  train:['train','paper','hat'],sand:['sand','cave','river'],
  whale:['whale','oud','duet'],key:['key','chest','memories'],
  peak:['peak','bridge','branch'],home:['home','study','lamp']
}
const descriptions={
  jaffa:'قارب شراعي يقترب من منارة يافا عند الغروب',letter:'ورقة تطلّ من ظرف مفتوح عند الميناء',
  beacon:'المنارة تضيء البحر وقاربًا صغيرًا',lemon:'أغصان الليمون تحيط بمدخل البيت',
  post:'رسائل مفتوحة تنتظر من يجيب عنها',boat:'قارب يعود إلى الشاطئ على ضوء الشروق',
  lights:'مصابيح البيوت تضيء الميناء تباعًا',orange:'شجرتا برتقال تحيطان بقوس الفناء',
  juice:'أكواب عصير البرتقال على حافّة النافذة',tap:'مفتاح صغير وماء يتدفّق في فناء الدار',
  star:'بسطة مضيئة تحت نجمة في السوق',jar:'نجمة تضيء قارورة زجاجية في الليل',falling:'نجمة تهبط من السماء فوق المدينة',
  train:'قطار أحمر يمرّ بين أشجار الصنوبر',paper:'صورة شاب في صفحة المفقودات',hat:'قبعة رماديّة معلّقة على الباب',
  sand:'مسافرون يبحثون بين الكثبان',cave:'حلقة ذهبيّة وسلّم ينزل بين الصخور',river:'قارب على نهر مخفيّ في كهف',
  whale:'ذيل حوت يغوص تحت ضوء القمر',oud:'عود ونغمات على الشاطئ',duet:'حوت صغير يعزف مع حوت كبير',
  key:'مفتاح أزرق في مدخل العمارة',chest:'صورة لطفل أمام خزانة الأدراج',memories:'صور الأطفال على طاولة الجيران',
  peak:'قمّتان فوق غابة ضبابيّة',bridge:'جسر خشبي معلّق بحبال بين الأشجار',branch:'غصن يلامس حبل الجسر',
  home:'مصباح يضيء شارعًا هادئًا',study:'دفتر وقلم في بقعة ضوء',lamp:'مصباح جديد فوق الرصيف'
}
for(const story of stories.filter(s=>s.panels)){
  pages[story.id]=story.panels.map(([,alt],i)=>{
    const key=i?story.id+i:story.id
    descriptions[key]=alt
    return key
  })
}
export function illustrate(story,index,scene){
  const key=scene??pages[story][index]
  const banner=document.querySelector('#banner')
  banner.innerHTML=art(key)
  banner.dataset.scene=key
  banner.setAttribute('aria-label',descriptions[key])
}
