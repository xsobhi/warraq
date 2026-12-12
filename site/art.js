import {stories} from './stories.js'
import {motifs} from './motifs.js'
import {illustrations} from './illustrations.js'
// Original vector illustrations. All coordinates use a 480 × 280 canvas.
const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const path=(fill,d)=>`<path fill="${fill}" d="${d}"/>`
const dot=(fill,cx,cy,r)=>`<circle fill="${fill}" cx="${cx}" cy="${cy}" r="${r}"/>`
const box=(fill,x,y,w,h)=>`<rect fill="${fill}" x="${x}" y="${y}" width="${w}" height="${h}"/>`
const group=(x,y,k,content)=>`<g transform="translate(${x} ${y}) scale(${k})">${content}</g>`
const gold='#ffdc94', ink='#102f41', ivory='#fff4cd'
const stars=many(56,i=>dot(ivory,(i*133.1)%478,(i*i*17.3)%170,0.5+i%3*.45))
const birds=(x,y,k=1,c=ink)=>group(x,y,k,many(5,i=>group(i*27,(i*i*9)%33,1-i*.1,
  path(c,'M0 0Q9 -1 13 6Q20 0 29 3Q19 3 12 10Q8 3 0 0'))))
const town=(x,y,k,wall,shade,light)=>group(x,y,k,many(14,i=>{
  let h=24+i*17%43
  return group(i*24,-h,1,(i%3===0?dot(shade,13,0,12):'')+box(wall,0,0,26,h)+box(shade,0,0,8,h)
    +box(light,12,8,4,8)+box(shade,20,8,4,8)+box(shade,13,23,7,h-23))
}))
const waves=(y,c)=>many(55,i=>box(c,(i*i*17.41)%480,y+i*7%93,4+i*17%40,1.3))
const pine=(x,y,k,c)=>group(x,y,k,path(c,'M0 0l-14 40h6l-17 32h10l-18 36h65L14 72h10L7 40h6Z')+box(c,-3,100,6,40))
const grove=(y,c)=>many(18,i=>pine(i*29,y+(i*29%36),.45+i%5*.13,c))
const boat=(x,y,k)=>group(x,y,k,path(ink,'M-40 0Q0 5 41 -4L30 9H-27Z')+box(ink,-2,-85,2,88)
  +path(ivory,'M-4 -80Q-17 -32 -37 -5L-4 -5ZM2 -66L3 -6L31 -9Z')+path('#c14926','M0 -85l-20 4 20 4Z'))
const lighthouse=group(0,0,1,
  path('#fff2cd','M104 85H126L139 202H91Z')+path('#dd8e61','M104 85H112L108 202H91Z')
  +path('#b8432d','M101 110H129L131 129H99ZM96 155H134L136 175H94Z')
  +box(ink,97,81,36,6)+box(ink,103,60,24,21)+box(gold,106,63,18,14)+box(ink,114,60,2,20)
  +box(ink,114,43,2,15)+path(ink,'M98 61L115 48L132 61Z')+box(ink,111,178,9,24)+box(ink,112,135,6,12))
const sea=box('#438e95',50,182,440,100)+waves(185,'#a5cfbf')+
  many(22,i=>box('#ffdd91',320+Math.sin(i*12)*i,182+i*4,50-i*1.6,2))
const jaffa = dot('#fff6c8',340,125,54)+birds(180,45,.8)+birds(395,86,.44)
  +path('#df9671','M0 108Q65 130 147 158T290 186H0Z')+sea
  +town(74,191,.56,'#d67548','#914338',ivory)+town(-62,206,.69,'#ffcb86','#be6345',ink)
  +lighthouse+pine(76,112,.65,'#145260')+pine(56,126,.57,ink)
  +town(-149,227,.98,'#ffe2ac','#bf5637','#215066')
  +path('#215663','M0 212L119 201L187 211L210 229L138 234L86 256L0 274Z')
  +path(ink,'M0 186L47 207L77 218L120 217L160 237L198 247L110 250L87 266L0 295Z')
  +boat(313,230,.93)+boat(422,201,.33)+waves(245,'#226575')+path(ink,'M0 248Q60 240 173 280H0Z')
const orange=dot('#fff4ab',271,123,62)+town(52,227,1.1,'#ffd57d','#df7840','#5b4130')
  +path('#b34825','M0 0H480V280H370V149A130 130 0 0 0 110 149V280H0Z')
  +path('#ef9451','M0 0H480V280H396V157A156 156 0 0 0 84 157V280H0Z')
  +box('#a43c20',0,230,480,55)+box('#ffe4a0',0,227,480,6)+birds(225,71,.52)
  +many(2,i=>`<g transform="${i?'translate(480 12) scale(-.84 .9)':''}">`+
    path('#422d24','M30 0Q56 90 23 280H68Q54 140 70 84L160 28L48 60Z')+
    many(35,j=>dot(['#113e32','#21523b','#426b36'][j%3],(j*j*17)%182,85-Math.sin(j*4)*60-j%165,19+j%18))+
    many(16,j=>dot('#ff8222',18+(j*43)%157,17+(j*59)%124,10+j%5)+dot('#ffbc36',14+(j*43)%157,14+(j*59)%124,4))+'</g>')
