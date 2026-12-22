// Momo's room and wardrobe. All vector shapes use a 120 x 120 viewport.
;(() => {
  const palette={
    orange:'ffca62 ff9540 ee621d',yellow:'ffef79 ffcc37 f8a008',light:'fff8d2 ffe68f fdc353',
    mint:'aeffdf 50debe 0ab29e',aqua:'70ebe3 20c7c7 008799',blue:'70d3ff 318cec 2363cb',
    cyan:'a3f5ff 5cceff 3696e6',navy:'5578b2 2b4f89 193464',black:'556681 273f63 162445',
    wood:'ffcc87 e89a53 c96736',oak:'ea975b bf5d32 833527',cocoa:'b77556 834226 5f271f',
    white:'ffffff f2f9ff b4d4ef',ivory:'fff9dc fff0bf ffcc84',silver:'ecffff afcfeb 6696bf',
    glass:'c7fcff 7adbff 3fa6f2',purple:'c9bcff 8f80f5 6241b6',grape:'a897ff 6f55cf 3e2b8a',
    coral:'ff9e7b ff594e d93443',darkred:'f85261 d32449 9c1841',rose:'ffc6d2 ff759e df3478',
    pink:'fff3f7 ffb8d2 fc79a0',lime:'ddf66e 8ad44c 47ac5e',dark:'5794ad 256781 194357'
  };
  const W='#fff', navy='#224379', red='#9d2442', cream='#fff5d8';
  const p=(d,f,a=1)=>'<path fill="'+f+'" d="'+d+'" opacity="'+a+'"/>';
  const line=(d,f,w=3,a=1)=>'<path fill="none" stroke="'+f+'" stroke-width="'+w+'" d="'+d+'" opacity="'+a+'"/>';
  const gleam=(d,w=3,a=.8)=>line(d,W,w,a);
  const oval=(x,y,rx,ry,f,a=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" opacity="'+a+'"/>';
  const dot=(x,y,size,f,a)=>oval(x,y,size,size,f,a);
  const rect=(x,y,w,h,r,f,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" opacity="'+a+'"/>';
  const g=(tr,v)=>'<g transform="'+tr+'">'+v+'</g>';
  const rot=(a,v,x=60,y=60)=>g('rotate('+a+' '+x+' '+y+')',v);
  const at=(x,y,s,v)=>g('translate('+x+' '+y+') scale('+s+')',v);
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const pair=v=>v+g('translate(120 0) scale(-1 1)',v);
  const heart=(x,y,s,f)=>at(x,y,s,p('M0 9Q-15 -1 -8 -7Q-3 -11 0 -6Q5 -12 10 -6Q15 0 0 9Z',f));
  const sparkle=(x,y,s,f=W)=>at(x,y,s,p('M0 -10Q1 -1 8 0Q1 2 0 10Q-2 2 -8 0Q-1 -2 0 -10Z',f));
  const star=(x,y,s,f)=>at(x,y,s,p('M0 -12L4 -4L12 -3L6 3L8 11L0 7L-8 11L-6 3L-12 -3L-4 -4Z',f));
  function card(name,shapes) {
    let defs='';
    for(const [color,hex] of Object.entries(palette)){
      const key='="'+color+'"';
      if(!shapes.includes(key))continue;
      const id='a_'+name.replaceAll(' ','_')+'_'+color;
      defs+='<linearGradient id="'+id+'" x1=".24" y1="0" x2=".67" y2="1">'+
        hex.split(' ').map((v,i)=>'<stop offset="'+[0,.54,1][i]+'" stop-color="#'+v+'"/>').join('')+'</linearGradient>';
      shapes=shapes.split(key).join('="url(#'+id+')"');
    }
    ART[name]='<defs>'+defs+'</defs><g stroke-linecap="round" stroke-linejoin="round">'+shapes+'</g>';
  }
  // Furniture
  card('bed',rect(6,24,55,62,10,'oak')+rect(6,21,54,55,11,'wood')+gleam('M11 37V33Q12 26 20 26H46',3,.5)+
    rect(7,76,11,25,3,'oak')+rect(102,74,11,27,3,'oak')+rect(7,53,105,32,6,'oak')+
    rect(10,49,100,28,8,'white')+rot(-8,rect(14,37,36,23,9,'white')+gleam('M20 46Q20 41 28 41H38'),32,49)+
    p('M47 48H102Q110 48 110 56V78H41V57Q41 48 47 48Z','blue')+rect(36,47,14,32,5,'cyan')+
    star(69,62,.73,cream)+dot(86,56,3,cream)+dot(79,71,2.3,W)+star(103,60,.65,cream)+
    rect(33,76,79,8,3,'wood')+rect(96,53,17,36,5,'wood')+gleam('M100 65V58H107',2,.65));
  card('sofa',pair(rect(19,86,10,17,3,'oak'))+
    rect(12,20,96,65,17,'darkred')+rect(15,18,90,63,16,'coral')+
    pair(rect(16,18,44,50,14,'coral')+gleam('M23 39Q22 24 37 24H43',3,.56)+dot(39,43,3.5,'#d1314e',.59))+
    rect(9,64,102,32,10,'darkred')+rect(11,69,98,23,6,'coral')+
    rot(-15,rect(23,46,27,25,6,'yellow')+star(36,58,.72,cream),36,59)+
    rot(12,rect(72,44,26,27,6,'cyan')+heart(85,57,.6,W),85,57)+
    rect(16,64,88,18,8,'coral')+gleam('M22 68H96',3,.56)+
    pair(rect(4,51,21,38,10,'darkred')+rect(4,48,21,36,9,'coral')+gleam('M9 60Q9 53 16 53',3,.74)));
  card('lamp',oval(60,101,32,10,'navy')+oval(60,98,31,9,'aqua')+rect(55,48,10,49,5,'dark')+
    line('M57 67V91','#5cb8ce',2)+line('M81 56V77','#915533',2.5)+dot(81,78,5,'yellow')+
    dot(60,53,18,'light')+p('M35 19C38 7 81 7 85 19L102 59Q61 70 18 59Z','orange')+
    p('M43 18Q59 13 77 17L85 60Q60 65 33 60Z','yellow')+gleam('M38 42L44 22L60 18',4,.82)+
    p('M19 55Q59 64 101 55Q111 61 101 64Q60 74 18 64Q11 58 19 55Z','light')+
    sparkle(19,26,.87,'yellow')+sparkle(99,20,.6,'orange'));
  card('pillow',rot(-12,
    p('M15 36Q5 15 24 23L30 28Q62 17 92 28L102 20Q116 19 107 39Q116 61 106 83Q116 103 94 95L88 91Q56 103 30 92Q2 109 14 85Q3 57 15 36Z','blue')+
    p('M15 32Q5 12 24 20L30 25Q62 14 92 24L102 17Q116 16 107 35Q113 61 104 78Q116 98 94 90L88 86Q56 98 30 87Q2 104 14 81Q5 58 15 32Z','cyan')+
    gleam('M21 51Q19 30 41 29T74 28',4,.68)+line('M13 24L26 36M104 22L93 34M16 88L27 77M104 85L92 74','#2277c4',2.8,.46)+
    p('M65 35C31 34 29 78 62 79Q80 80 86 62C62 76 47 53 65 35Z','light')+star(77,46,.82,'yellow')+sparkle(35,63,.65)));
  card('key',rot(37,
    rect(51,47,18,68,5,'orange')+rect(53,51,14,59,4,'yellow')+
    p('M60 81H78Q82 81 82 85V91H73V98H82V107H60Z','orange')+p('M60 79H78Q82 79 82 82V88H72V95H81V103H60Z','yellow')+
    rect(56,65,3,41,1.5,'light')+
    p('M60 8A27 27 0 1 0 60 62A27 27 0 1 0 60 8ZM60 22A13 13 0 1 1 60 48A13 13 0 1 1 60 22Z','orange')+
    p('M60 5A27 27 0 1 0 60 59A27 27 0 1 0 60 5ZM60 18A13 13 0 1 1 60 44A13 13 0 1 1 60 18Z','yellow')+
    gleam('M38 33Q38 16 54 11',4)+rect(45,54,30,9,4,'orange')+rect(45,52,30,7,4,'light'))+
    sparkle(106,51,1,'yellow')+sparkle(50,21,.67,'orange'));
  card('door',rect(21,6,78,108,6,'oak')+rect(25,10,70,104,3,'#682f23')+rect(30,14,60,98,2,'wood')+
    rect(38,22,44,33,2,'oak')+rect(41,25,38,27,1,'glass')+p('M42 45L61 25H70L43 52H42ZM54 52L78 27V33L59 52Z',W,.54)+
    rect(58,24,4,30,0,'wood')+rect(40,37,41,4,0,'wood')+rect(38,74,44,29,3,'#bd5d29',.65)+rect(41,77,38,23,2,'wood')+
    rect(75,58,10,13,4,'cocoa')+dot(79,62,6,'yellow')+dot(77,60,1.7,W)+gleam('M25 37V12Q25 10 30 10H91',3,.48)+rect(16,109,88,7,3,'wood'));
  card('television',pair(line('M35 89L23 101',navy,8))+rect(5,18,110,78,10,'black')+rect(5,15,110,78,10,'navy')+
    rect(11,21,98,63,5,'black')+rect(12,22,96,60,4,'glass')+
    p('M13 64L55 22H74L14 82Q11 79 13 64ZM40 82L98 22H105L47 82Z',W,.3)+
    p('M46 36Q47 31 51 33L79 49Q83 52 79 55L52 71Q46 74 46 68Z','coral')+p('M54 43L70 52L54 61Z',W)+dot(60,88,2.1,'#94ffd1')+gleam('M16 33V27H42',2.5,.76));
  card('refrigerator',pair(rect(32,100,11,14,3,'navy'))+rect(24,7,73,103,9,'dark')+rect(23,5,69,104,9,'aqua')+
    rect(23,5,67,36,8,'mint')+rect(23,45,67,63,7,'mint')+rect(23,41,69,4,1,'dark')+gleam('M28 32V16Q28 10 38 10H76',3,.6)+
    rect(32,20,7,16,3.5,'aqua')+rect(31,18,6,16,3,'white')+rect(32,52,7,25,3,'aqua')+rect(31,50,6,25,3,'white')+
    star(71,26,.86,'yellow')+rot(9,rect(56,60,24,25,2,'ivory')+line('M61 69H74M61 75H69','#ba7331',2,.54)+dot(67,59,5,'coral'),68,73));
  card('mirror',at(3,3,.95,rot(21,
    rect(53,70,15,47,7,'darkred')+rect(52,68,14,46,7,'rose')+gleam('M56 87V104',2.8,.67)+
    oval(60,43,39,41,'darkred')+oval(60,40,39,40,'rose')+oval(60,40,33,34,'darkred')+oval(60,41,31,32,'glass')+
    p('M30 46L67 10Q73 12 78 15L35 59Q31 53 30 46ZM42 67L86 24Q88 28 88 31L48 70Z',W,.62)+
    gleam('M27 34Q30 16 47 7',3,.9)+sparkle(70,48,1.25)+sparkle(58,58,.63)+
    rect(48,76,24,8,4,'yellow')+heart(59,44,.5,W))));
  card('fan',oval(60,105,34,8,'navy')+oval(60,102,34,8,'blue')+rect(53,61,14,42,6,'navy')+rect(54,64,9,36,4,'blue')+
    dot(60,47,43,'navy')+dot(60,45,43,'blue')+dot(60,45,38,'white')+
    rep(3,i=>rot(i*120,p('M60 48C37 42 39 16 54 14Q72 9 79 23Q80 30 69 35L64 49Z','aqua')+gleam('M49 26Q51 18 60 18',3,.62),60,45))+
    rep(8,i=>rot(i*22.5,line('M60 8V82',W,1.55,.68),60,45))+
    '<circle cx="60" cy="45" r="25" stroke="white" stroke-width="1.8" opacity=".75" fill="none"/>'+
    dot(60,45,12,'blue')+dot(60,45,9,'cyan')+dot(57,42,3,W,.76)+dot(75,101,3,'coral'));
  // At home
  card('toothbrush',rot(39,
    rect(55,8,11,88,5,'aqua')+rect(61,10,16,29,3,'silver')+
    rep(5,i=>rect(61,i*6+10,i===0||i===4?16:14,4.8,2,i%2?'white':'cyan'))+
    rect(51,55,19,65,9,'aqua')+rect(51,53,16,61,8,'mint')+
    rect(55,64,8,32,4,'blue')+rep(4,i=>line('M56 '+(70+i*6)+'h6',W,2,.6))+
    gleam('M58 14V35M55 102V109',2.4)+
    p('M78 10Q81 1 91 6Q97 10 93 21Q87 33 96 39Q83 42 80 30Q77 23 78 10Z','mint')+
    gleam('M85 10Q90 12 87 20',3,.84))+
    dot(91,70,8,'glass')+dot(89,67,2.8,W)+dot(80,84,4,'cyan')+sparkle(40,35,.96,'cyan'));
  card('towel',rect(6,23,108,7,3,'metal')+pair(dot(10,26,7,'silver'))+
    rect(29,16,64,78,5,'darkred')+rect(23,16,63,85,5,'rose')+rect(23,85,63,5,0,'pink')+rect(23,77,63,3,0,'pink')+
    rep(12,i=>line('M'+(26+i*5.1)+' 99v6','#e5487d',3))+
    gleam('M29 65V25Q29 21 35 21H80',3,.57)+heart(55,49,1.52,cream)+sparkle(37,49,.6)+sparkle(72,43,.65));
  card('bathtub',pair(line('M26 86L22 104','#3970a1',8))+line('M17 58V30Q17 14 30 14Q43 14 43 28','#648ab6',7)+
    gleam('M16 32Q15 15 28 15',2)+rect(36,23,15,8,3,'silver')+
    rep(3,i=>line('M'+(39+5*i)+' 35v7','#32b9f7',2))+
    rep(6,i=>dot(21+15*i,[56,54,47,52,42,52][i],13,'glass'))+
    p('M8 53L17 83Q21 96 39 96H82Q102 96 105 79L112 53Z','blue')+
    p('M8 53L17 80Q21 91 36 91H74Q95 91 97 77L104 53Z','cyan')+
    rect(4,50,112,12,6,'white')+gleam('M18 64L22 76Q23 83 36 85',4,.62)+
    dot(88,22,7,'glass')+dot(86,20,2,W)+dot(65,29,5,'cyan')+dot(90,53,10,'white')+dot(78,56,7,'white'));
  const bubble=(x,y,s)=>dot(x,y,s,'glass')+dot(x-s*.26,y-s*.33,s*.29,W,.82)+dot(x+s*.4,y+s*.35,s*.15,W,.75);
  card('soap',rot(-19,
    rect(11,36,98,61,25,'darkred')+rect(11,32,98,57,25,'rose')+rect(11,27,98,53,25,'pink')+
    oval(61,52,30,17,'rose')+oval(61,54,30,16,'pink')+heart(61,54,1.13,'rose')+gleam('M21 54Q22 35 39 35H67',4,.85))+
    bubble(28,27,11)+bubble(46,14,6)+bubble(101,81,13)+bubble(81,91,8)+bubble(65,101,4)+sparkle(87,14,.7,'aqua'));
  card('vacuum cleaner',
    line('M79 66C130 48 103 -4 59 20L47 29','#32547d',10)+gleam('M88 56C118 35 95 8 70 18',2,.51)+
    line('M47 28L21 94','#7097bc',8)+gleam('M42 37L23 84',2)+
    line('M57 22L45 31L40 44',navy,11)+p('M7 95Q21 87 41 95L44 106H4Z','navy')+rect(4,103,42,6,3,'black')+rect(10,96,24,4,2,'cyan')+
    rot(21,rect(50,46,53,58,19,'darkred')+rect(50,41,53,57,19,'coral')+rect(61,48,30,9,4,'black')+
    gleam('M58 64Q56 50 65 49',3,.6)+rep(3,i=>line('M60 '+(68+5*i)+'h15',red,2.5,.67)),75,72)+
    dot(86,91,17,'navy')+dot(86,91,12,'silver')+dot(86,91,6,'metal')+dot(65,58,4,'yellow'));
  card('broom',rot(38,
    rect(55,-2,10,77,5,'wood')+gleam('M58 7V54',2.5,.7)+rect(53,0,14,22,6,'coral')+dot(60,6,3,'ivory')+
    p('M44 71H76Q80 96 96 109Q76 122 25 112Q39 95 44 71Z','orange')+
    p('M44 71H74Q78 97 87 110Q72 118 25 112Q39 95 44 71Z','yellow')+
    line('M48 86Q45 101 39 111M54 91L50 113M62 89V114M70 87L77 112','#d77020',2.5,.55)+
    rect(42,67,36,18,6,'aqua')+rect(38,76,44,7,3,'mint')+gleam('M47 71H61',2,.6)));
  card('teapot',line('M87 39C121 25 119 79 92 79','#147f90',11)+line('M88 38C119 27 116 70 96 75','#25c2b3',6)+
    p('M36 76Q14 76 9 46L3 34L18 34Q20 46 39 47Z','aqua')+oval(12,34,10,4,'mint')+oval(12,34,7,2,'dark')+
    oval(62,94,25,6,'dark')+oval(61,65,37,34,'aqua')+gleam('M32 66Q32 50 48 45',4,.65)+
    dot(60,25,7,'yellow')+p('M34 39Q39 26 60 26Q81 26 86 39Q62 45 34 39Z','mint')+gleam('M46 32L54 30',3)+
    rect(31,36,58,6,3,'yellow')+rep(5,i=>rot(i*72,oval(64,57,4.8,7,cream),64,66))+dot(64,66,5,'yellow'));
  card('trash can',rect(48,8,24,21,7,'dark')+rect(53,12,14,13,4,'white')+
    p('M20 31H100L92 101Q91 111 81 111H39Q29 111 28 101Z','aqua')+
    p('M20 31H89L84 101Q83 106 77 106H34Q28 106 28 101Z','mint')+
    rep(4,i=>line('M'+(34+16*i)+' 49l'+(4-3*i)+' 43','#058890',6,.55))+
    rect(15,25,90,14,4,'dark')+rect(17,21,86,13,6,'aqua')+rect(24,17,72,13,6,'mint')+gleam('M28 22H71',3,.7));
  card('washing machine',pair(rect(26,100,12,13,2,'navy'))+rect(17,8,88,101,8,'metal')+
    rect(16,6,83,101,8,'silver')+rect(16,6,80,99,8,'white')+rect(21,12,70,18,4,'silver')+
    rect(24,15,26,11,2,'navy')+rect(27,18,17,3,1,'mint')+dot(58,20,4,'blue')+dot(66,20,3,'coral')+
    dot(80,20,8,'navy')+dot(80,20,6,'white')+line('M80 19V15',navy,2)+dot(57,66,32,'metal')+dot(57,64,31,'blue')+
    dot(57,64,25,'navy')+dot(57,64,22,'glass')+p('M36 65Q49 55 58 66Q68 75 79 62Q77 86 56 86Q37 84 36 65Z','blue')+
    line('M36 65Q49 55 58 66Q68 75 77 65','#c1ffff',3)+gleam('M43 58Q45 48 57 47',3)+rect(82,59,7,11,3,'white'));
  card('window',rect(14,10,92,98,3,'oak')+rect(18,14,84,88,2,'wood')+rect(25,21,70,77,1,'glass')+
    p('M26 39L44 21H57L26 53ZM55 98L95 58V80L77 98Z',W,.47)+
    rect(56,17,8,83,0,'wood')+rect(23,56,75,8,0,'wood')+rect(7,99,106,11,3,'wood')+gleam('M11 102H106',3,.72)+
    pair(p('M13 16Q10 47 22 62Q12 75 10 93Q24 94 33 87L27 61Q39 51 42 17Z','coral')+
      line('M22 22Q19 42 24 53M26 65L20 86',red,3,.42)+rect(15,57,16,8,3,'yellow'))+
    rect(7,10,106,6,3,'navy')+pair(dot(9,13,6,'yellow')));
  // Clothes
  card('hat',rot(-12,
    oval(60,78,55,20,'orange')+oval(60,74,55,19,'yellow')+
    p('M22 73L27 47Q32 18 60 18Q88 18 93 47L98 73Q60 91 22 73Z','yellow')+
    p('M25 56Q60 71 95 56L98 73Q60 89 22 73Z','coral')+gleam('M36 45Q37 30 56 27',5,.6)+
    gleam('M12 74Q14 69 23 68',3,.7)+rep(5,i=>rot(i*72,oval(79,55,5,8,W),79,65))+dot(79,65,6,'orange')));
  card('shirt',p('M41 15L18 24L3 54L24 64L32 51L30 108Q60 116 90 108L88 51L96 64L117 54L102 24L79 15Z','cyan')+
    pair(p('M32 48L29 43L21 62L26 63Z','#1263af',.5)+line('M7 49L25 58','#1499dc',4,.6))+
    p('M42 15L49 6H71L78 15L60 41Z','navy')+line('M59 35V109','#066eb9',3,.62)+
    pair(p('M49 6L37 16L39 40L59 31Z','white'))+
    rep(5,i=>dot(60,i*14+43,2.8,W))+p('M68 43H83V55L75.5 60L68 55Z','blue')+
    gleam('M68 43H82',2.5)+gleam('M15 40L23 29L30 26',3,.69));
  card('pants',rot(7,
    p('M26 9H94L104 107L72 111L60 51L48 111L16 107Z','blue')+
    p('M60 51L64 40L79 110L72 111Z','#165799',.7)+
    pair(line('M27 42Q43 41 41 22','#f4da92',2,.94)+
      p('M16 99L50 103L48 111L15 107Z','navy')+gleam('M28 82L32 49',3,.42))+
    line('M60 19V38L65 34V22','#f4da92',2)+rect(25,8,70,13,3,'navy')+dot(60,14,4,'yellow')+pair(rect(36,7,6,16,1,'cyan'))));
  card('dress',p('M40 8L49 9Q59 28 71 9L80 8Q81 27 93 30L77 54Q99 76 110 98Q58 127 10 98Q27 66 43 54L27 30Q39 26 40 8Z','rose')+
    p('M45 54Q29 79 25 104L40 109Q42 86 51 54ZM74 54Q88 79 94 104L79 109Q76 85 67 54Z','#9c1356',.22)+
    line('M15 92Q58 116 105 92',cream,5)+gleam('M43 19L40 27',3,.66)+
    p('M39 47H81L78 56H42Z','yellow')+pair(p('M60 51Q40 34 42 52Q40 66 60 51Z','coral'))+dot(60,51,6,'yellow')+
    heart(60,32,.85,cream)+rep(5,i=>sparkle(33+14*i,82-(i%2*8),.54,cream)));
  card('skirt',p('M27 27H93L115 91Q92 103 77 98Q60 106 43 98Q28 104 5 91Z','purple')+
    pair(p('M39 29L15 96L26 99L43 29ZM50 29L36 99L45 99L53 29Z','grape'))+
    p('M58 29L54 102H66L62 29Z','grape')+line('M10 83Q60 103 110 83','#fce9ff',4)+
    rect(25,17,70,17,5,'grape')+gleam('M30 22H52',3,.58)+
    pair(p('M60 23Q35 2 40 25Q36 42 60 23Z','rose'))+dot(60,24,6,'yellow'));
  const longtop=p('M42 15L23 23Q18 25 15 40L4 89L23 94L32 59L30 106H90L88 59L97 94L116 89L105 40Q102 25 97 23L78 15Z','_fiber_');
  const cuffs=f=>pair(p('M5 83L25 88L23 97L3 92Z',f))+rect(29,99,62,10,3,f);
  card('jacket',longtop.replace('_fiber_','coral')+cuffs('darkred')+
    p('M60 33L38 8H82Z','darkred')+pair(p('M60 31L40 6L30 22L43 24L39 30L60 47Z','orange'))+
    line('M60 31V107',cream,3.5)+rect(57,33,6,12,2,'yellow')+pair(line('M36 69L48 81',red,5)+gleam('M36 67L47 78',2.5,.7))+
    star(75,50,.7,'light')+gleam('M16 64L22 36L26 30',4,.63));
  const sock=(f,f2)=>p('M19 8H57V67Q57 95 35 100L10 106Q-4 109 -8 96Q-11 81 4 76L20 69Z',f)+
    rect(16,7,43,15,4,f2)+rect(19,29,38,6,1,cream)+
    p('M56 66Q35 68 39 96Q57 90 56 66ZM0 78Q18 80 12 105Q-10 113 -8 93Q-8 82 0 78Z',f2)+
    gleam('M25 40V61',4,.55)+star(40,50,.83,cream);
  card('socks',at(16,2,.91,rot(4,sock('yellow','orange'),29,64))+at(56,8,.94,rot(5,sock('cyan','blue'),29,64)));
  const shoe=(f,f2)=>p('M4 68Q6 54 27 52L50 37Q57 26 67 32Q81 43 95 32Q103 30 104 47L108 77Q94 88 42 85L10 79Q3 78 4 68Z',f)+
    p('M78 55L101 40L108 77L87 80Z',f2)+p('M5 62Q20 62 24 76H4Z','white')+
    p('M3 70Q51 81 107 69L109 82Q63 97 8 83Q1 81 3 70Z','silver')+line('M7 74Q54 84 104 75',W,6)+
    rep(3,i=>line('M'+(31+i*9)+' '+(50-i*6)+'l8 10',W,4))+star(72,56,.87,cream)+gleam('M95 48L97 61',4,.43);
  card('shoes',at(3,-3,.87,rot(-8,shoe('orange','coral')))+at(9,25,.97,rot(7,shoe('blue','navy'))));
  card('scarf',rot(8,
    p('M36 29Q18 44 15 87L44 96Q53 45 76 35Z','darkred')+
    rep(5,i=>line('M'+(18+i*6)+' '+(87+i*1.7)+'l-3 9','#ce244a',4))+
    line('M21 73L43 80',cream,6)+
    p('M53 31Q60 79 89 96L110 74Q86 60 83 33Z','coral')+
    rep(5,i=>line('M'+(88+i*5)+' '+(96-i*5)+'l6 6','#ed3249',4))+
    line('M80 83L96 68',cream,7)+line('M72 74L88 60',cream,4)+
    oval(53,32,44,19,'darkred')+oval(53,28,33,10,'#8e2342')+
    p('M10 28Q50 55 96 28L94 46Q54 75 10 47Z','coral')+gleam('M19 42L33 47',3,.84)+
    rect(49,33,26,29,9,'rose')+line('M54 37Q60 46 55 58',W,3,.38)));
  const glove=(f,f2)=>p('M4 59L-4 37Q-7 28 0 27Q5 26 9 37V12Q9 5 15 6Q20 7 20 12V27V7Q20 -1 26 0Q32 0 32 8V27V11Q32 5 38 6Q44 6 44 13V31V23Q44 17 49 17Q55 17 55 24L54 56Q54 68 44 80H17Q6 69 4 59Z',f)+
    rect(10,74,42,16,5,f2)+rep(5,i=>line('M'+(16+7*i)+' 78v7',W,2,.5))+
    line('M20 15V31M32 15V31M44 24V35',navy,1.9,.32)+gleam('M13 15V27',3,.78)+star(30,52,1.15,cream);
  card('gloves',at(9,16,.9,rot(-10,glove('aqua','blue'),24,50))+
    g('translate(111 16) scale(-.9 .9)',rot(-10,glove('aqua','blue'),24,50)));
  card('sweater',longtop.replace('_fiber_','aqua')+cuffs('dark')+
    p('M41 11Q60 22 79 11L81 22Q60 39 39 22Z','dark')+
    line('M16 65L26 68M94 68L104 65',cream,5)+
    rep(4,i=>line('M'+(32+14*i)+' 48l7 7 7-7',cream,4))+
    rep(4,i=>line('M'+(32+14*i)+' 75l7 7 7-7',cream,4))+
    rep(5,i=>dot(36+i*12,65,3,'light'))+
    gleam('M21 49L24 35Q25 30 31 29',3,.6));
  const boot=(f,f2)=>p('M22 8H66L61 68L66 93H3Q-7 68 20 64L27 61Z',f)+
    rect(19,5,51,13,4,f2)+rect(2,88,66,10,3,'navy')+line('M6 86H63',cream,4)+
    gleam('M31 24L34 53M11 78Q12 73 22 71',4,.74)+heart(46,41,.95,f2);
  card('boots',at(3,8,.93,boot('orange','coral'))+at(43,11,1.03,boot('yellow','orange')));
  card('sunglasses',rot(10,line('M7 47L33 30L42 35M113 47L84 30L75 35','#a23235',8)+
    line('M8 48H112','#e44039',9)+
    pair(p('M5 48Q28 39 55 47V60Q53 85 28 85Q10 84 7 68Z','coral')+
      p('M12 51Q27 45 49 51Q51 79 30 79Q14 79 12 51Z','black')+
      p('M14 62L27 49H36L17 69ZM20 73L43 50H47L24 76Z','#b0f5ff',.68)+gleam('M13 47L27 45',2.6,.66))));
  card('belt',rot(10,oval(60,57,55,32,'cocoa')+oval(60,53,55,32,'wood')+
    oval(60,55,46,24,'cocoa')+oval(60,62,40,17,'ivory')+
    p('M5 53Q60 99 115 53V76Q60 121 5 76Z','wood')+
    p('M43 72Q88 77 115 53V76Q91 93 43 97Z','oak')+rect(35,63,40,37,6,'yellow')+rect(42,70,26,24,3,'wood')+
    line('M57 82H71','#ffdc63',5)+gleam('M39 79V68H57',3)+
    rep(3,i=>dot(83+i*11,80-i*5,2.8,'#6b261c'))+gleam('M15 42Q26 26 56 26',4,.62)));
  card('tie',at(3,3,.95,rot(17,
    p('M51 31H69L82 94L60 115L38 94Z','blue')+p('M51 31H69L79 86L60 106L41 94Z','purple')+
    p('M50 39L70 32L72 41L48 51ZM45 63L75 52L77 62L42 75ZM41 87L79 73L80 85L46 96Z','light')+
    p('M36 7H84L81 21L69 36H51L39 21Z','grape')+p('M37 6H83L80 18L69 31H51L40 18Z','purple')+
    gleam('M44 11H67',3.4,.82)+line('M47 24L52 30','#6851b2',3,.72))));
  card('purse',line('M34 55V37C34 4 86 4 86 37V55','#bd2a53',10)+gleam('M32 37Q32 13 58 13',3,.71)+
    p('M19 47Q19 39 28 39H92Q101 39 101 47L110 96Q112 107 103 107H17Q7 107 10 96Z','darkred')+
    p('M20 44H100L107 94Q109 102 101 102H19Q11 102 14 94Z','rose')+
    pair(rect(28,34,11,20,3,'yellow'))+p('M15 44Q60 36 105 44L100 69Q60 84 20 69Z','coral')+
    rect(49,62,22,22,6,'yellow')+heart(60,73,.73,'light')+gleam('M23 59L25 49L57 46',3,.7));
  card('shorts',p('M20 22H100L112 96L68 101L60 79L52 101L8 96Z','mint')+
    pair(p('M21 23H32L19 97L8 96Z','aqua')+line('M13 89L48 94',W,4)+line('M24 56Q41 53 42 35','#008b81',3,.6))+
    rect(18,18,84,17,5,'aqua')+pair(line('M60 28C49 8 35 39 60 28L51 48',cream,4))+dot(60,28,4,'yellow')+gleam('M28 23H42',3,.7));
  const ring=(x,y,r,w,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+f+'" stroke-width="'+w+'" fill="none"/>';
  card('ring',rot(14,
    ring(60,71,35,16,'orange')+ring(59,69,35,12,'yellow')+
    gleam('M28 86Q23 75 27 59',4)+
    p('M30 24L45 8H75L90 24L60 54Z','blue')+p('M30 24L45 8H75L90 24Z','cyan')+
    p('M45 8H75L82 15L73 24H47L38 15Z','glass')+
    p('M47 24L60 53L73 24Z','aqua')+p('M45 8L60 24H30ZM75 8L90 24H60Z',W,.32)+
    gleam('M38 23L47 12H65',4,.91))+
    sparkle(19,30,1.1,'yellow')+sparkle(109,60,.84,'cyan'));
  card('umbrella',rot(13,
    line('M60 9V93Q60 107 47 107Q35 107 35 96',navy,7)+
    line('M60 85V93Q60 107 47 107Q35 107 35 96','#ff693a',9)+gleam('M38 96Q38 103 46 104',3,.68)+
    p('M5 62Q8 17 60 13Q111 16 115 62Q100 44 87 62Q73 44 60 62Q47 44 33 62Q17 44 5 62Z','coral')+
    p('M60 13Q35 23 33 62Q47 44 60 62Z','yellow')+p('M60 13Q78 18 87 62Q100 44 115 62Q110 17 60 13Z','yellow')+
    gleam('M17 43Q26 24 43 22',4,.75)+gleam('M46 31L52 23',3,.58)));
  card('crown',rot(-6,
    p('M12 39L37 60L60 19L83 60L109 39L96 100H24Z','orange')+
    p('M12 37L37 54L60 16L83 54L108 37L95 95H25Z','yellow')+
    p('M60 41L74 61L60 81L46 61Z','orange')+p('M60 45L70 61L60 75L50 61Z','coral')+
    pair(dot(11,34,8,'yellow')+dot(9,31,3,W)+dot(33,70,6,'aqua')+dot(31,68,2,W))+
    dot(60,16,10,'yellow')+dot(57,14,3.5,W)+rect(20,85,80,16,6,'orange')+rect(18,82,84,14,6,'yellow')+
    gleam('M25 87H64',3,.83)+sparkle(89,21,1,'orange')+sparkle(58,56,.58)));
})();
