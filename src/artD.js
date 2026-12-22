// Rainbow Park and Time Town. Each sticker uses its own gradient namespace.
;(() => {
  const palette={
    red:'ff9480 ff4133 d51624', coral:'ffadb3 ff6572 d83259', yellow:'ffff87 ffdf0c f9a413',
    blue:'75d8ff 1d8afa 0f50d4', green:'9df462 33c447 0b9545', purple:'cb98ff 9742ed 6425bc',
    pink:'ffb3dc ff70b0 e94391', black:'525462 272938 0c1220', white:'f1f9ff ffffff b6d4e5',
    brown:'da9c68 9c5429 692e1a', cyan:'88fff8 2ddecc 08a6a7', gold:'fff58c ffc23d ed8523',
    orange:'ffcb70 ff8a28 f15c27', dark:'6c8ac5 3b5886 193456', cream:'fff8d8 fff5ba ffd879',
    ice:'f5ffff bee7f9 6bb4e3', sky:'5abaff 78e2f6 f7feff', night:'32256e 374fa0 9680cf',
    dawn:'7dc8ff ffd49a ffa355', dusk:'7758b5 e5719e ffb762', lawn:'9aea42 59c549 13a072',
    wood:'f5c07e e68d54 bc5a25', navy:'385877 224466 17295a', skin:'ffe8be ffd6a7 eea267',
    hair:'c87a4e 82422e 5d312b', ocean:'76efff 42bfef 1778b3', lilac:'ddd1ff ae8ef6 7164c9'
  };
  const art={},W='#fff',N='#27436b',B='#694333',Y='#ffe459';
  const c=(x,y,r,f,a=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" opacity="'+a+'"/>';
  const e=(x,y,w,h,f,a=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" opacity="'+a+'"/>';
  const rect=(x,y,w,h,r,f,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" opacity="'+a+'"/>';
  const p=(d,f,a=1)=>'<path d="'+d+'" fill="'+f+'" opacity="'+a+'"/>';
  const l=(d,f,w=3,a=1)=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" opacity="'+a+'"/>';
  const group=(t,s)=>'<g transform="'+t+'">'+s+'</g>',rot=(a,s,x=60,y=60)=>group('rotate('+a+' '+x+' '+y+')',s);
  const at=(x,y,z,s)=>group('translate('+x+' '+y+') scale('+z+')',s);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const hi=(d,w=4,a=.7)=>l(d,W,w,a);
  const star=(x,y,k,f=Y)=>at(x,y,k,p('M0-11Q2-1 10 0Q2 2 0 11Q-2 2-10 0Q-2-1 0-11',f));
  const word=(key,s)=>{
    let defs='';
    for(const [shade,colors] of Object.entries(palette)){
      const code='="'+shade+'"';
      if(!s.includes(code))continue;
      const id='d_'+key.replace(/ /g,'')+'_'+shade;
      defs+='<linearGradient id="'+id+'" x1="33%" y1="0%" x2="61%" y2="100%">'+
        colors.split(' ').map((color,i)=>'<stop stop-color="#'+color+'" offset="'+[0,46,100][i]+'%"/>').join('')+'</linearGradient>';
      s=s.split(code).join('="url(#'+id+')"');
    }
    art[key]='<defs>'+defs+'</defs><g stroke-linejoin="round" stroke-linecap="round">'+s+'</g>';
  };
  // Color names use identical paint splashes. Geometry cards use solid toy pieces.
  for (const color of ['red','yellow','blue','green','purple','pink','white','black','brown']){
    const s='M29 31C36 22 40 39 46 28C52 16 49 6 61 6C76 6 63 32 75 31C90 29 97 15 104 26C113 39 84 42 94 53C99 60 116 60 114 73C112 87 90 72 87 82C85 90 98 103 86 109C75 115 72 93 62 94C54 95 49 116 37 109C25 100 50 85 31 85C20 85 8 97 6 84C3 72 25 70 21 61C19 54 4 51 10 41C17 31 26 45 29 31Z';
    if(color==='white')word(color,p(s,'white')+l(s,'#9ebbce',2.2)+hi('M32 50Q37 41 49 40',8)+c(19,22,6,'ice')+c(107,94,5,'ice')+c(102,12,3,'ice'));
    else word(color,p(s,color)+hi('M32 50Q37 41 49 40',8,.65)+c(27,61,3.8,W,.71)+hi('M57 22Q57 17 60 14',3.5,.7)+c(19,22,6,color)+c(107,94,5,color)+c(102,12,3,color));
  }
  word('square',rect(14,18,92,92,12,'#1588a4')+rect(14,12,92,92,12,'cyan')+hi('M22 43V27Q22 20 30 20H61',5)+c(71,20,2.5,W,.74));
  word('circle',c(60,64,48,'#d75f1c')+c(60,58,48,'orange')+hi('M24 45Q32 24 53 21',6)+c(65,21,3,W,.7));
  const solid=(s,f,shade,high)=>at(0,6,1,p(s,shade))+p(s,f)+hi(high,5);
  word('triangle',solid('M53 14Q60 2 67 14L111 92Q117 103 104 103H16Q3 103 9 92Z','gold','#dc7911','M39 58L59 23'));
  word('heart',solid('M60 103C48 95 8 64 8 39C8 8 43 4 60 28C78 4 112 9 112 39C112 64 72 95 60 103Z','coral','#c52d62','M18 38Q20 23 33 23'));
  word('diamond',solid('M54 10Q60 3 66 10L109 52Q116 58 109 64L66 105Q60 112 54 105L11 64Q4 58 11 52Z','lilac','#5146a5','M24 54L56 22'));
  const numerals=[
    ['one','M29 32 57 9Q68 1 71 12V72H86Q94 72 94 80Q94 88 86 88H34Q26 88 26 80Q26 72 34 72H50V37L40 45Q33 50 27 43Q23 37 29 32Z','M32 37 57 17','blue','#174baf'],
    ['two','M27 27C38-6 96 1 94 33C93 51 69 60 54 70H87Q96 70 96 79Q96 88 87 88H33C20 88 20 76 28 68C44 52 72 45 72 33C72 21 52 19 46 34C41 44 23 39 27 27Z','M37 25Q46 10 63 13','green','#0f8f64'],
    ['three','M31 21C48-5 105 6 88 38L81 45C105 56 93 89 63 89C45 90 37 87 28 76C19 66 33 56 42 64C52 75 72 74 72 63C72 56 65 54 56 54C42 54 42 38 55 38C63 38 70 36 70 30C70 22 54 21 45 31C37 41 24 30 31 21Z','M39 22Q48 11 63 13','coral','#c63c54'],
    ['four','M58 11Q62 5 71 6Q83 6 83 16V52H91Q99 52 99 61Q99 70 91 70H83V79Q83 89 73 89Q63 89 63 79V70H29Q14 70 22 54ZM63 32 45 52H63Z','M35 47 60 18','purple','#57239a'],
    ['five','M35 13Q36 7 45 7H81C94 7 94 24 81 24H52L51 36C93 21 114 83 66 89C45 91 28 85 26 73C24 67 32 60 41 66C58 77 75 73 73 61C72 50 60 47 47 54C36 59 27 52 30 43Z','M39 33 42 14H68','orange','#cd591c']
  ];
  numerals.forEach(([name,path,high,f,shadow],i)=>word(name,at(0,4,1,p(path,shadow))+p(path,f)+hi(high,4)+repeat(i+1,j=>c(60+(j-i*.5)*17,105,6.5,f))));
  word('stripes',rot(-10,rect(10,18,100,91,16,'#c59353')+rect(10,13,100,91,16,'cream')+
    ['red','orange','yellow','green','blue','purple'].map((v,i)=>rect(16,20+i*13.5,88,10,4,v)).join('')+hi('M21 24H62',3,.6)));

  const ticks=(x,y,r,f)=>repeat(12,i=>rot(i*30,l('M'+x+' '+(y-r)+'v'+(i%3===0?5:2),f,i%3===0?3.7:2.5),x,y));
  const hands=(x,y)=>l('M'+(x-13)+' '+(y-9)+'L'+x+' '+y+'l18 -14',N,5)+c(x,y,4,'red');
  word('watch',rot(18,rect(39,4,42,112,11,'blue')+rect(46,4,28,112,8,'#7bd2fd',.38)+rect(93,50,10,18,4,'gold')+
    c(60,62,40,'#417fb1')+c(60,59,40,'ice')+c(60,59,34,W)+ticks(60,59,27,'#5094c5')+hands(60,59)+hi('M27 48Q31 34 47 27',4)));
  word('calendar',rot(-7,rect(10,17,100,93,13,'#508ac5')+rect(10,14,100,90,12,'ice')+rect(13,21,94,78,10,W)+
    p('M10 40V25Q10 13 22 13H98Q110 13 110 25V40Z','red')+hi('M18 24Q20 19 25 19H92',3,.42)+
    [33,87].map(x=>c(x,25,7,'#b23630')+rect(x-4.5,5,9,23,5,'navy')+rect(x-2.3,6,2.4,18,1,'#99d6ff')).join('')+
    repeat(15,i=>rect(21+16*(i%5),49+16*Math.floor(i/5),12,10,3,i===8?'red':i%5===4?'#ffa7a7':'#a3c6ea'))+l('M70 69 74 73 83 61',W,3)));
  word('hourglass',p('M25 14Q22 44 52 59Q23 77 25 104H95Q97 77 68 59Q97 39 95 14Z','ice')+
    p('M32 21Q31 41 56 56V65Q31 82 32 99H88Q88 82 64 65V56Q89 41 88 21Z',W,.64)+
    p('M37 36Q47 36 58 38T81 34Q76 44 61 56V81Q77 85 86 99H34Q39 90 58 81V56Q44 48 37 36Z','gold')+
    c(60,69,2,'orange')+c(60,75,2,'orange')+rect(16,7,88,14,7,'wood')+rect(16,98,88,14,7,'wood')+
    hi('M23 11H58M23 102H58M30 27Q31 39 37 44M32 83Q30 87 30 94',3.4));
  const alarmEar=rot(-38,l('M31 16V40',N,5)+p('M10 25Q10 8 30 8Q51 8 51 25Z','red')+hi('M18 18 26 14',3),30,25);
  word('alarm clock',l('M33 96 25 108M87 96 95 108',N,9)+alarmEar+group('translate(120 0) scale(-1 1)',alarmEar)+
    rect(53,10,14,16,4,'navy')+rect(48,10,24,7,3,'gold')+c(60,65,43,'#bd4229')+c(60,62,43,'red')+
    c(60,62,35,'cream')+c(60,62,32,W)+ticks(60,62,27,N)+hands(60,62)+hi('M28 43Q34 32 47 27',4));
  word('timer',rect(21,94,78,16,7,'#388e8f')+c(60,59,50,'#1b8f9d')+c(60,55,50,'cyan')+c(60,55,41,W)+
    p('M60 55V14A41 41 0 0 1 101 55Z','coral')+repeat(24,i=>rot(i*15,l('M60 18v'+(i%3===0?7:3),N,i%3===0?3:1.8),60,55))+
    c(60,58,23,'navy')+c(60,55,22,'ice')+rot(45,rect(54,25,12,51,5,'navy')+rect(56,25,8,44,4,'blue')+hi('M58 29V45',2),60,55)+hi('M18 40Q23 24 38 18',4));
  const flame=(x,y)=>at(x,y,1,p('M0 -13C-14 2 1 8 5 1Q8-2 0-13','orange')+e(0,-2,2.3,4,'#fff179'));
  word('birthday',e(60,99,53,11,'ice')+rect(14,59,92,41,13,'gold')+rect(14,77,92,8,2,'pink')+
    p('M14 63Q16 51 27 51H93Q107 51 107 66V71Q100 83 94 69Q90 61 86 74Q79 86 72 73Q66 63 60 70Q54 83 48 70Q39 58 38 74Q29 90 24 70Q20 69 14 74Z','coral')+
    repeat(3,i=>{const x=35+25*i,y=i===1?19:28;return rect(x-4,y+5,8,52-y,2,['cyan','yellow','purple'][i])+flame(x,y)+hi('M'+(x-2)+' '+(y+10)+'v13',2)})+
    star(14,30,.65)+star(100,14,.65)+star(22,13,.35,'#fb5d8a')+star(106,38,.65,'#6dbeff')+hi('M25 57H76',3,.61));
  const flower=(x,y,s)=>at(x,y,s,repeat(5,i=>rot(72*i,e(0,-9,7,10,'pink'),0,0))+c(0,0,6,'yellow'));
  const leaf=(x,y,a,k,f)=>at(x,y,k,rot(a,p('M0 0Q-27-10-14-30Q6-26 0 0Z',f)+l('M0 0-10-21',W,2,.6),0,0));
  word('spring',l('M34 107Q55 59 84 31','wood',12)+l('M47 81Q81 82 93 70M56 63Q41 55 34 36','#97502a',6)+
    leaf(47,71,-28,1.27,'green')+leaf(75,44,61,1.2,'lawn')+leaf(74,82,146,1.1,'green')+
    flower(35,33,1.23)+flower(83,30,1.29)+flower(93,70,.88)+flower(56,66,.78)+flower(17,86,.46)+flower(88,108,.4));
  const sun=(x,y,k)=>at(x,y,k,repeat(12,i=>rot(i*30,l('M0-29V-36','#ffb419',5),0,0))+c(0,0,23,'gold')+hi('M-16-5Q-12-15-4-16',4));
  word('summer',sun(80,32,.72)+e(60,92,54,18,'gold')+p('M11 91Q26 80 58 91Q91 103 112 90Q105 111 59 111Q17 110 11 91Z','ocean')+
    rot(19,l('M48 26V89','#9b612e',5)+p('M4 54Q14 19 48 19Q80 19 92 54Q75 45 71 57Q46 45 25 57Q15 45 4 54','red')+
    p('M25 57Q23 38 48 19Q40 31 45 52Q31 52 25 57M72 55Q74 34 48 19Q63 33 57 52L71 57',W)+hi('M12 43Q16 33 26 29',3.4),48,54)+
    c(87,80,17,'cream')+p('M87 63Q65 85 87 97Q53 81 87 63','red')+p('M87 63Q110 85 87 97Q121 83 87 63','blue')+hi('M79 69L85 67',3));
  const maple=p('M61 99L55 80L26 89L29 78L4 65L13 60L8 38L28 43L33 33L46 49L36 17L49 23L60 3L71 23L85 17L77 49L90 32L94 43L111 40L107 59L116 65L92 78L94 88L65 80L61 99Z','orange')+
    p('M61 98L59 11L74 65L112 45L92 72L65 80Z','#e3421b',.6)+l('M60 30V109M60 70L28 53M60 70L91 53','#ffe378',3.7)+l('M60 90V109','#9f5522',5);
  word('fall',rot(-18,at(1,2,.98,maple))+leaf(95,100,47,.71,'brown')+leaf(14,25,10,.51,'gold'));
  const snow=(x,y,k)=>at(x,y,k,repeat(6,i=>rot(i*60,l('M0 -8V-1M-3 -6L0 -4L3 -6',W,1.9),0,0)));
  word('winter',c(60,60,54,'sky')+snow(28,30,.88)+snow(94,33,.9)+snow(22,67,.68)+snow(100,77,.89)+
    l('M38 80L18 61M24 67L23 58M84 80L102 63M96 69L105 70','#9e5a2e',4.3)+e(60,86,33,28,'white')+c(58,49,24,'white')+
    rect(34,65,49,10,5,'red')+rot(-15,rect(69,69,12,28,3,'red'),75,69)+c(49,48,3,N)+c(67,48,3,N)+p('M56 51L39 57L57 58Z','orange')+l('M54 61Q59 64 64 60',N,2.4)+c(56,83,3,N)+c(56,97,3,N)+
    rot(9,p('M33 37Q40 9 59 10Q84 11 84 37Z','red')+rect(30,31,56,10,5,'coral')+c(57,10,7,'white')+hi('M44 25Q49 18 54 18',3),59,35));
  const moon=(x,y,k)=>at(x,y,k,p('M-3-27A27 27 0 1 0 27 8Q-7 10-3-27','gold')+hi('M-11-17Q-19-10-18-4',3));
  const stars=star(33,34,.61,W)+star(54,46,.6,W)+star(79,20,.58,Y)+star(91,50,.75,Y)+star(26,65,.73,Y);
  const twinClock=(night)=>c(60,60,54,night?'night':'sky')+(night?moon(65,35,.77)+stars:sun(60,35,.73))+
    c(60,81,34,night?'purple':'orange')+c(60,81,28,W)+ticks(60,81,24,N)+l('M60 81V64',N,5)+l('M57 81V70','#ef5245',3)+c(60,81,3,'red');
  word('midnight',twinClock(true));word('noon',twinClock(false));
  const horizon=(evening)=>c(60,60,54,evening?'dusk':'dawn')+
    p('M8 70Q16 41 42 69L66 85L96 53Q108 49 113 70Z',evening?'purple':'green')+
    c(60,70,27,'gold')+c(60,70,23,'cream')+
    p('M7 70L113 70A54 54 0 0 1 7 70',evening?'night':'ocean')+
    l('M39 74H81M47 81H75M50 87H62M58 94H68M54 100H58','#ffdf73',3.6,.92)+
    at(60,29,1,rot(evening?180:0,l('M-12 -3 0 -15 12 -3M0-15V11',W,11)+l('M-12 -3 0 -15 12 -3M0-15V11',evening?'#dc323e':'#188848',6.6),0,0));
  word('sunrise',horizon(false));word('sunset',horizon(true));
  word('night',c(60,60,54,'night')+moon(64,60,1.18)+stars+star(71,43,.86)+star(24,52,.34)+star(88,88,.47,W)+star(53,96,.45,W));
  const kid=(awake)=>c(60,65,52,awake?'sky':'night')+(awake?sun(88,22,.5):moon(90,25,.7)+star(32,21,.62,W)+star(80,10,.5))+
    rect(22,39,76,51,19,'white')+c(60,61,29,'hair')+c(35,65,6,'skin')+c(85,65,6,'skin')+e(60,63,25,24,'skin')+
    p('M34 54Q39 26 62 31Q82 31 86 54Q78 54 70 43Q57 56 34 54','hair')+hi('M45 41Q49 37 58 37',3,.5)+
    (awake?c(49,62,3,N)+c(71,62,3,N)+p('M54 68Q60 83 66 68','coral'):
      l('M43 62Q48 68 53 62M67 62Q72 68 77 62',B,2.5)+e(60,73,3,4,'#af563d'))+
    e(43,69,5,3,'#ff8670',.65)+e(78,69,5,3,'#ff8670',.65)+
    p('M14 84Q17 76 29 79Q53 86 78 80Q100 76 106 85Q96 114 61 117Q25 115 14 84Z',awake?'cyan':'blue')+
    l('M20 85Q57 96 99 84',W,4,.78)+star(39,101,.45)+star(61,107,.58)+star(81,99,.45)+
    (awake?l('M28 86L15 45M93 86L105 45','#ffbc84',9)+c(15,45,7,'skin')+c(105,45,7,'skin')+l('M8 28L12 35M20 34L24 27','#ed862e',3):c(39,81,7,'skin')+c(80,81,7,'skin'));
  word('bedtime',kid(false));word('wake up',kid(true));
  word('Halloween',p('M52 36L54 13L73 8L67 32Z','green')+e(60,63,54,43,'orange')+e(60,63,40,43,'orange')+e(60,63,25,43,'orange')+
    hi('M17 55Q20 42 30 38',4)+p('M25 56L39 37L49 59ZM71 59L82 37L95 56ZM54 66L60 54L66 66Z','#70301c')+
    p('M23 65L42 76L47 70L58 77L69 70L77 76L98 65Q93 83 73 89L71 83H65L63 91L45 88L43 82L37 84Q28 81 23 65Z','#78351c'));
  const treeTop=p('M59 3 65 13 77 15 68 24 70 35 59 29 49 35 51 24 42 15 54 13Z','gold');
  word('Christmas',rect(49,85,22,30,4,'wood')+p('M60 35L8 97Q58 110 112 97Z','green')+
    p('M60 23L19 74Q59 85 101 74Z','lawn')+p('M60 12L30 52Q60 61 90 52Z','green')+
    l('M29 88Q54 99 96 84M40 65Q60 77 83 62','#ffe973',4)+
    treeTop+c(51,45,6,'red')+c(70,51,6,'blue')+c(34,75,7,'coral')+c(82,75,7,'yellow')+c(59,84,7,'red')+star(95,39,.79)+star(19,52,.52,'#ffe3a2'));
  const fireworks=(x,y,k,f,g)=>at(x,y,k,repeat(12,i=>rot(30*i,
    l('M0 -9Q-1-21 0-26',i%2?f:g,3.5)+c(0,-33,2.4,i%2?f:g),0,0))+star(0,0,.65));
  word('New Year',c(60,60,52,'night')+p('M12 66Q42 65 44 112M79 110Q77 64 94 63M59 106Q72 41 48 39','none')+
    l('M22 104Q38 66 55 48M107 87Q83 97 61 38','#fcd390',2,.7)+fireworks(57,39,.92,'#ffa1c7',Y)+fireworks(26,68,.61,'#cdff94',W)+fireworks(94,72,.67,'#83f6ff',Y)+
    l('M17 102H104M40 95Q50 83 60 77Q72 88 80 95','#ffb542',4)+
    p('M33 105L38 87H82L87 105Z','red')+l('M31 86H89M34 93H86M29 105H91',Y,4)+star(60,97,.54)+star(87,19,.54,'#ffda70'));
  Object.assign(ART,art);
})();