const star=stars+dot('#fff0be',352,62,32)+dot('#302955',365,52,32)
  +path('#9476a6','M0 208L100 130L190 170L304 115L480 209V280H0Z')
  +town(0,246,1.5,'#402e57','#271c40',gold)
  +path('#151933','M0 229L230 198L480 227V280H0Z')+box('#8d4651',175,134,126,76)
  +path('#ffb950','M152 139L238 80L325 139Z')+box('#ffc86a',185,142,106,55)
  +many(4,i=>box('#492737',186+i*32,140,6,64)+dot(ivory,202+i*31,165,7))
  +path(ivory,'M238 22L242 46L258 50L242 53L238 76L234 53L218 50L234 46Z')
const train=dot('#ffe6af',155,129,50)+grove(98,'#467579')+grove(130,'#204648')
  +box('#102f39',0,216,480,80)+path('#91735b','M170 220L450 280H240Z')
  +many(3,i=>group(50+i*65,180-i*10,.46+i*.18,box('#8f3321',0,0,143,80)+box('#efb36a',0,47,142,8)
    +many(5,j=>box('#ffda8b',5+j*28,9,21,30))))
  +group(266,129,1,path('#ba452d','M0 106V21Q0 0 24 0H86Q105 0 105 22V106Z')+box('#242d34',7,17,91,38)
    +box('#ffbe73',48,17,6,38)+box('#ffbd72',0,62,105,6)+dot(gold,53,81,10)+box(ink,0,100,106,11))
  +pine(440,28,2,ink)+pine(20,73,1.6,ink)+birds(141,54,.63)
const sand=dot('#ffefae',300,106,62)+birds(90,64,.55)
  +path('#df753d','M0 108Q87 98 276 165L480 113V280H0Z')
  +path('#faad54','M0 213Q170 130 247 148T480 110V280H0Z')
  +path('#ad4230','M0 152Q99 120 262 197T480 129V280H0Z')
  +path('#662636','M0 266Q173 175 368 167L480 170V280H0Z')
  +many(3,i=>group(226+i*35,160-i*4,1-i*.1,dot(ink,0,0,5)+path(ink,'M-4 3L-9 24H8L4 3Z')+box(ink,10,5,2,23)))
const whale=stars+dot(ivory,132,100,46)+box('#22788f',0,169,480,120)+waves(165,'#70bbbf')
  +path('#0d2f50','M180 199Q276 178 279 102Q228 88 209 38Q265 33 298 74Q346 33 393 56Q343 68 315 112Q302 185 346 202Z')
  +path('#115777','M0 197Q100 163 257 216T480 184V280H0Z')+waves(212,'#52a4ac')
const key=path('#164450','M0 0H480V280H340V134A100 100 0 0 0 140 134V280H0Z')
  +town(100,265,.8,'#196170','#134554',gold)+group(240,110,1,dot('#123c61',0,0,32)+dot('#ffd584',0,0,17)
    +box('#123c61',-7,30,14,81)+box('#123c61',0,96,26,13)+box('#123c61',0,74,19,12))
  +many(8,i=>box('#286473',i%2*370,12+Math.floor(i/2)*67,110,54))
const peak=dot(ivory,134,88,49)+path('#457581','M0 244L200 55L280 166L341 93L480 255V280H0Z')
  +path('#e9f4e3','M126 126L200 55L250 125L200 95L189 114L172 101Z')
  +grove(140,'#265560')+grove(179,ink)+pine(396,43,1.86,ink)+birds(261,62,.6)
const home=stars+town(-40,256,1.7,'#574062','#352d48',gold)+town(-8,292,1.5,'#162a42','#0f1e30','#fdaf50')
  +box(ink,268,69,7,188)+path(ink,'M226 81L268 56L305 81Z')+box(gold,241,81,27,42)+dot('#ffb63344',253,99,77)

const envelope=group(238,143,1,
    path('#b4502e','M-104 -11L0 -93L104 -11V78H-104Z')+box(ivory,-85,-65,170,134)
    +many(7,i=>box('#c8b296',-63,-46+i*12,125-i%2*34,3))
    +path('#df8853','M-104 -12L0 40L104 -12V78H-104Z')+path('#ffb473','M-104 78L0 14L104 78Z')+dot('#973331',0,29,14))
const letter=town(0,239,1.56,'#bc6848','#844439',gold)+birds(310,66,.68)
  +box('#793c32',0,206,480,80)+envelope
const harbor=box('#15516a',0,177,480,104)+waves(181,'#54899c')
const beacon=stars+dot(ivory,351,113,36)+harbor+path('#ffe08488','M155 108L480 49V162Z')
  +group(51,43,.9,lighthouse)+path(ink,'M0 193L100 175L184 187L224 218L0 247Z')+boat(367,202,.45)
const lights=stars+town(-20,198,1.55,'#1c3552','#162343',gold)+town(122,201,.95,'#332f54','#211f3c',gold)
  +harbor+many(18,i=>box('#ffc663',i*27,179,3,7+i%4*6))+boat(220,213,.62)
