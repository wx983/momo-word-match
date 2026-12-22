// Space exploration, everyday technology and portraits of people at work.
;(() => {
const P={
 ice:'fdfdff e0f6ff 82b1d9',metal:'f0f7ff aacbe8 597dac',steel:'b7e0f3 6c92bc 344c7a',
 night:'547dbd 263d78 141f4b',space:'7874dc 444691 1f215f',blue:'81deff 328cf7 1351ae',
 ocean:'97faff 30b5ef 2057cb',glass:'45ddfc 1667b8 23336b',sea:'9dfdf9 29d5c3 01949b',
 leafy:'befb82 64cf50 1d9853',lemon:'feffaf ffe548 ff8e04',amber:'fff4ab ffc047 e37919',
 fire:'ffbf63 ff813e e43224',berry:'ff9d8a f9504b c41838',rose:'ffc2dc fd70ad c03883',
 lilac:'dfc6ff 9a75ff 5b38bb',brown:'e58a57 a04b2d 512139',dark:'886252 513532 302339',
 tan:'fff1ce ffc69a e78a63',sepia:'ffdcad d88a56 a64f35',skin:'ffe8bd ffbc85 e4805b',
 sand:'fff8db ffdea0 e59651',redhair:'ffab69 eb652a a62f28',warm:'ffeb78 ffaf25 f57111',
 pearl:'ffffff fdfdff c4d9e6',seafoam:'dcffef 9ef5d2 33b99c',sky:'dffaff 8ddeff 3892e6',
};
const W='#fff',D='#253661',F='#5e3541',N='none',H='#fffad9';
const path=(d,f,o=1)=>'<path d="'+d+'" fill="'+f+'" opacity="'+o+'"/>';
const ln=(d,s,a=3,o=1)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+a+'" opacity="'+o+'"/>';
const hi=(d,a=3,o=.7)=>ln(d,W,a,o);
const oval=(x,y,w,h,f,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" opacity="'+o+'"/>';
const dot=(x,y,r,f,o=1)=>oval(x,y,r,r,f,o);
const rect=(x,y,w,h,r,f,o=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" opacity="'+o+'"/>';
const group=(t,g)=>'<g transform="'+t+'">'+g+'</g>';
const at=(x,y,k,g)=>group('translate('+x+','+y+') scale('+k+')',g);
const rot=(a,g,x=60,y=60)=>group('rotate('+a+' '+x+' '+y+')',g);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const mirror=g=>g+group('translate(120 0) scale(-1 1)',g);
const sparkle=(x,y,k=1,f='lemon')=>at(x,y,k,path('M0-12Q3-2 11 0Q2 2 0 12Q-2 2-11 0Q-2-2 0-12',f));
const star=(x,y,k=1,f='lemon')=>at(x,y,k,path('M-3-12Q0-17 3-12L6-6L14-5Q18-4 15 0L10 5L11 13Q12 17 7 15L0 11L-7 15Q-12 17-11 13L-10 5L-15 0Q-18-4-14-5L-6-6Z',f));
const map={};
function paint(key,content){
 if(key==='space shuttle')content=at(9,-6,1,content);
 if(key==='smartphone')content=at(4,5,.93,content);
 if(key==='baker')content=at(3,3,.94,content);
 if(key==='solar panel')content=at(0,4,1,content);
 let defs='';
 for(const [col,tints] of Object.entries(P)){
   if(!content.includes('="'+col+'"'))continue;
   const id='e_'+key.replaceAll(' ','_')+'_'+col;
   const stops=tints.split(' ').map((hex,j)=>'<stop offset="'+[0,.56,1][j]+'" stop-color="#'+hex+'"/>').join('');
   defs+='<radialGradient id="'+id+'" cx="32%" cy="18%" r="87%">'+stops+'</radialGradient>';
   content=content.replaceAll('="'+col+'"','="url(#'+id+')"');
 }
 map[key]='<defs>'+defs+'</defs><g stroke-linecap="round" stroke-linejoin="round">'+content+'</g>';
}
paint('sun',repeat(12,j=>rot(j*30,path('M53 20L57 6Q60 0 63 6L67 20Z','warm')))+dot(60,60,36,'warm')+dot(59,57,33,'lemon')+hi('M34 51Q39 36 54 33',5)+dot(33,60,2.4,W)+dot(77,76,3,'#ffaf10',.42));
paint('moon',rot(-13,path('M73 9A51 51 0 1 0 110 78Q69 88 57 52Q50 29 73 9Z','amber')+path('M69 10A48 48 0 1 0 105 80Q68 87 56 52Q49 29 69 10Z','lemon')+
  oval(33,71,9,11,'#f8b538',.69)+dot(46,82,3.7,'#ffbb35')+dot(37,31,5,'#fff6ad')+hi('M21 52Q25 43 29 40',4)+sparkle(84,38,1.24,'amber')+star(100,61,.44,'lemon')+dot(105,27,3.2,'amber')));
paint('star',rot(9,star(60,61,3.28,'warm')+star(59,57,3.06,'lemon')+hi('M47 42L57 25M34 50L48 47',5)+dot(38,87,3,H))+sparkle(17,24,1,'amber')+sparkle(101,18,.72,'amber'));
paint('Earth',dot(60,60,53,'ocean')+
 path('M11 41Q18 21 40 13L57 8L67 9L59 16L54 17L46 25L50 26L55 22L59 23L58 29L47 34L45 40L37 41L34 47L29 44L25 49L31 53L35 53L34 60L25 57L18 48Z','leafy')+
 path('M34 60L43 57L55 64L57 69L67 73Q64 83 55 86L49 95L46 101L42 96L43 80L36 74L32 69Z','leafy')+
 path('M106 34L99 32L95 36L101 41L96 47L89 41L82 46L89 53L98 55L95 63L91 65L88 79L80 85L74 79L73 67L64 63L64 54L70 47L80 45L75 41L66 43L69 34L78 32L78 27L83 24L82 18L88 16Q100 23 106 34Z','leafy')+
 path('M108 71L101 77L97 88L102 89L110 77Z','leafy')+ln('M27 27Q46 7 73 14',W,4,.54)+ln('M17 77Q29 103 56 105',W,3,.24)+dot(17,45,4,W,.22));
paint('Saturn',rot(-24,oval(60,60,58,16,'amber')+oval(60,60,52,10,'#e98d61')+dot(60,60,41,'fire')+
 path('M22 44Q60 34 98 44L101 56Q60 47 19 56Z','sand')+path('M25 38Q65 27 95 39L88 30Q59 24 32 30Z','amber')+
 path('M22 75Q59 87 98 75L92 86Q60 96 29 86Z','sand')+path('M2 60Q6 85 60 85Q114 84 118 60L114 57Q109 71 60 70Q13 71 6 57Z','amber')+
 ln('M6 63Q15 81 71 77',H,3,.88)+hi('M31 37Q47 18 65 24',4,.5))+sparkle(14,26,.88)+sparkle(100,94,.82,'lilac'));
paint('astronaut',rot(-11,rect(30,52,60,45,12,'steel')+
 mirror(ln('M44 87L40 103','#859bb8',22)+ln('M44 87L40 101','#d9eff9',18)+rect(27,99,24,13,5,'metal')+rect(27,106,23,5,2,'steel'))+
 ln('M41 67L24 78 15 66','#84abcc',18)+ln('M41 65L24 76 15 64','#eaf9ff',15)+dot(14,62,9,'ice')+
 ln('M79 68L96 76 104 65','#83a9ce',18)+ln('M79 66L96 74 104 63','#e0f4ff',15)+dot(106,60,9,'ice')+
 rect(33,49,54,44,16,'ice')+rect(44,62,32,21,6,'steel')+rect(47,65,26,7,3,'sea')+dot(51,77,2.5,'berry')+dot(60,77,2.5,'lemon')+
 rect(17,24,86,24,10,'steel')+rect(22,5,76,56,24,'ice')+rect(30,12,60,43,19,'night')+rect(32,14,56,38,17,'glass')+
 hi('M39 31Q40 20 53 20',5)+hi('M62 20L68 20',4)+sparkle(73,36,.74,H)));
paint('telescope',ln('M67 60L96 103M62 65L61 109M57 63L25 103','#334975',7)+
 ln('M68 62L94 100M61 66L60 108M56 63L25 101','#79b4db',3)+rect(49,51,24,18,6,'night')+dot(61,60,7,'amber')+
 rot(-25,rect(3,44,30,14,5,'steel')+rect(12,39,43,24,4,'blue')+rect(18,39,7,24,1,'amber')+rect(38,32,62,38,8,'ice')+
 rect(38,30,8,42,2,'blue')+rect(87,27,18,48,5,'blue')+oval(103,51,9,24,'night')+oval(104,50,6,19,'glass')+hi('M51 40H79',5)+hi('M103 39V47',2.4))+sparkle(23,21,1.1)+sparkle(44,10,.45));
paint('robot',ln('M60 18V8',D,4)+dot(60,9,6,'berry')+rect(9,28,102,26,10,'blue')+
 mirror(ln('M32 72Q18 73 16 89','#476797',11)+dot(15,89,10,'blue')+rect(33,93,21,19,6,'steel')+rect(29,102,27,12,6,'blue'))+
 rect(29,58,62,43,15,'ice')+rect(38,72,44,20,6,'blue')+repeat(4,i=>rect(44+i*9,77,6,10,1,i===3?'lemon':'seafoam'))+
 rect(17,15,86,52,18,'ice')+rect(24,22,72,38,13,'night')+mirror(dot(42,40,8,'sea')+dot(40,37,3,W))+ln('M53 47Q60 54 67 47','#a7fcff',3)+hi('M30 20H65',3,.72));
paint('space shuttle',rot(36,
 mirror(rect(34,90,19,16,6,'fire')+path('M36 99Q45 136 51 99Z','amber')+rect(32,23,13,66,6,'fire')+
 path('M55 30L45 56L13 84L12 98L53 89Z','metal')+path('M54 30L45 53L14 81L12 94L53 85Z','ice')+path('M43 55L11 84L14 77L45 48Z','steel')+path('M21 80L36 66V75L21 85Z','blue'))+
 path('M50 95Q59 129 70 94Z','lemon')+rect(46,84,28,14,4,'night')+path('M44 87V32Q46 13 59 4Q74 11 76 32V87Z','ice')+
 path('M51 16Q59-1 69 16Q60 13 51 16Z','steel')+rect(49,24,22,13,5,'night')+hi('M53 28H59',2)+rect(44,70,32,8,2,'blue')+
 path('M60 53L65 91V98H55L55 77Z','steel')));
paint('satellite',rot(-31,ln('M11 60H109',D,6)+mirror(rect(4,37,34,46,4,'steel')+rect(6,39,30,42,3,'blue')+
 repeat(3,j=>ln('M8 '+(42+j*13)+'h26','#ace9ff',1.5))+ln('M17 40V79M26 40V79','#aeebfb',1.4))+
 rect(41,39,38,45,8,'amber')+rect(48,33,24,15,4,'steel')+rect(44,50,32,20,4,'ice')+rect(51,56,18,7,2,'blue')+
 path('M33 18Q60 68 87 18Z','metal')+oval(60,18,27,8,'ice')+ln('M60 20V8',D,4)+dot(60,7,5,'berry')+
 ln('M51 91Q60 96 69 91M44 100Q60 108 76 100M40 109Q60 119 80 109','#28abed',4)));
paint('galaxy',rot(-31,oval(60,60,58,37,'space')+oval(60,60,43,29,'lilac')+
 path('M115 54C91 15 4 31 32 63Q45 76 61 62C22 33 102 33 115 54M5 65C31 106 110 89 90 59Q77 43 60 57C96 89 21 87 5 65','sky')+
 ln('M106 42C69 12-1 39 13 68M17 76C50 111 119 83 107 52','#eab2ff',3)+oval(60,60,24,16,'rose')+oval(60,60,14,8,'lemon')+sparkle(60,60,1.3,W)+
 repeat(24,i=>dot(60+Math.sin(i*11.55)*49,60+Math.cos(i*11.55)*30,i%2+.9,H,.75)))+sparkle(22,26,1.1,'amber')+sparkle(103,89,.9,'lilac'));
paint('black hole',rot(-19,oval(60,60,57,29,'fire')+oval(60,60,53,25,'space')+dot(60,60,40,'fire')+dot(60,60,35,'lemon')+dot(60,60,30,'#221839')+
 path('M2 59Q14 92 39 91Q60 109 83 91Q106 93 118 59Q93 73 60 70Q27 73 2 59Z','warm')+
 path('M7 64Q57 102 112 65Q100 90 68 95Q30 95 7 64Z','fire')+dot(60,60,28,'#15142c')+
 ln('M23 74Q61 90 104 71','#ffed9b',4)+ln('M32 44Q53 9 85 37','#fffdd8',4))+sparkle(92,18,.68,'amber')+dot(101,27,3.2,'fire')+sparkle(24,106,.75));
paint('solar panel',dot(91,23,14,'lemon')+repeat(8,j=>rot(45*j,ln('M91 2V5','#ffad23',3),91,23))+
 ln('M38 74L36 102M77 74V102','#668daf',8)+rect(22,98,71,10,5,'steel')+path('M20 24H98L116 86L113 92H10L5 87Z','steel')+
 path('M24 26H95L110 84H10Z','blue')+repeat(4,j=>ln('M'+(25+23*j)+' 27L'+(11+33*j)+' 84','#fffccb',2,.83))+
 repeat(4,j=>ln('M'+(24-4.6*j)+' '+(27+j*19)+'H'+(95+j*5),'#ddfcff',2.2))+
 path('M28 28H54L74 85H40Z',W,.2)+sparkle(17,16,.73,'lemon'));
paint('battery',rot(26,rect(49,4,22,19,6,'metal')+rect(29,13,62,100,10,'steel')+rect(29,14,61,94,8,'leafy')+
 rect(29,12,62,24,6,'amber')+rect(29,28,62,8,1,'warm')+rect(29,34,62,5,0,'night')+ln('M60 18V29M54 23H66',W,3)+
 path('M62 44L43 73H56L51 97L78 61H64L71 44Z','lemon')+hi('M36 44V89',5,.47)+hi('M38 19H46',4)));
paint('smartphone',rot(12,rect(25,5,71,111,14,'blue')+rect(23,3,72,110,14,'night')+rect(28,8,62,100,10,'ocean')+rect(47,7,24,7,3,'night')+
 path('M28 87Q43 48 63 65T90 41V101Q88 108 80 108H39Q29 108 28 98Z','lilac')+
 repeat(9,i=>rect(35+(i%3)*17,26+Math.floor(i/3)*18,13,13,4,['leafy','berry','lemon','lilac','ice','fire','amber','sea','blue'][i]))+
 rect(34,88,50,13,5,W,.45)+repeat(3,i=>rect(37+i*16,90,10,9,2,['leafy','sky','rose'][i]))+hi('M33 18V48',2,.55)));
paint('drone',mirror(ln('M46 55L21 33M43 69L20 89','#1d3561',10)+ln('M46 54L22 32M43 68L20 88','#89afcd',5)+
 repeat(2,i=>at(23,i?88:31,1,oval(0,0,22,20,'sky',.3)+rot(i?36:-36,path('M-22-3Q-14-9 0-2Q17-9 22 0Q17 8 0 2Q-18 12-22-3Z','night'),0,0)+dot(0,0,7,'steel')+dot(0,0,4,'ice'))))+
 rect(33,39,54,43,15,'metal')+rect(35,37,50,39,15,'ice')+rect(46,48,28,10,4,'sea')+
 rect(47,67,26,18,5,'night')+dot(60,76,10,'steel')+dot(60,76,7,'glass')+dot(58,74,2,W));
paint('headphones',rot(9,ln('M16 73V56C16 1 104 1 104 56V73','#283869',14)+ln('M16 66V55C16 1 104 1 104 55V66','#4c9cf6',9)+
 hi('M22 36Q34 12 61 14',3.5,.6)+mirror(rot(-14,rect(8,55,27,45,13,'blue')+rect(22,51,23,55,9,'night')+rect(18,54,18,50,7,'ocean')+rect(24,61,8,35,4,'sky')+hi('M13 70V82',3),26,76))));
paint('light bulb',path('M41 84C41 68 22 65 22 41C22-6 98-6 98 41C98 65 79 70 79 84Z','lemon')+
 ln('M54 84Q52 53 43 50Q36 43 42 38Q48 33 55 45Q60 54 67 43Q73 32 79 39C84 46 75 50 71 53Q66 59 65 84','#ff9426',4)+
 ln('M54 81L47 52Q61 57 73 52L65 81',H,3)+rect(49,99,22,16,6,'night')+rect(40,79,40,28,7,'metal')+
 ln('M42 88L79 83M42 97L79 92M44 105L77 101','#43648d',4)+hi('M31 39Q33 20 49 16',6)+sparkle(11,22,.77)+sparkle(105,19,.8));
const cam=rect(7,33,106,67,13,'night')+rect(16,24,20,13,6,'berry')+path('M38 39L46 20H78L87 39Z','steel')+
 rect(7,30,106,26,10,'metal')+rect(90,35,16,10,3,'lemon')+rect(7,50,24,47,8,'steel')+dot(64,66,34,'night')+dot(64,65,30,'metal')+dot(64,65,25,'night')+dot(64,65,19,'glass')+dot(64,65,11,'#183763')+dot(56,57,5,W,.82)+dot(72,70,3,W,.65)+hi('M15 39H30',4);
paint('camera',cam+sparkle(98,16,1.05,'lemon'));
const mic=rect(51,74,18,39,7,'night')+path('M39 44H81L70 101H50Z','steel')+rect(43,54,34,8,3,'rose')+rect(54,69,11,17,5,'night')+dot(59,74,3,'sea')+
 dot(60,34,31,'space')+dot(60,33,29,'metal')+repeat(7,j=>repeat(7,k=>Math.hypot(j-3,k-3)<3.3?dot(60+(j-3)*7,33+(k-3)*7,2.05,'#475797',.8):''))+rect(27,29,66,9,4,'night')+hi('M40 21Q47 9 65 10',3,.7);
paint('microphone',rot(34,mic)+sparkle(22,38,.95,'lilac')+sparkle(88,89,1.1,'rose'));
// Interchangeable hair, garments, hats and professional tools.
const bow=(x,y,f)=>at(x,y,1,path('M0 0Q-15-12-12 1Q-14 12 0 3Q15 13 12 0Q14-11 0 0Z',f)+dot(0,1,4,f));
const hair=['dark','brown','redhair','dark','brown','redhair','dark'];
const skin=['tan','sepia','skin','tan','skin','sepia','tan'];
const specs=mirror(oval(43,58,14,12,'#affbff',.24)+ln('M29 57C29 43 57 43 57 57C57 74 29 74 29 57Z','#374763',3))+ln('M57 56Q60 54 63 56','#374763',3);
function person(key,h,coat,neck,hat,tool,opt={}){
  const tshirt=rect(25,84,70,31,14,coat)+rect(23,103,74,12,6,coat);
  const f=skin[h%7],a=hair[h%7];
  const long=opt.long?rect(21,31,78,65,22,a):'';
  const curls=opt.curls?repeat(7,j=>dot(60+31*Math.cos((j+1)*Math.PI/8),41-19*Math.sin((j+1)*Math.PI/8),14,a)):'';
  const face=long+oval(60,49,38,34,a)+mirror(dot(26,61,8,f)+oval(26,62,4,5,'#bc583d',.38))+
    oval(60,57,34,33,f)+
    mirror(oval(45,57,4,5.2,'#302946')+dot(44,55,1.45,W)+ln('M39 48Q44 44 49 47',a,2.6)+oval(38,68,6,3,'#fa6879',.44))+
    path('M51 70Q60 74 69 70Q67 78 60 78Q53 78 51 70Z',F)+path('M55 76Q60 72 65 76Q61 81 55 76Z','#ff8386')+
    (h%2?path('M23 55Q20 12 60 16Q100 14 97 56Q87 51 81 37Q75 42 64 44L68 38Q39 50 34 40Q32 50 23 55Z',a):
    path('M23 53Q21 18 57 16Q96 12 97 53Q85 49 79 31Q66 44 43 42L51 35Q38 42 33 35Q33 45 23 53Z',a))+curls+(opt.eyes||'');
  paint(key,(opt.bg||'')+tshirt+neck+face+hat+tool);
}
const shirt=path('M41 85L60 111L79 85Z','ice')+path('M56 91H64L66 101L60 108L54 101Z','blue');
const medical=mirror(path('M35 87L54 91L53 115H38L48 104Z','pearl'))+path('M51 90H69L60 110Z','sea');
const steth=ln('M32 87Q24 116 42 109Q56 105 46 88M39 109Q42 116 63 111','#40558b',3.2)+dot(67,110,6,'steel')+dot(67,110,3,'ice');
const plus=(x,y,k,f)=>at(x,y,k,rect(-4,-12,8,24,2,f)+rect(-12,-4,24,8,2,f));
const cap=(f,badge,band='night')=>path('M20 25Q15 14 32 10L55 4Q60 1 65 4L90 11Q106 15 97 26L90 34H30Z',f)+rect(25,24,70,11,4,band)+path('M26 31H94Q82 45 60 42Q38 45 26 31Z','night')+badge;
const hard=(f,ribbon)=>path('M20 36Q20 5 59 5Q98 5 100 36Z',f)+rect(50,3,20,34,7,f)+rect(15,30,90,10,5,f)+hi('M29 25Q31 17 44 13',3.5)+ribbon;
const toque=rect(28,15,64,26,8,'ice')+oval(35,20,15,14,'ice')+oval(60,15,20,14,'ice')+oval(85,20,15,14,'ice')+rect(25,31,70,8,3,'pearl')+hi('M28 16Q30 11 37 11',3);
const toolhand=(x,y,f)=>oval(x,y,8,7,skin[f%7]);
person('doctor',3,'ice',medical+steth,rect(22,22,76,9,4,'ice')+dot(60,25,15,'metal')+dot(60,24,10,'pearl')+dot(60,24,4,'steel'),
  rot(13,rect(82,76,31,37,5,'blue')+rect(85,80,25,30,3,'pearl')+rect(91,74,13,8,3,'steel')+plus(97,95,.77,'berry'),97,95)+toolhand(87,106,3));
person('chef',1,'pearl',bow(60,94,'berry')+dot(58,108,3,'night'),toque,rot(16,ln('M97 80V114','#ac552d',7)+oval(97,76,11,16,'amber')+oval(97,75,6,9,'#b46830',.36),98,90)+toolhand(94,102,1));
person('firefighter',0,'berry',rect(26,99,67,7,1,'lemon')+ln('M60 88V114',D,4),hard('berry',rect(21,26,78,5,2,'lemon')+path('M48 13L60 8L72 13V25Q60 40 48 25Z','amber')+star(60,20,.52,'pearl')),
 path('M81 111Q63 102 80 82Q80 95 88 92Q101 80 95 66Q125 89 111 106Q102 119 81 111Z','fire')+
 path('M85 108Q78 102 87 97L89 103Q100 98 98 87Q111 103 99 110Q90 115 85 108Z','lemon'));
person('police officer',4,'blue',shirt+star(78,100,.61),cap('blue',path('M48 13L60 8L72 13L70 26L60 33L50 26Z','amber')+star(60,20,.52,'pearl')),
 ln('M100 90L105 70',D,4)+rect(83,82,26,31,6,'night')+rect(88,87,16,10,2,'sea')+ln('M89 102H103M89 107H97','#8dc6ee',2)+toolhand(87,107,4),{long:true});
const straw=path('M31 30Q29 5 47 7L60 10L72 7Q92 6 90 30Z','amber')+
 rect(31,22,58,10,2,'berry')+oval(60,33,55,9,'amber')+hi('M21 31L38 29',3);
const overall=mirror(rect(37,86,11,28,3,'blue')+dot(42,96,2.6,'lemon'))+rect(39,98,43,17,3,'blue');
person('farmer',1,'leafy',overall,straw,
 rot(11,ln('M99 70L99 113','#449449',4)+repeat(4,j=>at(99,70+j*8,.8,path('M0 6Q-14-2-12-10Q-3-9 0 2Q3-10 12-10Q13 1 0 6Z','amber')))+oval(99,59,4,9,'lemon'),98,84)+toolhand(93,107,1));
person('pilot',5,'night',shirt+mirror(rect(29,90,11,5,2,'lemon')),cap('night',rect(27,25,66,5,1,'amber')+mirror(path('M36 13L56 16V23L42 20Z','amber'))+star(60,18,.63)),
 rot(26,path('M93 77Q98 66 103 77V86L116 94V101L103 97L101 107L107 112H89L94 107L93 97L79 101V94L93 86Z','ice')+rect(95,78,6,5,2,'blue'),98,94));
person('teacher',2,'sea',shirt,'',rect(4,80,35,33,4,'brown')+rect(7,83,29,27,3,'#228979')+ln('M12 92H31M12 98H26M12 104H22',W,2.4)+
  ln('M95 100L111 61','#ae572a',4)+toolhand(94,103,2),{long:true,eyes:specs});
const beret=rot(-10,rect(55,2,10,14,4,'rose')+oval(59,22,41,16,'berry')+rect(28,27,60,9,4,'#922844')+hi('M32 18L44 14',3),58,23);
person('artist',0,'lilac',bow(59,94,'lemon'),beret,
 path('M73 101C57 81 106 62 114 90Q117 102 105 100Q97 102 100 109C96 121 79 111 73 101Z','amber')+
 dot(79,92,5,'blue')+dot(89,84,4.7,'berry')+dot(102,86,5,'leafy')+dot(85,103,4.2,'rose')+dot(98,97,4,D,.7)+
 rot(-19,ln('M22 71V108','#9d542e',5)+rect(17,69,10,12,2,'metal')+path('M17 69Q9 55 25 52Q33 71 17 69Z','blue'),22,86)+toolhand(25,102,0),{long:true});
person('dentist',6,'sea',medical,rect(22,17,76,13,4,'sky')+path('M23 22Q27 1 60 5Q93 1 97 22Z','sea'),path('M80 75Q85 68 96 73C115 63 119 81 111 94Q109 114 104 114Q100 114 97 99Q94 99 90 113Q84 119 82 96Q75 85 80 75Z','ice')+
  ln('M84 81Q85 76 90 77',W,3.5)+sparkle(109,65,.8,'lemon')+dot(82,86,2,W),{eyes:ln('M36 69L22 57M84 69L98 57','#249aaf',2.4)+rect(35,66,50,21,8,'seafoam')+hi('M44 73H75M44 79H75',2,.72)});
person('scientist',3,'ice',shirt,'',
 path('M85 72H104V84L116 102Q120 114 107 114H82Q70 114 74 102L86 85Z','metal')+rect(82,69,25,7,3,'ice')+
 path('M85 94H106L113 105Q115 110 106 110H83Q76 110 78 105Z','lilac')+dot(89,102,3,W,.7)+dot(95,89,2,'lilac')+dot(97,81,3,'rose')+dot(99,62,4,'rose')+dot(106,53,3,'lilac'),{eyes:specs,curls:true});
person('mail carrier',2,'blue',shirt+ln('M29 88L69 114','#ab5739',7),cap('blue',rect(46,9,28,18,3,'pearl')+ln('M47 11L60 21L73 11','#3591df',2),'ocean'),
 rot(12,rect(67,78,47,33,4,'metal')+rect(68,77,45,31,4,'pearl')+ln('M70 107L90 92L111 107','#8cb1d2',2)+path('M68 79L90 98L113 79Z','ice')+dot(91,94,5,'berry'),91,95)+toolhand(71,106,2));
person('singer',4,'rose',star(60,101,.9),bow(31,22,'rose'),rot(24,at(62,66,.46,mic),90,89)+toolhand(84,104,4)+
 ln('M9 70V49L23 44V62','#864bc8',4)+oval(6,70,5,4,'lilac')+oval(18,63,5,4,'lilac')+sparkle(105,39,.85,'lemon'),{long:true});
person('baker',0,'fire',overall,toque,
 rot(-13,rect(15,87,90,27,14,'brown')+rect(15,85,90,26,13,'amber')+repeat(5,i=>at(29+i*13,85,1,ln('M0 2L8 13','#b96120',5)+ln('M2 2L9 12','#fff6b2',3))),59,100)+toolhand(22,106,0)+toolhand(100,102,0));
person('nurse',5,'rose',medical+steth,path('M23 10Q60 4 97 10L89 34H31Z','ice')+plus(60,20,.84,'berry'),path('M96 88C81 67 60 97 96 113C132 97 111 67 96 88Z','berry')+ln('M82 94H89L94 87L98 102L102 95H111',W,2.1),{long:true});
person('builder',4,'fire',mirror(rot(-10,rect(32,87,10,29,2,'lemon'),37,100)),hard('lemon',ln('M33 30V22M87 30V22','#fa9a10',3)),
 rot(18,rect(91,77,10,38,3,'brown')+path('M79 69H103Q111 69 115 84L102 80H79Z','steel')+rect(75,66,10,18,2,'metal'),93,84)+toolhand(90,103,4));
person('photographer',3,'leafy',mirror(ln('M38 87L43 109','#354776',4)),'',at(28,60,.54,cam)+toolhand(34,103,3)+toolhand(88,103,3),{curls:true});
const flower=(x,y,k,f)=>at(x,y,k,repeat(6,j=>rot(j*60,oval(0,-7,5,7,f),0,0))+dot(0,0,5,'lemon'));
person('gardener',0,'leafy',overall,straw+flower(83,23,.79,'rose'),
 ln('M95 102L88 69M100 98L106 76','#229957',4)+flower(86,67,1.13,'rose')+flower(108,78,.8,'amber')+path('M85 98Q72 94 75 82Q88 83 93 96Z','leafy')+path('M80 94H113L107 115H85Z','fire')+rect(77,91,37,7,2,'amber'),{long:true});
person('vet',2,'sea',steth,'',oval(94,95,18,18,'sand')+oval(79,90,8,15,'brown')+oval(109,90,8,15,'brown')+dot(88,95,2.4,D)+dot(100,95,2.4,D)+oval(94,103,10,7,'pearl')+oval(94,101,4,3,'dark')+ln('M91 106Q94 108 97 106',F,1.7)+plus(57,99,.68,'pearl'));
person('mechanic',1,'blue',overall,cap('berry',rect(48,13,24,9,3,'amber'),'fire'),
 rot(20,path('M79 64Q69 83 86 88L86 111Q91 117 97 111L97 89Q116 83 104 64L99 77L87 77Z','steel')+ln('M91 88V104','#d5ecf9',3),94,87)+toolhand(89,104,1));
person('barber',6,'night',shirt+bow(58,94,'berry'),'',rot(-12,path('M88 97L78 57Q90 62 96 91Z','metal')+path('M103 97L110 55Q99 64 92 90Z','steel')+dot(94,91,5,'amber')+
 oval(86,104,9,12,'berry')+oval(86,104,4,7,W)+oval(103,104,9,12,'blue')+oval(103,104,4,7,W),93,89)+
 path('M60 66Q48 59 40 71Q53 72 60 69Q72 73 80 70Q72 59 60 66Z','dark'),{curls:true});
Object.assign(ART,map);
})();
