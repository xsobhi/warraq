// Second and third scenes for the eight linear stories. Coordinates match art.js.
export function illustrations({many,path,dot,box,group,stars,town,grove,boat,waves,birds,pine,ink,gold,ivory}) {
  const panel=(a,b,d)=>[a,b,d]
  const fruit=(x,y,r)=>dot('#fa7324',x,y,r)+dot('#ffbb38',x-4,y-5,r*.64)
  const glass=(x,y,k)=>group(x,y,k,path('#fff8cb','M-33 -80H33L24 0H-24Z')+
    path('#f68720','M-27 -68H27L20 -6H-20Z')+box('#ffca42',-15,-61,6,47)+fruit(16,-77,14))
  const juice=town(-15,177,1.55,'#e08754','#963e29',ivory)+dot('#ffe19b',102,60,35)
    +box('#a74731',0,169,480,120)+many(10,i=>box('#843924',i*54,169,4,125))
    +box('#16584e',54,0,14,185)+box('#16584e',405,0,14,185)+box(ivory,0,158,480,16)
    +glass(123,218,1.1)+glass(210,240,1.42)+glass(302,216,1.05)+fruit(366,221,28)+fruit(331,245,21)
  const tap=box('#12685f',0,191,480,89)+waves(199,'#63bba7')
    +many(6,i=>box('#f69a59',i*84,0,79,185))+box('#a55236',0,90,480,5)
    +path('#165569','M0 68H206Q245 68 245 110V127H205V112H0Z')+box('#1e4150',189,109,70,19)
    +box('#1e4150',108,32,14,45)+box('#234962',71,29,88,14)+box('#9fe4df',210,128,30,89)
    +many(5,i=>dot('#c7f5e3',186+i*18,207+(i*7%16),7))
    +group(350,119,1,dot('#13598b',0,-44,28)+dot('#fca95f',0,-44,14)+box('#13598b',-8,-20,16,75)+box('#13598b',0,34,32,13))
    +fruit(91,220,32)+fruit(39,234,21)
  const glint=(x,y,k)=>group(x,y,k,dot('#ffd55944',0,0,42)+path('#fff0a8','M0 -46L8 -8L34 0L8 9L0 44L-8 9L-34 0L-8 -8Z'))
  const jar=stars+town(-25,238,1.58,'#372650','#231935',gold)+box('#221731',0,213,480,74)
    +box('#b16132',208,36,64,41)+path('#90cae1','M205 63H275V91L310 119V230H170V119L205 91Z')
    +path('#204668','M214 73H266V98L301 126V222H179V126L214 98Z')
    +glint(240,160,1.1)+dot(ivory,283,136,6)+dot(ivory,195,192,4)
  const falling=birds(48,102,.6)+many(9,i=>glint(55+i*46,41+Math.sin(i*2)*22,.4))
    +path('#fff3bc99','M267 19L187 154L209 155Z')+glint(198,148,.84)
    +town(-20,290,1.6,'#a35850','#683844',gold)+town(168,280,1.3,'#da8561','#893c44',ivory)
  const photo=(x,y,k,skin,hair)=>group(x,y,k,box('#fff7d9',-49,-58,98,124)+box('#86b8b2',-42,-51,84,97)
    +dot(hair,0,-13,30)+dot(skin,0,-5,25)+path(hair,'M-27 -18Q-1 -54 27 -18L14 -9L-4 -20L-18 -9Z')
    +dot(ink,-10,-6,2.4)+dot(ink,10,-6,2.4)+path('#ad4935','M-9 4Q0 14 9 4Z')
    +path('#21546b','M-34 46Q-30 20 -8 19H8Q30 20 34 46Z'))
  const paper=box('#562f2f',0,180,480,100)+box('#ffeab9',99,32,280,212)+box('#7e3030',116,50,245,23)
    +many(12,i=>box('#90684f',241,86+i*12,i%3?116:99,5))+photo(175,153,1.03,'#e7a46d','#482c21')
    +box('#90684f',123,221,100,6)
  const hat=box('#793c34',102,0,296,280)+box('#b26643',119,0,262,280)+box('#7e432f',145,23,210,204)
    +dot(gold,354,162,12)+box(ink,222,42,12,63)+dot(ink,228,48,13)
    +path('#797e81','M136 155L164 74Q175 61 203 73L242 76Q295 56 303 88L320 161Z')
    +box('#353643',150,128,164,27)+path('#a5a9a7','M107 154Q240 142 347 154Q342 189 240 190Q118 187 107 154')
  const cave=path('#1e1d32','M0 0H480V280H0ZM75 0L168 60L322 58L400 0Z')
    +path('#874833','M0 0L152 58L115 110L157 181L91 280H0ZM480 0L365 33L330 106L375 211L306 280H480Z')
    +box('#bb6b37',187,26,12,254)+box('#bb6b37',281,26,12,254)+many(9,i=>box(gold,193,44+i*30,91,9))
    +dot('#ffc968',152,35,31)+dot('#874833',152,35,19)
  const river=dot('#fff4ab',240,126,60)+box('#1f827f',0,158,480,130)+waves(163,'#7bd8c3')+boat(260,188,1.3)
    +path('#22233b','M0 0H480V280L351 214L398 155L337 61L248 36L161 52L99 97L140 167L39 280H0Z')
    +many(6,i=>box('#614048',0,145+i*25,48+i*18,25))
  const sea=box('#176186',0,158,480,127)+waves(164,'#6dc8d9')
  const notes=many(3,i=>group(250+i*62,65+i%2*36,.8,dot(ivory,-8,0,10)+box(ivory,-2,-44,5,45)+path(ivory,'M1 -44L22 -37V-23L0 -29Z')))
  const oud=stars+sea+notes+path('#e5a667','M0 189L349 280H0Z')
    +'<g transform="translate(154 143) rotate(34)">'+path('#874325','M0 -66Q-132 83 0 101Q132 83 0 -66')
    +path('#efa956','M0 -52Q-112 83 0 91Q112 83 0 -52')+box('#633922',-10,-113,20,104)+dot('#492929',0,24,24)
    +box('#512b21',-26,65,52,10)+many(5,i=>box(ivory,i*4-8,-111,1,180))+'</g>'
  const tail=(x,y,k)=>group(x,y,k,path('#142e55','M-22 0Q-16 -46 -87 -86Q-32 -88 0 -55Q32 -88 87 -86Q16 -46 22 0Z'))
  const duet=dot(ivory,126,98,54)+sea+tail(175,169,1.4)+tail(320,199,.73)+notes
    +many(15,i=>dot(ivory,235+i*11,201-Math.abs(Math.sin(i*.7))*43,2+i%4))
  const chest=box('#402338',69,28,342,216)+many(9,i=>group(80+i%3*108,38+Math.floor(i/3)*65,1,
    box('#b06438',0,0,102,58)+box('#dc9251',6,6,90,46)+dot('#81452e',50,29,10)+dot(gold,50,26,7)))
    +photo(255,157,1.31,'#df9462','#52271c')
  const memories=many(9,i=>box('#94513a',i*58,0,54,280))+many(4,i=>group(72+i*111,126+i%2*37,1,
    '<g transform="rotate('+(i%2?9:-9)+')">'+photo(0,0,1.14,['#f2bd8c','#ad6642','#e1a579','#ca8650'][i],i%2?ink:'#5d3925')+'</g>'))
  const bridge=grove(141,'#648889')+grove(196,'#315760')+many(27,i=>group(i*19,61+Math.sin(i*.125)*53,1,
    box('#694835',0,0,20,5)+box('#aa6535',0,64,18,11)+box('#694835',0,0,3,68)))
    +pine(38,40,1.74,ink)+pine(453,22,1.92,ink)
  const branch=bridge+path('#4b382d','M481 0L353 87L267 51L345 99L261 159L350 120L480 55Z')
    +many(7,i=>dot('#167668',318+i*23,36+Math.sin(i)*28,33))
  const desk=stars+town(0,208,1.5,'#433552','#26283d',gold)+box('#213047',0,200,480,80)
    +path('#ffcd6344','M203 8L32 249H440L279 8Z')+box('#844326',64,220,351,60)
  const study=desk+path(ivory,'M100 121L191 114L240 131L289 114L380 121L349 222H129Z')+box('#deac62',238,130,4,88)
    +many(7,i=>box('#bc8148',150,136+i*11,68,4)+box('#bc8148',260,136+i*11,68,4))
    +'<g transform="rotate(32 288 203)">'+box('#bc392b',278,90,13,120)+path('#492631','M278 210H291L284 232Z')+'</g>'
  const lamp=stars+town(0,221,1.55,'#393354','#1d1b3d',gold)+box('#161e31',0,218,480,62)
    +dot('#ffce6244',245,120,112)+dot('#ffce6266',245,120,76)+box(ink,235,0,20,78)
    +path('#122d42','M180 87L245 46L310 87Z')+box(ink,198,85,92,86)+box('#ffdc71',208,88,72,72)
    +dot(ivory,244,124,27)+box(ink,242,86,5,84)+box(ink,190,166,108,10)
  return {
    juice:panel('#59bcae','#ffc17d',juice),tap:panel('#efc980','#eb844c',tap),
    jar:panel('#111c41','#a55389',jar),falling:panel('#4890b0','#ffe2ab',falling),
    paper:panel('#33535b','#8bc2b2',paper),hat:panel('#59434b','#ed8b4c',hat),
    cave:panel('#ffdf8e','#bf5933',cave),river:panel('#126061','#66cfb8',river),
    oud:panel('#252544','#317fa0',oud),duet:panel('#df644d','#ffcb71',duet),
    chest:panel('#17464f','#6eaaa4',chest),memories:panel('#602d32','#995036',memories),
    bridge:panel('#8ab4c2','#f7f0dc',bridge),branch:panel('#6ba9b2','#ffe8ac',branch),
    study:panel('#172448','#935274',study),lamp:panel('#171c46','#864967',lamp)
  }
}