const lemon=orange.replaceAll('#ff8222','#ffc924').replaceAll('#ffbc36','#fff686')
const post=box('#965538',0,0,480,280)+many(6,i=>box('#80402b',i*84,0,5,280))
  +'<g transform="rotate(-16 150 140)">'+group(-38,24,.82,envelope)+'</g>'
  +'<g transform="rotate(13 291 140)">'+group(99,13,.83,envelope)+'</g>'
  +group(116,97,.61,envelope)
const crossing=dot('#fff4b6',296,125,57)+birds(90,81,.83)+harbor+boat(258,210,1.6)+boat(123,195,.34)

const scenes={...illustrations({many,path,dot,box,group,stars,town,grove,boat,waves,birds,pine,ink,gold,ivory}),
  letter:['#66b2b6','#ffdb95',letter],beacon:['#111643','#826599',beacon],
  lights:['#151639','#bd645a',lights],lemon:['#6ec0b5','#ffe6ac',lemon],post:['#e8a069','#fcd282',post],
  boat:['#fd846d','#ffc66e',crossing],jaffa:['#faab7b','#ffe6ab',jaffa],orange:['#86c2ac','#ffe6ac',orange],
  star:['#171b45','#b56da1',star],train:['#6daba8','#ffe6b5',train],sand:['#ec7751','#ffd378',sand],
  whale:['#13294d','#639fb6',whale],key:['#f48955','#ffea95',key],peak:['#78b0bc','#ffebc5',peak],home:['#33325a','#fc9774',home]}

const settings={
  town:town(-25,259,1.63,'#e28a50','#8d443a',ivory)+birds(310,54,.7),
  desk:box('#9b5235',0,0,480,280)+many(10,i=>box('#673927',i*54,0,3,280)),
  station:train,grove:grove(96,'#297068')+grove(165,ink)
}
const palettes=[['#ed9866','#ffe797'],['#368b96','#d9e8af'],['#a34352','#ffbb77'],['#4a4b83','#e5a89a'],['#82bdd6','#fff3d4']]
function drawPanel(recipe,n){
  const [place,object]=recipe.split(':')
  const [a,b,background]=scenes[place]??[...palettes[n%palettes.length],settings[place]]
  if(!background||!motifs[object])throw new Error('Unknown illustration '+recipe)
  const tone=['#ffb847','#74d1bd','#ffd280','#ffc5a0','#fff3ce'][n%5]
  const x=place==='desk'?240:[165,298,228,190,313][n%5]
  const y=place==='desk'?143:[123,145,112][n%3]
  const k=object==='kites'?5.2:5.85+(n%7)*.09
  const mark=motifs[object]
  const silhouette=(colour,weight,shade)=>`<g stroke="${colour}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round" fill="${shade}">${mark}</g>`
  const subject=group(x,y,k,`<g transform="rotate(${(n%5-2)*5}) translate(-12 -12)">`+
    silhouette('#fff7de',2.2,ivory)+silhouette(ink,1.12,tone)+silhouette(ink,1.12,'none')+'</g>')
  return [a,b,background+box('#18294324',0,0,480,280)+subject]
}
const recipes=new Map()
stories.forEach((s,n)=>s.panels?.forEach(([recipe],i)=>recipes.set(i?s.id+i:s.id,[recipe,n*7+i])))
// The two branching covers feature landmarks at the start of each journey.
const dial=dot(ink,240,97,51)+dot(ivory,240,97,44)
  +many(12,i=>dot('#b45731',240+35*Math.cos(i*Math.PI/6),97+35*Math.sin(i*Math.PI/6),2.6))
  +path(ink,'M237 100L234 66H239L243 94L254 119L248 121Z')+dot('#a63b1e',240,97,5)
scenes.hours=['#76487c','#ffbe74',dot('#ffeb99',356,116,42)+birds(38,63,.68)
  +town(-14,225,1.54,'#bf5f4b','#8b3740',ivory)+box('#933a38',197,95,86,159)
  +box('#da7647',213,110,54,112)+box('#592d45',233,164,14,39)+dial
  +town(-10,290,1.6,'#482841','#222342',gold)]
scenes.wind=['#52afbc','#fff2bc',dot(ivory,139,92,55)+harbor
  +path('#c5813a','M37 193Q162 129 310 187L362 207H98Z')
  +path('#155855','M180 177Q182 112 131 73Q185 91 196 175Z')
  +many(7,i=>`<g transform="rotate(${i*35-116} 139 76)">${path('#197057','M139 76Q169 27 227 76Q180 56 139 76')}</g>`)
  +boat(365,215,.85)+birds(248,45,.8)]
let serial=0
export function art(id) {
  if(!scenes[id])scenes[id]=drawPanel(...recipes.get(id))
  const [a,b,drawing]=scenes[id], key='sky'+serial++
  return `<svg aria-hidden="true" class="art" viewBox="0 0 480 280" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="${key}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".76" stop-color="${b}"/></linearGradient></defs>
    <rect width="480" height="280" fill="url(#${key})"/>${drawing}</svg>`
}
