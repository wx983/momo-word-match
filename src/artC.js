// Equipment and expressive faces. Each 120×120 drawing uses its own gradient IDs.
;(() => {
 const out={}, colors={
  red:'ffab8a ff4e4e c21846',rose:'ffb8cc ff6680 d7346a',orange:'ffda70 ff8837 e4491c',amber:'ffe99f ffb227 ea7013',
  gold:'fffa9a ffd333 ed8d08',lemon:'faff93 e4ee28 8bc117',green:'b5ff7d 58d44a 138441',teal:'8cffe6 2ed9bc 05a3a7',
  ice:'e8fdff 85e8fe 3d9fe4',blue:'9bedff 3dbaf0 1f77cf',royal:'84afff 5076e9 3048a6',violet:'dba3ff 9a65ee 6e33b8',
  pearl:'fbfeff e7eff7 b8cfed',silver:'f6feff d2e6f2 86a0c6',metal:'a6bad4 6d81ae 3b527c',navy:'51658b 293653 16233d',
  maple:'ffe5a1 f8b465 d27038',brown:'d69364 aa5534 703327',cocoa:'925355 663444 4c2b38',yellow:'fff790 ffd046 f4991d',
  blush:'ffb197 fe8882 f66c78',sea:'88e8ff 55bcfb 2480e7',ivory:'fffefb fff6da ffd19a',
 };
 let prefix,defs;
 function paint(c){
  if(!colors[c])return c==='none'?c:'#'+c;
  const key=prefix+c;
  if(!defs[key]){
   const stops=colors[c].split(' ');
   defs[key]='<radialGradient id="'+key+'" cx=".32" cy=".17" r=".88">'+stops.map((color,i)=>'<stop offset="'+[0,.51,1][i]+'" stop-color="#'+color+'"/>').join('')+'</radialGradient>';
  }
  return 'url(#'+key+')';
 }
 function card(word,render){
  prefix='c_'+word.replace(/ /g,'_')+'_';defs={};const shapes=render();
  out[word]='<defs>'+Object.values(defs).join('')+'</defs><g stroke-linejoin="round" stroke-linecap="round">'+shapes+'</g>';
 }
 const path=(c,d,o=1)=>'<path d="'+d+'" fill="'+paint(c)+'" opacity="'+o+'"/>';
 const line=(c,d,w=3,o=1)=>'<path d="'+d+'" fill="none" stroke="'+paint(c)+'" stroke-width="'+w+'" opacity="'+o+'"/>';
 const ellipse=(c,x,y,w,h=w,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+paint(c)+'" opacity="'+o+'"/>';
 const rect=(c,x,y,w,h,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+paint(c)+'"/>';
 const group=(t,b)=>'<g transform="'+t+'">'+b+'</g>';
 const shift=(x,y,b,s=1)=>group('translate('+x+' '+y+') scale('+s+')',b);
 const turn=(deg,b,x=60,y=60)=>group('rotate('+deg+' '+x+' '+y+')',b);
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const pair=b=>b+group('translate(120 0) scale(-1 1)',b);
 const w='ffffff',ink='532b35';
 const light=(d,width=3,o=.62)=>line(w,d,width,o);
 const glint=(x,y,s=1,c=w)=>shift(x,y,path(c,'M0-12Q1-2 10 0Q1 2 0 12Q-1 2-10 0Q-1-2 0-12Z'),s);
 const star=(x,y,s=1,c='gold')=>shift(x,y,path(c,'M-2-12Q0-16 2-12L5-5L13-4Q16-3 14 0L8 5L9 13Q9 16 6 15L0 11L-7 15Q-10 16-9 12L-8 5L-14 0Q-16-3-13-4L-5-5Z'),s);
 const commonGloss=()=>light('M22 40Q27 27 41 21',4,.61)+ellipse(w,47,18.4,2.6,2,.7);
 const ball=(fill)=>ellipse(fill,60,60,52);
 card('basketball',()=>ball('orange')+
  turn(-19,line('894031','M9 60H111M60 9V111 M30 18C61 37 61 82 30 102 M90 18C59 37 59 82 90 102',4.2))+
  turn(-19,light('M11 62H109M62 11V109',1,.35))+commonGloss());
 card('soccer ball',()=>ball('pearl')+
  line('586582','M60 36V19M39 51 20 43M81 51 100 43M47 76 33 91M73 76 87 91',3.5)+
  path('navy','M60 35 83 51 74 78H46L37 51Z M40 12Q60 4 80 12L73 21H47Z M9 51Q12 33 27 20L32 33 19 51Z M111 51Q108 33 93 20L88 33 101 51Z M18 91 21 79 38 84 42 101 32 104Q23 98 18 91 M102 91 99 79 82 84 78 101 88 104Q97 98 102 91 M43 109 60 101 77 109Q60 115 43 109Z')+
  line('677b9a','M9 51 21 79M111 51 99 79M42 101 60 101H78M32 33 47 21M88 33 73 21',2.5,.88)+
  light('M46 51 59 42',3,.34)+commonGloss());
 card('tennis ball',()=>ball('lemon')+turn(32,pair(line(w,'M28 20C66 30 66 90 28 100',7)))+commonGloss());
 card('baseball',()=>ball('pearl')+turn(20,pair(
  line('d15b57','M27 21C55 43 55 77 27 99',2.4)+
  repeat(10,i=>{const y=24+i*8,x=48-18*Math.pow((y-60)/38,2);
   return turn((y-60)*1.02,line('e04043','M'+(x-6)+' '+(y-3)+'l6 5 6-5',3),x,y)})
 ))+commonGloss());
 card('volleyball',()=>ball('pearl')+turn(12,repeat(3,i=>turn(i*120,
  path('blue','M60 59Q42 28 60 8A52 52 0 0 1 105 34Q79 29 60 59Z')+
  path('gold','M60 59Q71 64 82 68Q96 52 111 52Q110 42 105 34Q79 29 60 59Z')+
  line('cad4e0','M60 59Q83 30 105 34M82 68Q96 52 111 52',2.2,.78)
 )))+commonGloss());
 card('football',()=>turn(-33,path('brown','M-1 60C9 32 47 20 75 26Q108 32 121 60Q108 88 75 94C47 100 9 88-1 60Z')+
  pair(path('ivory','M14 40Q20 36 26 33Q16 60 26 87Q19 84 14 80Q8 60 14 40Z'))+
  line('783423','M1 60H119',3)+line('fff5d8','M35 60H85',4)+
  repeat(6,i=>line('fff5d8','M'+(40+i*8)+' 53v14',4.2))+light('M34 38Q49 31 63 32',3,.5)));
 card('racket',()=>turn(37,
  path('navy','M43 67Q57 83 55 96H65Q63 82 77 67L70 63 60 81 50 63Z')+
  ellipse('blue',60,35,29,35)+ellipse('e2f5ff',60,35,23,29)+
  repeat(7,i=>{const x=6*(i-3),h=28*Math.sqrt(1-x*x/529);return line('849cc5','M'+(60+x)+' '+(35-h)+'v'+2*h,1.4)})+
  repeat(9,i=>{const y=6*(i-4),l=23*Math.sqrt(1-y*y/841);return line('849cc5','M'+(60-l)+' '+(35+y)+'h'+2*l,1.4)})+
  rect('navy',53,85,14,36,5)+rect('orange',52,86,16,30,4)+
  repeat(4,i=>line('fff3ca','M54 '+(91+i*6)+'l12-4',2.2,.9))+light('M36 27Q41 7 55 5',2.2)
 )+ellipse('lemon',85,93,15)+line(w,'M72 88Q87 85 88 106',2.5));
 card('baseball bat',()=>turn(44,
  path('maple','M48 11C47-10 73-10 72 11Q69 52 65 79L65 121H55V79Q51 52 48 11Z')+
  light('M53 7Q53 29 57 64',3,.61)+line('b96332','M67 17 63 62',1.5,.44)+
  rect('navy',53,81,14,40,3)+rect('red',51,117,18,7,3.5)+rect('red',52,77,16,7,3.5)+
  repeat(5,i=>line('98a8c3','M55 '+(90+i*6)+' 65 '+(85+i*6),2.1))
 )+ellipse('pearl',87,85,21)+pairBat());
 function pairBat(){return shift(87,85,turn(-28,line('db4141','M-13-15Q3 0-13 15M13-15Q-3 0 13 15',2.7)+repeat(4,i=>line('ec5050','M-12 '+(i*6-9)+'h8M4 '+(i*6-9)+'h8',1.8)),0,0))}
 card('jump rope',()=>line('2484bd','M22 58C-11-10 91-3 74 46C67 70 40 70 28 83C6 112 87 123 91 88C94 66 74 60 93 43',7)+
  light('M21 51C8 22 29 8 49 10M30 97Q46 110 71 102',2,.55)+
  turn(-32,rect('navy',16,55,14,11,3)+rect('red',13,62,20,45,7)+
    rect('gold',13,66,20,5,2)+light('M18 77V96',3),23,55)+
  turn(28,rect('navy',86,35,14,11,3)+rect('red',83,4,20,35,7)+
    rect('gold',83,29,20,5,2)+light('M88 11V24',3),93,43));
 card('dumbbell',()=>turn(-30,
  rect('metal',-1,49,122,22,6)+rect('silver',-1,51,122,13,5)+light('M36 54H84',2)+
  pair(rect('royal',6,37,16,46,6)+rect('blue',18,27,21,66,7)+rect('navy',38,46,6,28,2)+
     light('M12 44V57M25 34V56',3,.5))));
 const badge=()=>star(60,56,.94,'fffad0')+path('ef9818','M60 44 63 51 71 52 65 58 67 67 60 62 53 67 55 58 49 52 57 51Z');
 card('trophy',()=>pair(line('amber','M30 30Q1 15 12 43Q17 58 38 64',8)+light('M22 27Q10 22 10 35',2))+
  path('amber','M53 65H67Q64 83 78 90H42Q56 83 53 65Z')+
  path('gold','M26 20H94C93 55 84 75 60 75S27 55 26 20Z')+ellipse('amber',60,20,35,9)+
  ellipse('e58223',60,20,30,5)+light('M33 32Q37 55 43 58',4)+
  shift(0,-8,badge())+rect('amber',39,87,42,6,3)+rect('navy',32,92,56,17,4)+
  rect('gold',45,96,30,9,2)+glint(90,69,.7,'gold')+glint(20,12,.7,'gold'));
 card('medal',()=>pair(path('royal','M16 7H41L69 58H43Z')+
   path('red','M27 7H34L61 58H54Z'))+
   rect('gold',39,44,42,14,6)+rect('846142',45,48,30,6,3)+
   ellipse('amber',60,81,33)+ellipse('gold',60,78,33)+ellipse('amber',60,78,27)+
   ellipse('gold',60,78,24)+shift(0,21,badge())+light('M32 74Q34 59 45 55',3)+glint(95,44,.82,'gold'));
 card('whistle',()=>turn(-23,
   line('metal','M20 49Q4 37 6 55Q8 65 20 60',5)+
   path('red','M39 32L106 42L106 65L68 61Q64 90 37 90C2 90-1 31 39 32Z')+
   path('rose','M40 32L56 23L115 32L106 42Z')+
   path('d0284c','M106 42L115 32L115 56L106 65Z')+
   path('navy','M59 31L66 27L83 29L76 34Z')+path('7e2142','M109 45L114 40L114 51L109 56Z')+
   ellipse('c72646',40,61,23)+ellipse('red',40,61,20)+
   light('M22 45Q28 38 37 38M75 45 97 48',3)+star(40,61,.7,'gold')
 )+line('gold','M92 10L97 6M103 15L110 11M108 23H114',4));
 card('stopwatch',()=>rect('navy',53,7,14,16,3)+rect('red',47,3,26,11,4)+
   turn(42,rect('navy',54,4,12,16,2)+rect('red',50,0,20,9,4),60,66)+
   ellipse('blue',60,65,48)+ellipse('royal',60,65,42)+ellipse('pearl',60,65,39)+
   path('orange','M60 65V29A36 36 0 0 1 95 72Z')+
   repeat(12,i=>turn(i*30,line('395786','M60 30V35',2.4),60,65))+
   line('navy','M60 65 82 51',4)+ellipse('red',60,65,5)+light('M21 49Q26 33 41 27',3,.7));
 card('bowling pin',()=>pair(
    shift(0,3,turn(-13,
    path('silver','M30 15C42 15 45 26 39 41Q36 50 45 68C50 81 48 93 42 101H18Q10 88 16 68Q24 48 21 41C14 26 19 15 30 15Z')+
    rect('red',21,40,18,5,1)+rect('red',21,48,18,5,1),30,60)))+
   path('pearl','M60 5C74 5 79 21 71 36C66 49 81 64 81 85Q81 101 74 110H46Q39 101 39 85C39 64 54 49 49 36C41 21 46 5 60 5Z')+
   path('red','M48 34H72L70 41H50ZM50 45H70L72 52H48Z')+light('M46 87Q45 77 51 68',3.2));
 card('boxing gloves',()=>pair(turn(-12,
   rect('navy',16,76,36,29,7)+rect('silver',20,87,27,10,3)+
   path('red','M9 50C9 13 24 10 41 17Q58 20 54 54C62 53 62 69 52 75L51 81H16Q8 65 9 50Z')+
   path('red','M51 75Q39 81 37 60Q36 45 46 43Q58 41 58 59Q58 68 51 75Z')+
   line('b91e48','M48 77Q36 76 36 56Q36 45 45 43',2.4)+light('M17 44Q17 29 26 25',4),30,60)));
 card('skis',()=>turn(-18,
  pair(rect('a8c1d8',22,17,4,81,2)+rect('navy',19,11,10,19,3)+rect('royal',15,90,18,4,2))+
  pair(path('blue','M37 110L36 23Q36 0 46 5Q57 6 56 24L55 110Q49 115 37 110Z')+
   path('gold','M37 23L56 14V24L37 33ZM37 39L56 30V34L37 43Z')+
   rect('navy',39,51,15,10,2)+rect('navy',39,70,15,15,4)+rect('silver',42,70,9,9,2)+light('M41 13V19',2.6))));
 card('roller skates',()=>turn(-9,
  rect('navy',12,76,93,11,4)+pair(ellipse('rose',28,94,15)+ellipse('navy',28,94,8)+ellipse('pearl',28,94,4))+
  path('violet','M22 17Q20 11 44 13L55 19C55 53 74 43 100 57Q114 64 107 77H12Q10 46 22 17Z')+
  path('rose','M13 60L29 52Q50 74 82 56Q90 53 94 55Q103 59 107 66Q56 85 13 69Z')+
  path('ice','M17 21Q33 29 55 27V16Q34 18 19 10Z')+
  rect('gold',10,72,100,9,4)+line('fffdf4','M48 35H60M52 44L65 41M60 54L71 47',4.2)+star(32,43,.57)));
 card('hockey stick',()=>path('navy','M15 56Q14 51 21 49L36 50Q43 57 46 79L95 10Q98 6 107 12Q112 15 109 20L53 97Q48 103 42 97L19 82Z')+
   path('blue','M46 79L95 10Q102 6 109 18L53 96Z')+path('orange','M85 24L98 36L109 20Q110 14 99 9L96 10Z')+
   line('f6f1e0','M21 60L36 57M24 69L38 66M26 77L40 75M57 65L66 76M61 59L70 70',3)+
   rect('navy',71,90,39,19,6)+ellipse('metal',90.5,90,19.5,7)+light('M77 90Q88 85 100 89',2.1));
 card('archery target',()=>pair(line('brown','M44 76L28 110',9))+
  ['red','pearl','red','pearl','red'].map((c,i)=>ellipse(c,53,62,47-9*i)).join('')+
  line('navy','M53 62L102 18',5)+path('amber','M88 34L90 18 108 4 105 17 116 19 99 33Z')+
  line('9e5535','M87 33L104 18',2.3)+light('M14 50Q20 34 31 30',3.6));


 // Facial expressions share a round silhouette so an emotion, not a character, is the cue.
 const face=(c='yellow')=>ellipse(c,60,62,49)+light('M24 42Q30 28 45 24',5,.45)+ellipse(w,52,21,3,2,.6);
 const blush=(o=.48)=>pair(ellipse('fe7470',28,72,10,5,o));
 const eye=(x=39,y=56,r=7)=>ellipse('navy',x,y,r,r*1.2)+ellipse(w,x-r*.25,y-r*.55,.34*r,.35*r)+ellipse('93d3fd',x+.28*r,y+.6*r,r*.38,r*.23,.72);
 const eyes=(x=39,y=56,r=7)=>pair(eye(x,y,r));
 const eyesClosed=()=>pair(line(ink,'M31 56Q40 65 49 56',4));
 const happyEyes=()=>pair(line(ink,'M31 59Q40 45 49 59',5));
 const smile=(size=1,y=75)=>shift(60,y,path('cocoa','M-21-6Q0-3 21-6Q17 15 0 15Q-17 15-21-6Z')+
  path('blush','M-14 8Q0-1 14 8Q9 15 0 15Q-9 15-14 8Z'),size);
 const sadBrow=()=>pair(line('a24f2a','M27 43Q40 43 46 34',3.8));
 const drop=(x,y,s=1)=>shift(x,y,path('sea','M0-16C1-10 10 0 10 7C10 20-10 20-10 7Q-9 0 0-16Z')+light('M-5 8Q-6 5-3 1',2.8,.73),s);
 const frown=()=>line(ink,'M45 87Q60 71 75 87',5);
 const hearts=(x,y,s=1)=>shift(x,y,path('red','M0 13C-26-3-8-19 0-7C9-19 25-3 0 13Z')+light('M-9-3Q-8-8-5-7',1.8),s);
 card('happy',()=>face()+blush()+happyEyes()+smile(1.14,76)+pair(glint(13,28,.65,'gold')));
 card('sad',()=>face()+sadBrow()+eyes(39,60,6.6)+frown()+drop(33,80,.97));
 card('angry',()=>face('red')+eyes(39,61,6)+
    pair(line(ink,'M24 41 49 53',6))+line(ink,'M45 88Q60 67 75 88',6)+
    line('fff1c2','M78 23Q87 24 88 34M91 20Q92 11 101 11M91 24Q91 34 101 34M79 12Q88 12 88 19',3.2));
 card('surprised',()=>face()+pair(line('8f461b','M28 38Q38 27 48 35',4.5))+
    pair(ellipse('pearl',39,57,15,16))+eyes(39,58,7.6)+ellipse('cocoa',60,86,11,13)+
    path('rose','M53 93Q60 86 67 93Q60 98 53 93Z')+
    line('orange','M79 15 82 6M90 20 98 11M96 30 109 28',4.5));
 card('sleepy',()=>face()+blush()+eyesClosed()+ellipse('cocoa',59,82,11,12)+
   ellipse('blush',59,89,7,3)+
   path('royal','M107 26C74 53 57 1 93 4C82 20 96 31 107 26Z')+star(104,11,.55,'gold')+glint(72,9,.5,'amber'));
 card('scared',()=>face('ice')+
   pair(ellipse(w,39,55,15,19))+eyes(39,56,6)+
   pair(line(ink,'M24 42Q34 25 48 30',4))+
   path('navy','M43 91Q45 72 60 72Q75 72 77 91Q77 97 72 94Q60 90 48 94Q42 97 43 91Z')+
   pair(ellipse('amber',21,83,11,19)+ellipse('yellow',24,81,11,19)+line('da7618','M19 75 22 82M25 73 28 80',2.3))+
   line('368bea','M14 33 6 42 13 46 6 55 M105 88 112 94 106 102',3.1));
 card('excited',()=>face('amber')+blush()+
  pair(star(38,55,1.13,'cocoa')+star(38,55,.89,'gold')+glint(33,52,.42))+
  smile(1.22,78)+star(14,30,.57,'rose')+star(102,17,.75,'blue')+
  glint(96,95,.76,'violet')+glint(16,85,.7,'gold'));
 card('shy',()=>face('ivory')+pair(ellipse('blush',30,70,16,11,.78)+
    line('db5952','M21 73 25 67M29 73 33 67M37 73 41 67',2.1,.7))+
    pair(line('954526','M34 42Q41 38 48 43',2.9))+eyes(43,59,5.5)+
    line(ink,'M52 76Q60 84 68 76',3.4)+
    pair(ellipse('amber',38,98,17,12)+ellipse('yellow',38,96,17,12)+rect('amber',37,88,23,12,6)+rect('yellow',37,86,23,12,6)));
 card('confused',()=>face()+line(ink,'M25 39Q42 20 53 41M72 46 91 49',4.7)+
    eye(39,55,8)+eye(80,62,5)+line(ink,'M45 84Q48 76 58 82T77 80',4.3)+
    line('violet','M78 16C76 7 93 2 101 12C112 26 88 22 90 33',6.5)+ellipse('violet',90,42,3.3));
 card('bored',()=>face()+pair(ellipse('ivory',39,61,12,11)+eye(38,61,5.7)+
   path('ffc642','M22 61V46H53V61Z')+line(ink,'M27 61H51',4.3)+line('aa6221','M28 46H46',3.4))+
   line(ink,'M48 83H72',4)+
   repeat(3,i=>ellipse('8364bb',77+15*i,18-i*3,4)));
 card('worried',()=>face()+sadBrow()+eyes(39,57,6.7)+drop(93,29,.91)+
    line(ink,'M40 84Q46 76 51 82T61 82Q66 77 70 82T80 82',4.1)+blush(.24));
 card('proud',()=>face()+blush()+pair(line('9d4923','M25 40Q34 32 45 36',3.4))+
   eyesClosed()+line(ink,'M41 73Q59 88 78 70',4.3)+
   shift(0,-13,path('amber','M37 36 31 20 48 25 60 17 72 25 89 20 83 36Z')+rect('gold',36,33,48,8,3)+
    pair(ellipse('gold',31,20,4.2))+ellipse('gold',60,17,4.2)+ellipse('red',60,30,4.4))+glint(105,51,.75,'gold'));
 card('sick',()=>face('lemon')+pair(ellipse('ff8551',31,70,11,8,.55))+
   pair(line(ink,'M32 58Q38 66 45 58M29 47Q41 44 45 38',4))+
   line(ink,'M45 84Q56 75 69 84',4)+turn(28,
    rect('metal',64,79,54,14,7)+rect('pearl',64,79,54,12,6)+rect('red',68,84,39,3,1.4)+ellipse('red',108,85.3,4)+
    repeat(6,i=>line('5274a3','M'+(72+i*5)+' 81v2',.9)),64,85)+
   line('sea','M32 13 81 13',12)+light('M33 11H60',2.4));
 card('dizzy',()=>face()+pair(line(ink,'M40 58C44 53 36 53 36 59C36 68 49 66 49 56C48 39 24 44 25 58Q26 71 38 70',3.8))+
   line(ink,'M44 86Q52 78 58 85T74 82',4.1)+
   turn(-9,line('blue','M34 33C-9 30 10 13 53 13S130 32 73 36',2.8)+
    star(22,28,.79)+star(59,13,.7,'rose')+star(100,27,.8,'gold'),60,22));
 card('hot',()=>face('orange')+pair(line(ink,'M29 46 47 54 29 59',4))+
   path('cocoa','M39 78Q43 61 56 68Q75 64 82 74Q67 91 39 78Z')+
   path('rose','M52 74Q62 69 72 73L75 91Q65 111 56 94Z')+line('c73e51','M63 76 65 88',2.4)+
   drop(96,39,.99)+drop(15,74,.74)+
   repeat(3,i=>shift(37+21*i,2,line('ee6942','M0 24C-9 17 8 10 0 2',3.3))));
 card('cold',()=>face('ice')+pair(line('28477b','M28 51Q38 59 47 48',4))+
   rect('navy',39,72,42,17,8)+rect('pearl',42,74,36,13,6)+line('607ea2','M43 81H77 M50 75V86M60 75V86M70 75V86',1.55)+
   path('blue','M37 89L41 101L45 89 52 89 55 107 59 89 68 89 70 101 74 89Z')+
   pair(line('4898e0','M15 30L7 41 13 49 7 56',3))+
   shift(87,24,repeat(6,i=>turn(60*i,line('4288d2','M0 0V-19M-5-14 0-9 5-14',3.6),0,0))));
 card('hungry',()=>face()+blush()+happyEyes()+
    path('cocoa','M36 71Q58 80 84 68Q76 98 53 90Q44 88 36 71Z')+
    path('rose','M56 80Q65 81 74 79Q93 70 91 84Q90 94 65 93Q53 92 56 80Z')+
    shift(13,9,turn(-14,rect('blue',0,54,7,43,3)+
     rect('silver',-5,44,17,18,7)+line('silver','M-3 49V32M4 49V32M10 49V32',4),3,54))+
    shift(102,9,turn(14,rect('red',0,54,7,43,3)+path('silver','M1 62Q-12 60-6 40Q-4 32 4 31L7 61Z'),3,54)));
 card('thirsty',()=>face()+sadBrow()+eyes(40,58,5.2)+ellipse('cocoa',57,78,7)+
   line('red','M60 78 74 76 83 97',5)+
   path('sea','M69 82H104L99 114H74Z')+
   path('ice','M70 85Q77 83 86 86T102 85L100 99H72Z')+light('M75 90 78 109',3.2)+
   line('metal','M68 82H105',3.6)+drop(23,39,.75)+drop(18,79,.9));
 card('silly',()=>face()+blush()+eye(38,57,9)+line(ink,'M69 59 89 50M69 59 91 63',5)+
   path('cocoa','M36 72Q60 81 84 69Q85 91 62 93Q42 94 36 72Z')+
   path('rose','M47 84Q58 78 68 84Q69 103 58 103T47 84Z')+line('dd3e60','M58 85V94',2.4)+
   star(93,19,.67,'rose')+glint(110,32,.6,'gold'));
 card('calm',()=>face('yellow')+eyesClosed()+line(ink,'M51 77Q60 83 69 77',3)+blush(.27)+
    pair(path('green','M60 29Q36 31 35 11Q52 6 60 29Z'))+
    path('green','M60 29Q49 13 60 3Q71 13 60 29Z')+light('M60 22V12',1.7)+
    line('teal','M6 86Q11 90 13 87M13 96Q19 100 24 95M96 95Q101 99 107 96M107 86Q111 90 115 87',3.6));
 Object.assign(ART,out);
})();
