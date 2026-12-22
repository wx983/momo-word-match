// Animal cards. All coordinates use the same 120 x 120 viewBox.
(() => {
  const result = {};
  let id, defs, swatches;
  function begin(name) {
    id = 'momo_' + name + '_';
    defs = [];
    swatches = Object.create(null);
  }
  function color(s) {
    if (!s.includes(' ')) return s === 'none' ? s : '#' + s;
    if (swatches[s]) return swatches[s];
    const name = id + defs.length, list = s.split(' ');
    const stops = list.map((c, i) =>
      '<stop offset="' + i / (list.length - 1) + '" stop-color="#' + c + '"/>').join('');
    defs.push('<radialGradient id="' + name + '" cx=".36" cy=".21" r=".84">' + stops + '</radialGradient>');
    return swatches[s] = 'url(#' + name + ')';
  }
  const path = (fill, d, opacity = 1) =>
    '<path fill="' + color(fill) + '" opacity="' + opacity + '" d="' + d + '"/>';
  const draw = (stroke, width, d, opacity = 1) =>
    '<path fill="none" stroke="' + color(stroke) + '" stroke-linecap="round" stroke-linejoin="round" stroke-width="' + width + '" opacity="' + opacity + '" d="' + d + '"/>';
  const oval = (x,y,w,h,fill,tilt = 0,opacity = 1) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + h + '" fill="' + color(fill) + '" opacity="' + opacity + '"' +
    (tilt ? ' transform="rotate(' + tilt + ' ' + x + ' ' + y + ')"' : '') + '/>';
  const pair = s => s + '<g transform="translate(120 0) scale(-1 1)">' + s + '</g>';
  function finish(name, body) {
    result[name] = '<defs>' + defs.join('') + '</defs>' + body;
  }
  const white = 'ffffff', ink = '392539', cream = 'fffefa fff6de ffdaa6',
        fur = 'ffffff fffefa e0dfee', rose = 'ffb8b1 ff837f e85a70',
        night = '59617f 373754 202039', caramel = 'ffe58c ffb438 ea6b20',
        cocoa = 'cb8051 9f5037 6d342a', orange = 'ffcb56 ff8430 db451b';
  const shine = (d, w=3, a=.44) => draw(white,w,d,a);
  const eye = (x,y,r=5.6) =>
    oval(x,y+.8,r+.65,r*1.18,white,0,.43) +
    oval(x,y,r,r*1.16,'544050 2b2033 181325') +
    oval(x+.6,y+r*.57,r*.55,r*.27,'a66c66',-8,.63) +
    oval(x-r*.29,y-r*.48,r*.32,r*.34,white) +
    oval(x+r*.45,y+r*.15,r*.14,r*.14,white,0,.8);
  const eyes = (x,y,r) => eye(x,y,r) + eye(120-x,y,r);
  const pink = (x,y,w=6.8) => pair(oval(x,y,w,w*.52,'ff797c',8,.52));
  const snout = (x,y,w=1,fill=ink) =>
    '<g transform="translate('+x+' '+y+') scale('+w+')">' +
    path(fill,'M-6.8 -1.8C-6.8 -6 6.8 -6 6.8 -1.8C6.8 .6 2.7 4.7 0 4.7S-6.8 .6-6.8 -1.8Z') +
    oval(-2.1,-2,2.2,1,white,-12,.64) + '</g>';
  const grin = (d, width=2.35, tint=ink) => draw(tint, width, d);
  const sparkle = (x,y,r) => '<g transform="translate('+x+' '+y+') scale('+r+')">' +
    path(white,'M0 -1Q.06 -.07 .82 0Q.06 .07 0 1Q-.06 .07-.82 0Q-.06-.07 0-1Z') + '</g>';

  begin('cat');
  finish('cat',
    pair(path(caramel,'M14 51C11 40 12 15 17 13Q23 10 45 29L35 55Z') +
         path('ec6474 ffb287','M18 46Q16 19 21 20Q28 22 37 34L30 46Z') +
         shine('M17 28Q17 16 21 17',2.4)) +
    path(caramel,'M60 23C87 23 100 38 105 56Q111 60 113 66L107 67L112 74L105 74Q97 104 60 104T15 74L8 74L13 67L7 66Q9 60 15 56Q24 23 60 23Z') +
    path(cream,'M15 73Q31 68 44 74Q49 67 60 67T76 74Q89 68 105 73C99 94 78 101 60 101S21 94 15 73Z') +
    path('e66b22','M55 23Q60 22 65 23Q65 42 60 42Q55 42 55 23Z') +
    pair(path('ed7626','M38 27L46 24Q50 37 47 39Q43 40 38 27ZM16 56L18 50Q31 53 30 56T16 56Z') +
      draw('955035',1.95,'M26 77L7 75M26 82L10 86') +
      oval(43,77,12,10,white,0,.69)) +
    shine('M24 46Q28 39 34 36',3.5) +
    pink(26,70) + eyes(39,61,6.3) +
    grin('M60 75v4M60 79Q54 87 49 79M60 79Q66 87 71 79',2.4,'763a32') +
    snout(60,73,.84,'d95861')
  );

  begin('dog');
  finish('dog',
    path(cream,'M60 20Q94 18 102 54Q116 101 60 105Q4 101 18 54Q26 18 60 20Z') +
    path('ffd68c d98443 a05535','M22 46Q31 17 57 21Q47 26 50 45C57 72 39 82 18 72Q12 59 22 46Z') +
    pair(path(cocoa,'M43 23C32 14 21 18 13 32Q0 57 12 72Q19 81 24 68C31 51 24 35 43 23Z') +
      shine('M14 46Q17 29 28 25',3,.26)) +
    path(white,'M56 64Q60 55 65 65Q69 72 80 75Q89 83 79 91H41Q31 83 40 75Q50 72 56 64Z',.84) +
    pink(31,74,6) + eyes(42,60,6.4) +
    path(rose,'M52 81Q60 85 68 81L67 89C66 99 54 99 53 89Z') +
    draw('d4405a',1.8,'M60 84v5') +
    grin('M60 75v5M60 80Q50 87 46 78M60 80Q70 87 74 78') +
    snout(60,73,1.26,'544050 2b2033 21182a')
  );

  begin('rabbit');
  finish('rabbit',
    pair(path(fur,'M30 55C14 26 20 5 30 4C41 3 50 21 52 48Z') +
      path('ffc5ba ff939a ee6f89','M35 48C25 32 25 12 31 12C37 11 44 32 44 46Z') +
      shine('M30 17Q29 22 31 29',2.6)) +
    path(fur,'M60 37C80 37 93 47 98 61C116 93 93 110 60 110S4 93 22 61Q30 37 60 37Z') +
    path('fffaf7','M25 71Q20 86 27 90Q18 91 13 83Q17 84 20 82Z') +
    pink(31,84,8.2) + eyes(42,72,6) +
    grin('M60 83v4M60 87Q55 94 50 88M60 87Q65 94 70 88',2.3,'723e4a') +
    snout(60,82,.73,'e96781') +
    pair(draw('b38587',2.35,'M36 58Q39 55 43 56',.78))
  );

  begin('panda');
  finish('panda',
    pair(oval(26,32,18,17,night,-27) + shine('M14 31Q17 21 28 21',2.8,.29)) +
    path(fur,'M60 21C88 21 105 41 108 68C111 95 86 107 60 107S9 95 12 68Q16 21 60 21Z') +
    pair(oval(38,62,15,19,night,31) + oval(40,61,7.6,8.5,'fffafa')) +
    eyes(40,61,6.1) + pink(28,81,7.2) +
    grin('M60 78v3M60 81Q53 88 48 81M60 81Q67 88 72 81') +
    snout(60,75,.93,night)
  );

  begin('bear');
  finish('bear',
    pair(oval(27,34,18.5,18.5,cocoa) + oval(27,34,11,11,'74342b c46248') + shine('M15 29Q20 20 28 20',3,.32)) +
    path('eaab69 c97b43 92442c','M60 23C90 23 102 41 105 67Q110 104 60 106Q10 104 15 67C18 41 30 23 60 23Z') +
    shine('M31 41Q37 34 46 32',3) +
    pair(oval(38,58,5,2.2,'71312e',-12)) +
    oval(60,81,22,18,cream) + pink(28,79,6.2) +
    eyes(39,66,5.2) + grin('M60 79v5M60 84Q55 90 50 84M60 84Q65 90 70 84') +
    snout(60,76,1.32,'724037 40202a')
  );

  begin('fox');
  finish('fox',
    pair(path('733937 462335','M16 55Q6 27 14 11Q24 6 45 30L34 48Z') +
         path(orange,'M16 51Q11 32 21 19Q31 20 45 33L25 57Z') +
         path('ffb787 ff8c73','M20 47Q17 33 22 25Q33 30 36 41Z')) +
    path(orange,'M60 24Q89 24 101 51L112 59L105 62L115 71Q99 80 77 88L60 94L43 88Q21 80 5 71L15 62L8 59L19 51Q31 24 60 24Z') +
    path(cream,'M14 62Q41 60 60 85Q79 60 106 62L115 71L108 72L112 78L103 79Q90 96 60 105Q30 96 17 79L8 78L12 72L5 71Z') +
    pair(oval(38,48,5.8,2.4,'fff1bb',-24)) + eyes(39,60,5.8) + pink(28,73) +
    grin('M54 92Q60 95 66 92',2) + snout(60,84,1.15,night) + shine('M40 34Q46 30 53 30',3.3)
  );

  begin('lion');
  finish('lion',
    path('ff9c39 eb5423 b52b19','M60 6Q72 1 80 14Q98 8 102 27Q118 31 111 50Q123 65 109 74Q115 94 96 96Q91 113 74 107Q60 122 46 107Q29 113 24 96Q5 94 11 74Q-3 65 9 50Q2 31 18 27Q22 8 40 14Q48 1 60 6Z') +
    pair(oval(29,39,12,12,caramel) + oval(29,39,7,7,'c45830')) +
    path(caramel,'M60 27Q94 29 93 58C108 86 80 99 60 99S12 86 27 58Q26 29 60 27Z') +
    path('ff9432 db4620 c33a1a','M41 21Q48 35 65 42L64 36Q72 40 82 37Q73 35 74 21Q59 10 41 21Z') +
    shine('M46 14Q50 9 58 10',2.8,.32) + eyes(43,60,5) + pink(34,71,5.5) +
    path('632730','M51 76H69Q69 88 60 88T51 76Z') + oval(60,85,5,2.7,rose) +
    pair(oval(51,73,11,9,cream) + oval(47,72,1.3,1.3,'b57342') + oval(51,76,1,1,'b57342')) +
    snout(60,68,1.12,'7f3832 49202b')
  );

  begin('tiger');
  finish('tiger',
    pair(oval(28,31,17.4,17.4,night) + oval(28,31,12,12,cream)) +
    path(orange,'M60 20Q96 20 104 57Q113 88 89 97Q60 111 31 97Q7 88 16 57Q24 20 60 20Z') +
    path(cream,'M14 75Q38 71 60 72Q82 71 106 75C106 91 87 105 60 105S14 91 14 75Z') +
    pair(path('412836','M37 25Q42 23 46 22L49 38Q45 38 37 25ZM18 51L21 44Q35 54 32 56Q30 58 18 51ZM14 68L15 60Q33 66 32 68Q30 70 14 68ZM17 84L15 78L30 77Q28 81 17 84Z') +
         oval(40,51,7.7,3.6,'fff3d2',-17)) +
    path('412836','M53 20Q60 19 67 20Q64 45 60 43Q56 45 53 20Z') +
    eyes(41,63,5.8) + pink(33,75,5.6) +
    pair(oval(51,81,11,9,'fffdf5') + oval(43,81,1.1,1.1,'8c5943') + oval(46,78,1.1,1.1,'8c5943')) +
    grin('M60 77v6M60 83Q54 90 48 84M60 83Q66 90 72 84') + snout(60,75,1.14,'954446 492230')
  );

  begin('monkey');
  finish('monkey',
    pair(oval(21,67,16.8,17.9,cocoa) + oval(21,67,10,11,'ffb484 ef7565')) +
    path('d88c53 aa5632 71302a','M20 62Q20 32 48 22Q57 20 52 11Q62 12 65 19Q69 16 69 11Q76 15 74 23Q100 32 100 62Q105 106 60 107Q15 106 20 62Z') +
    path('fff1c1 ffdaa2 f49a63','M60 44C33 20 19 55 33 69C10 91 41 102 60 102S110 91 87 69C101 55 87 20 60 44Z') +
    eyes(43,60,5.9) + pink(36,78,6.1) +
    pair(oval(56.5,71,1.5,2.3,'864638',38)) +
    path('62283a','M47 80Q60 85 73 80Q72 93 60 93T47 80Z') +
    path(rose,'M52 90Q60 84 68 90Q60 97 52 90Z') + shine('M34 36Q39 30 46 29',3,.38)
  );

  begin('elephant');
  finish('elephant',
    pair(path('b9def7 91a8e6 7579c3','M39 36C21 3 -2 28 5 54Q6 94 34 88L49 61Z') +
         path('ffc1bc ee91ae c779a4','M34 43C20 18 7 32 12 52Q12 78 33 81L42 65Z') +
         shine('M9 39Q12 26 19 26',3)) +
    path('d5ebff a9c5ee 7688d0','M60 16Q92 16 93 59Q95 84 60 89Q25 84 27 59Q28 16 60 16Z') +
    pair(path(cream,'M44 76Q44 88 33 91Q45 96 54 80Z')) +
    eyes(43,58,5.4) + pink(38,70,6) + shine('M40 35Q44 26 55 24',4) +
    path('bdd6f6 9bb5ec 697fc3','M48 72C51 85 42 109 66 110C84 110 94 89 81 88C76 87 75 99 68 94C65 89 71 80 72 72C71 63 49 63 48 72Z') +
    oval(83,91,5.3,3.3,'645c98',18) + draw('768ac6',2,'M53 78Q58 76 62 78M54 85Q58 83 61 85M54 92L60 91') +
    shine('M55 72Q58 70 62 71',3) + pair(draw('6174bd',2.4,'M37 45Q40 42 45 43'))
  );

  begin('giraffe');
  finish('giraffe',
    pair(draw('dc8e38',7.6,'M47 34L44 15') + oval(44,14,8.1,8.1,cocoa) +
      path(caramel,'M43 37Q25 15 8 24Q11 50 36 47Z') +
      path('d36044 f68d55','M36 41Q23 28 15 29Q23 43 36 41Z')) +
    path('ffed90 ffc94d e98831','M60 25Q94 23 90 65Q86 78 88 92Q81 110 60 110Q39 110 32 92Q34 78 30 65Q26 23 60 25Z') +
    path('b66033 91392c','M53 25Q64 23 71 26L68 34L57 36L50 31Z') +
    pair(path('b85e2e','M34 40L43 39L45 47L38 52L30 49Q31 44 34 40ZM30 64L35 65L38 73L33 77Z')) +
    eyes(46,60,5.35) + pink(42,72,5.8) +
    oval(60,93,29,18.7,cream) + pair(oval(49,88,2.9,3.8,'9f533e',-32)) +
    grin('M51 98Q60 105 69 98',2.3,'834635') + shine('M42 85Q46 81 51 81',2.7,.73)
  );

  begin('pig');
  finish('pig',
    pair(path('ffbcbd f6919b d55775','M44 34Q29 8 12 15Q7 37 18 56Z') +
      path('ce4162 ed667b ff9b93','M34 34Q24 22 17 22Q16 39 22 45Z') + shine('M16 18Q21 16 26 20',2.8)) +
    path('ffd0c8 ffa7aa f27789','M60 24Q102 24 107 66Q111 105 60 105Q9 105 13 66Q18 24 60 24Z') +
    shine('M27 47Q34 35 48 34',4) + oval(23,55,2.5,3.4,white,23,.49) +
    eyes(38,59,5.3) + pink(28,73,7.8) +
    grin('M52 91Q60 97 68 91',2.4,'9a3b53') +
    oval(60,75,22,14.9,'e2647e') + oval(60,73,22,14.3,'ffcbbe ff9293 ff7287') +
    pair(oval(51,74,3.9,6,'96334f c85365',-6)) +
    shine('M45 67Q48 63 54 63',2.7,.68)
  );

  begin('cow');
  finish('cow',
    pair(path(caramel,'M27 38Q16 29 24 13Q28 27 42 27Z') +
         path(night,'M35 42Q19 27 3 36Q6 61 32 53Z') +
         path('f58c95 ffafaa','M28 48Q18 39 9 41Q15 52 28 48Z')) +
    path(fur,'M60 21Q102 21 97 76Q96 107 60 107Q24 107 23 76Q18 21 60 21Z') +
    path(night,'M60 21Q102 21 97 76L87 83Q67 78 67 65C66 48 74 42 63 34Q57 28 60 21Z') +
    oval(79,61,7.3,8.2,white) + eyes(41,61,5.65) + pink(32,72,5.4) +
    oval(60,89,38,19.5,'ffccc1 ffa5a1 ea737e') +
    pair(oval(45,86,3.7,4.9,'a24655',-20)) +
    grin('M51 96Q60 103 69 96',2.35,'8e3f47') + shine('M33 83Q37 78 42 78',3)
  );

  begin('sheep');
  finish('sheep',
    path(fur,'M60 15Q79 7 85 24Q106 23 103 43Q116 53 104 69Q110 88 91 90Q87 111 72 104Q60 116 48 104Q33 111 29 90Q10 88 16 69Q4 53 17 43Q14 23 35 24Q41 7 60 15Z') +
    pair(path('ce9576 a76a58 744144','M36 49C18 46 5 56 6 66Q11 79 34 64Z') +
      path('e78283 ffa098','M30 55Q16 54 11 65Q19 70 30 60Z')) +
    path('d8a585 b5795c 814c44','M60 29C99 29 102 96 60 96S21 29 60 29Z') +
    oval(60,74,17,14,'ffdeb8 f1bd93') +
    eyes(44,60,4.9) + pink(39,71,4.6) +
    grin('M60 74v4M60 78Q56 83 52 79M60 78Q64 83 68 79',2.15) + snout(60,71,.72) +
    path('ffffff fffdf7 e9e5ee','M60 13Q80 9 83 26Q102 28 94 43Q88 51 77 45Q66 57 55 47Q45 53 39 44Q25 49 23 37Q20 23 38 23Q45 8 60 13Z') +
    draw('edebed',2.9,'M49 34C59 39 66 29 59 25Q55 23 53 27')
  );

  begin('horse');
  finish('horse',
    pair(path(cocoa,'M33 48Q14 34 23 10Q38 13 47 34Z') + path('ea887b f7a378','M32 38Q24 28 27 18Q37 25 39 35Z')) +
    path('8a4b40 512d35 341f2d','M78 34Q95 38 95 60Q98 83 105 83L95 86L102 95Q95 101 80 96Z') +
    path('fac07c c5723e 8b3d2c','M60 24Q96 24 89 64Q85 80 86 90H34Q35 80 31 64Q24 24 60 24Z') +
    path(cream,'M48 36Q59 58 53 83L69 83Q61 66 73 37Z') +
    eyes(43,60,5.4) + pink(41,72,5) +
    path('8e4b37 542834 371e29','M81 31C100 22 74 9 61 17Q44 17 35 28Q35 35 23 42Q32 47 46 40L39 47Q61 48 70 33Q81 46 93 40Q82 37 81 31Z') +
    shine('M41 33Q46 25 60 24',3,.3) + oval(60,92,29.4,18.9,'ffe3c3 fbc39e da8563') +
    pair(oval(46,88,3.3,4.15,'774039',-14)) +
    grin('M53 98Q60 103 67 98',2.2,'87443e') + shine('M39 85Q43 80 49 80',2.7,.69)
  );

  begin('duck');
  finish('duck',
    path('ffcf43 ffb11d e35f18','M44 99Q49 109 30 111Q46 117 56 111L65 99Z') +
    path('ffed73 ffd833 f69622','M32 60Q13 49 23 28Q31 11 52 14Q55 11 52 6Q59 6 64 14L70 9L69 18Q91 32 78 60Q91 74 110 62C119 96 93 106 62 106Q11 106 17 77Q18 66 32 60Z') +
    path('fffcb3 fde25e','M37 63C15 64 17 90 33 96Q55 105 71 100C63 95 55 81 55 71Z') +
    path('ffb01b ed791a','M35 46Q30 54 11 50Q9 62 28 63Q45 61 46 53Z') +
    path('ffbd47 ff9322 f66521','M37 43Q26 46 13 46Q5 50 14 55Q32 59 46 51Z') +
    draw('d64e1f',2.1,'M14 55Q32 59 44 52') + oval(30,48,2,1.05,'bd5428') +
    eye(54,39,6.3) + oval(63,51,7,4,'ff8774',0,.71) +
    path('ffef70 ffd332 e9900d','M55 74C55 59 82 76 98 73Q96 82 89 83L94 85C79 100 51 93 55 74Z') +
    shine('M28 37Q30 25 41 23M63 73Q70 72 77 75',3.8,.62)
  );

  begin('penguin');
  finish('penguin',
    pair(oval(42,105,14.7,6.6,orange,-8) + path(night,'M29 55C22 48 5 86 10 92Q21 96 34 76Z')) +
    path('53678c 35456d 182243','M60 8C90 8 94 31 96 54Q109 105 60 105T24 54C26 31 30 8 60 8Z') +
    path('ffffff fffcf6 e4dce4','M60 40C51 20 26 28 31 57Q17 98 60 100Q103 98 89 57C94 28 69 20 60 40Z') +
    eyes(44,49,5.7) + pink(37,62,5.8) +
    path('ffcc44 ff982b e05412','M49 59Q60 47 71 59Q61 75 49 59Z') +
    draw('eb6b1e',1.7,'M50 59Q60 64 70 59') +
    shine('M39 25Q45 17 56 16',3.6,.35)
  );

  begin('fish');
  finish('fish',
    path('ffe059 f28531','M42 34Q50 20 75 20L71 28Q85 27 85 45ZM47 87Q56 103 77 97L70 81Z') +
    path('ffe453 ffad2b fc6921','M78 60C90 48 122 20 113 47Q109 60 113 75C118 100 86 75 78 60Z') +
    draw('ef8120',2.6,'M94 56L105 47M94 64L105 74') +
    path('a0fff5 20cded 0075cb','M6 59C19 22 72 19 95 60Q47 122 6 68L11 64Z') +
    path('fff9a3 ffd747 ee8921','M50 32Q59 33 64 35Q79 58 66 86Q57 90 51 91Q70 60 50 32Z') +
    path('88eafe 18c1fb 0378cf','M49 65Q57 56 72 64L69 71L74 75Q53 88 49 65Z') +
    draw('1a86cc',2,'M57 68L65 69M57 72L63 74') +
    oval(31,55,11,12,white) + eye(29,55,8.2) +
    draw('214374',2.2,'M9 65Q15 69 21 65') + oval(35,71,7,3.3,'ff9184',3,.83) +
    shine('M34 40Q40 37 49 38',3.4,.76) +
    oval(14,31,6.6,6.6,'befffe 5fd3ed') + oval(12.1,29,2,2,white) +
    oval(28,20,4.1,4.1,'c6ffff 46cbe8') + oval(27,19,1.1,1.1,white)
  );

  begin('frog');
  finish('frog',
    pair(oval(32,40,20,20,'c7fb64 88d846 49b049')) +
    path('bff366 7fd942 38a854','M60 31Q93 31 107 56Q122 99 60 101Q-2 99 13 56Q27 31 60 31Z') +
    path('ffffd9 fff3ab efce78','M14 79Q61 61 106 79Q98 101 60 101T14 79Z') +
    pair(oval(32,41,13,14.2,'fffef4') + shine('M22 31Q25 26 33 26',2.8)) +
    eyes(32,41,8) + pair(oval(55,60,1.55,2.5,'348446',-12)) + pair(oval(26,66,7.7,4.3,'ff9486',8,.87)) +
    path('623948 472136','M36 70Q60 77 84 70C80 93 40 93 36 70Z') +
    path('ff9d8a fe6081','M44 81Q60 72 76 81Q60 92 44 81Z') +
    grin('M34 70Q60 78 86 70',2.7,'40313b')
  );

  begin('butterfly');
  finish('butterfly',
    pair(path('9679f3 7840ce 47209e','M57 53C33 -3 -18 1 16 56L26 66C5 87 29 125 57 87Z') +
         path('8dfff5 36d7fa 2370e4','M53 56C39 26 17 16 14 25Q9 52 53 61Z') +
         path('ffadce f15cc6 aa4fdc','M53 70Q25 62 24 83C24 111 51 90 53 70Z') +
         path('ffe264 ffa64e','M47 77Q28 74 32 87Q42 92 47 77Z') +
         path('fff681 ffac36','M42 49Q16 24 19 37Q20 50 42 49Z') +
         oval(33,57,6,3.2,'ffbdcf',23) + oval(19,54,2.2,2.2,white) +
         oval(28,60,1.9,1.9,white) + oval(34,64,1.5,1.5,white) +
         sparkle(25,29,5.8) + sparkle(35,74,4.4) +
         draw('562e7f',3.2,'M57 45Q55 28 46 23') + oval(45,21,4.7,4.7,'c297fa 7d47c2 502889')) +
    oval(60,80,8.8,18.5,'b07cd5 7738b1 3c206d') +
    draw('c98cf4',2.4,'M55 79Q60 81 65 79M56 87Q60 89 64 87') +
    oval(60,59,15.6,16.1,'fff393 ffd355 f49131') +
    eyes(54,57,3.1) + pink(49,63,3.1) + grin('M56 64Q60 69 64 64',1.9,'7e3c40') +
    shine('M51 51Q55 47 60 47',2.4)
  );
  Object.assign(ART, result);
})();
