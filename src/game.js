;(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const storageKey='momo.wordgarden.v2',legacy='momo.wordgarden.v1';
const E=Engine, topics=E.topics, lessons=E.lessons;
const spot=[0,23,43,64,83,108,120,140,160,183,201,224,240,261,280];
const captions={pair:'图文配对',ear:'听音找图',zh:'中英配对',spell:'单词拼写',phrase:'短语搭配',sentence:'句子拼接'};
const rankText=['未学习','再练练','初识','听懂','会拼','已巩固'];
const stage=()=>lessons[run.level],theme=()=>run?.practice?run.topic:stage().t;
const label=n=>({core:'第 ',extra:'拓展 ',phrase:'短语 ',sentence:'句子 '})[lessons[n].kind]+(lessons[n].index+1)+(lessons[n].kind==='core'?' 关':'');
const modeName=(m,n=run.level)=>m==='ear'&&lessons[n].kind==='extra'?'听音选义':captions[m];
const modesFor=n=>lessons[n].modes;
let bookFilter=0,bookTopic=0,bookPage=0,backup=null;
const play=$('#play'), dialog=$('#modal'), pane=$('.modal-body'), speech=$('#speech');
let p=Engine.initial(),canSave=true;
try{p=Engine.restore(JSON.parse(localStorage.getItem(storageKey)||localStorage.getItem(legacy)))}catch{canSave=false}
let run,chosen=null,busy=false,round=0,actionTimer,sayTimer,hintTimer,noticeTimer,petTimer;
const later=(fn,t)=>{const r=round;clearTimeout(actionTimer);actionTimer=setTimeout(()=>{if(r===round)fn()},t)};
const doneCount=()=>p.medals.filter(Boolean).length,stars=()=>p.medals.reduce((a,b)=>a+E.stars(b),0);
const countDue=()=>Engine.reviews(p).length;
const msg=words=>{speech.innerHTML=words};
function tell(t){$('#notice').textContent=t;$('#notice').classList.add('visible');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').classList.remove('visible'),2100)}
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(p));canSave=true}
  catch{if(canSave)tell('浏览器未允许保存，本次仍可继续玩');canSave=false}
}
function talk(t,delay=2500){
  clearTimeout(sayTimer);msg(t);
  sayTimer=setTimeout(intro,delay);
}
function intro(){
  clearTimeout(sayTimer);
  msg(({ear:earPictures()?'听一听，选出<br>对应的图片吧！':'听一听，选出<br>对应的中文吧！',pair:'找出单词和<br>对应的图片吧！',zh:'配对英文<br>和中文意思吧！',spell:'点字母，<br>拼出单词吧！',phrase:'找一找，哪个<br>搭配最合适？',sentence:'按顺序点击<br>英语单词吧！'})[run.mode]);
}
let audio,ctx,clip=0;
function sfx(name){
  if(!p.prefs.sound || !p.prefs.effects)return;
  try{
    ctx ||= new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    const melody={win:[523,659,784,1047],ok:[660,880],no:[349,294],tap:[576],pet:[659,988,880]}[name];
    melody.forEach((f,i)=>{
      const o=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*(name==='win'?.135:.095);
      o.frequency.value=f;o.type='sine';o.connect(gain);gain.connect(ctx.destination);
      gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.050,t+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,t+.24);o.start(t);o.stop(t+.26);
    })
  }catch{}
}
const voiceNames={pip:'Pip',sunny:'Sunny'};
function voiceChoices(){
  try{
    return window.speechSynthesis.getVoices()
      .filter(v=>v.localService&&/^en([-_]|$)/i.test(v.lang))
      .sort((a,b)=>Number(/^en[-_]US/i.test(b.lang))-Number(/^en[-_]US/i.test(a.lang))||a.name.localeCompare(b.name));
  }catch{return []}
}
const deviceKey=v=>'local:'+v.lang+'|'+(v.voiceURI||v.name);
function displayVoice(message){
  const banner=$('#voiceInfo');
  if(dialog.open&&dialog.dataset.screen==='settings'&&banner)banner.textContent=message;
  else tell(message);
}
function refreshVoices(){
  if(!dialog.open||dialog.dataset.screen!=='settings')return;
  const id=p.prefs.speaker;
  $$('.voicePick').forEach(b=>b.setAttribute('aria-pressed',String(id===b.dataset.speaker)));
  const select=$('#deviceVoice'),voices=voiceChoices();
  select.parentNode.hidden=voices.length===0;
  select.replaceChildren(new Option('选一个设备声音',''));
  select.firstChild.disabled=true;
  for(const v of voices)select.add(new Option(v.name+' · '+v.lang,deviceKey(v)));
  const match=voices.find(v=>deviceKey(v)===id);
  select.value=match?id:'';
  $('#voiceInfo').textContent=match?'已选 '+match.name:voiceNames[id]?'已选 '+voiceNames[id]+' · 点头像换声音':'未找到已选声音，先用 Pip 朗读';
}
function sampleVoice(i,node){
  if(!p.prefs.sound){
    toggle('sound');
    $('[data-key="sound"]')?.setAttribute('aria-checked','true');
  }
  voice(i,node);
}
function setSpeaker(id,el){
  if(!voiceNames[id]&&!voiceChoices().some(v=>deviceKey(v)===id))return;
  p.prefs.speaker=id;save();refreshVoices();
  sampleVoice(6,el);
}
function speakerPanel(){
  return '<section class="voicePanel" aria-label="英语发音人"><div class="voiceHeading"><strong>英语发音人</strong><small id="voiceInfo" role="status"></small></div>'+
    '<div class="speakerRow">'+[['pip','Pip','活力童声',2],['sunny','Sunny','清亮少年',0]].map(([id,name,t,k])=>
      action('speaker','<img src="'+PETS[k]+'" alt=""><span><b>'+name+'</b><small>'+t+'</small></span><i>'+ic('check')+'</i>','voicePick','data-speaker="'+id+'" aria-pressed="'+(p.prefs.speaker===id)+'"')).join('')+
    '</div><label class="deviceList" hidden>设备语音<select id="deviceVoice" aria-label="选择本机英语发音人"></select></label>'+
    '<div class="speakerSamples">'+action('sample',ic('sound')+'试听单词','secondary','data-id="6"')+action('sample',ic('sound')+'试听句子','secondary','data-id="1803"')+'</div></section>';
}
try{window.speechSynthesis?.addEventListener('voiceschanged',refreshVoices)}catch{}
let deviceStart=0,utterance=null;
function clearSound(){
  clip++;clearTimeout(deviceStart);
  if(audio){audio.onended=audio.onerror=null;audio.pause()}
  if(utterance){
    utterance.onstart=utterance.onend=utterance.onerror=null;
    utterance=null;
    try{window.speechSynthesis.cancel()}catch{}
  }
  $$('.playing,.speaking').forEach(el=>el.classList.remove('playing','speaking'));
}
function voice(i,node){
  clearSound();if(!p.prefs.sound)return;
  const c=clip, id=p.prefs.speaker;
  node?.classList.add(node.classList.contains('tile')?'speaking':'playing');
  const end=()=>{
    if(c!==clip)return;
    clearTimeout(deviceStart);utterance=null;
    node?.classList.remove('playing','speaking');
  };
  function playPack(pack,retry=true){
    if(c!==clip)return;
    audio ||= new Audio();
    let failed=false;
    const fallback=()=>{
      if(c!==clip||failed)return;
      failed=true;
      if(retry){
        const other=pack==='pip'?'sunny':'pip';
        displayVoice('本条改用 '+voiceNames[other]+' 朗读');playPack(other,false);
      }else{end();displayVoice('发音加载失败，请重试或检查网络')}
    };
    audio.onended=end;
    audio.onerror=fallback;
    audio.src=AUDIO[pack][i];
    audio.preservesPitch=true;
    audio.playbackRate=p.prefs.slow?.8:1;
    audio.play().catch(e=>{
      if(c!==clip||failed)return;
      if(e.name==='NotAllowedError'){end();displayVoice('请点一下喇叭播放')}
      else if(e.name!=='AbortError')fallback();
    });
  }
  if(id==='pip'||id==='sunny'){playPack(id);return}
  const v=voiceChoices().find(v=>deviceKey(v)===id);
  if(!v){displayVoice('设备声音暂不可用，先用 Pip 朗读');playPack('pip');return}
  let backedUp=false;
  function backupVoice(){
    if(c!==clip||backedUp)return;
    backedUp=true;clearTimeout(deviceStart);
    if(utterance){
      utterance.onstart=utterance.onend=utterance.onerror=null;
      utterance=null;try{window.speechSynthesis.cancel()}catch{}
    }
    displayVoice('设备声音暂不可用，先用 Pip 朗读');playPack('pip');
  }
  try{
    const item=utterance=new SpeechSynthesisUtterance(i>=1800?PETLINES[i-1800]:WORDS[i][0]);
    item.lang=v.lang;item.voice=v;item.pitch=1.07;item.rate=p.prefs.slow?.73:.93;
    item.onstart=()=>{if(clip===c)clearTimeout(deviceStart)};
    item.onend=end;item.onerror=backupVoice;
    deviceStart=setTimeout(backupVoice,2000);window.speechSynthesis.speak(item);
  }catch{backupVoice()}
}
function cheer(){
  const m=$('#momo');m.classList.remove('jump');void m.offsetWidth;m.classList.add('jump');
  clearTimeout(petTimer);petTimer=setTimeout(()=>m.classList.remove('jump'),600)
}
function burst(el,many=false){
  if(!p.prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches||!el)return;
  const rect=el.getBoundingClientRect(),n=many?48:10;
  for(let j=0;j<n;j++){
    const pt=document.createElement('i'),angle=2*Math.PI*j/n,L=(many?120:48)+Math.random()*(many?270:72);
    pt.className='spark';pt.style.left=rect.left+rect.width/2+'px';pt.style.top=rect.top+rect.height/2+'px';
    pt.style.background=['#fff67a','#ffbf13','#fff','#58eca4','#fe8272','#68daff'][j%6];
    pt.style.setProperty('--dx',Math.sin(angle)*L+'px');pt.style.setProperty('--dy',Math.cos(angle)*L+'px');
    if(many){pt.style.animationDuration='1s';pt.style.animationDelay=Math.random()*.26+'s'}
    (many&&dialog.open?pane:$('#effects')).append(pt);setTimeout(()=>pt.remove(),1500);
  }
}
function logo(){
  const rotations=[-8,3,-5,5,-6],ys=[60,61,58,62,56];
  const copy=(fill,width,y)=>[...'单词消消乐'].map((s,i)=>{
    const x=4+i*52;
    return '<text x="'+x+'" y="'+(ys[i]+y)+'" transform="rotate('+rotations[i]+' '+(x+26)+' 32)" stroke="'+(fill||(i<2?'#fff':'#ffc81d'))+'" fill="'+(fill||(i<2?'#fff':'url(#sun)'))+'" stroke-width="'+width+'" stroke-linejoin="round">'+s+'</text>'
  }).join('');
  $('#letters').innerHTML=copy('#123f63',10,5)+copy('#185582',9,0)+copy(null,1,0);
  $('#coinlogo').innerHTML=emblem('coin');$('#starlogo').innerHTML=emblem('star');$('#prefs').innerHTML=ic('gear');
  $('#side').innerHTML=[['map','换主题','map'],['book','单词本','book'],['home','小屋','house']].map(([name,t,a])=>
    '<button class="sidebtn" data-do="'+a+'"><span>'+emblem(name)+'</span><strong>'+t+'</strong>'+(a==='book'?'<i id="badge" hidden></i>':'')+'</button>').join('')
}
function action(key,label,cl='',extra=''){
  return '<button class="'+cl+'" data-do="'+key+'" '+extra+'>'+label+'</button>'
}
function empty(){return '<div class="empty" aria-hidden="true">'+ic('paw')+'</div>'}
function leave(){
  clearSound();clearTimeout(sayTimer);clearTimeout(actionTimer);clearTimeout(hintTimer);
  if(dialog.open)dialog.close();
  round++;chosen=null;busy=false;
}
function modal(type,title,html,showClose=true){
  if(type!=='result')clearSound();
  dialog.dataset.screen=type;
  pane.innerHTML='<div class="modHead"><h2 id="modalTitle">'+title+'</h2>'+(showClose?action('close',ic('close'),'mini','aria-label="关闭"'):'')+'</div><div class="scroll">'+html+'</div>';
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
function hide(){
  if(run.result){results(false);return}
  clearSound();dialog.close();
}
function starRow(n){
  return '<span class="stars">'+[1,2,3].map(j=>'<span class="'+(n<j?'dim':'')+'">'+emblem('star')+'</span>').join('')+'</span>'
}
const button=(a,txt,i,cls='')=>action(a,txt,cls,'data-id="'+i+'"');
const pairMode=()=>run.mode==='pair'||run.mode==='zh';
const earPictures=()=>run.mode==='ear'&&run.options.every(i=>i<300);
const rng=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
const splitWord=w=>w==='hot air balloon'?'hot air<br>balloon':w.length>8?w.replaceAll(' ','<br>'):w;
const wordWidth=w=>w==='hot air balloon'?19:Math.min(20,151/Math.max(...(w.length>8?w.split(' '):[w]).map(t=>t.length)));
const picture=(i,slot)=>'<button class="tile pic" data-i="'+i+'" data-kind="pic" aria-label="'+WORDS[i][1]+'，图片" style="animation-delay:'+slot*16+'ms">'+art(i)+'</button>';
const cnCard=(i,slot)=>'<button class="tile pic meaning" data-i="'+i+'" data-kind="pic" style="animation-delay:'+slot*16+'ms"><span>'+WORDS[i][1]+'</span></button>';
const fullName=i=>WORDS[i][0]+' · '+WORDS[i][1];
const trimLine=i=>WORDS[i][0].length>16?'太棒了！':'<b>'+WORDS[i][0]+'</b>'+WORDS[i][1];
const pickTopic=t=>topics[t].core.find(n=>!p.medals[n])??topics[t].core[0];
const makeStar=t=>topics[t].core.reduce((a,n)=>a+E.stars(p.medals[n]),0);
const nextFor=n=>{const l=lessons[n],group=topics[l.t][l.kind];return group[l.index+1]??group.find(x=>!p.medals[x]&&x!==n)};
function hud(){
  $('#balance').textContent=p.coins;
  if($('#scene').dataset.area!==String(theme())){
    $('#scene').dataset.area=theme();$('#scene').style.backgroundImage='url('+SCENES[BACKS[theme()]]+')'
  }
  $('#sound').innerHTML=ic(p.prefs.sound?'sound':'mute');
  $('#sound').setAttribute('aria-label',p.prefs.sound?'关闭声音':'打开声音');
  document.body.classList.toggle('still',!p.prefs.motion);
  $('#badge').hidden=!countDue();$('#badge').textContent=countDue()>99?'99+':countDue();
  $('#level').textContent=run.practice?(run.daily?'混合':'复习'):label(run.level);
  $('#place').textContent=run.practice?(run.mode==='spell'?'拼写练习':earPictures()?'听音找图':'听音选义'):E.themes[theme()];
  const n=run.done.length,max=run.words.length;
  $('#score').textContent=n+' / '+max;$('#fill').style.width=n/max*100+'%';
  $('.track').setAttribute('aria-valuenow',n);$('.track').setAttribute('aria-valuemax',max);
  const dog=$('#momo img');
  if(dog.dataset.outfit!==String(p.pet.outfit)){dog.src=PETS[p.pet.outfit];dog.dataset.outfit=String(p.pet.outfit)}
}
function feet(){
  if(run.practice)return action('back','返回关卡','practiceExit primary');
  const kind=stage().kind;
  const other=kind==='core'?'pair':kind==='extra'?'zh':run.mode;
  const labels=[other,...(['core','extra'].includes(kind)?['ear']:[])];
  if(!labels.includes(run.mode))labels[0]=run.mode;
  const controls=labels.map(k=>action(k,ic(k==='ear'?'ears':'cards')+modeName(k),k===run.mode?'on':'','aria-pressed="'+(k===run.mode)+'"')).join('');
  return '<div class="switcher">'+controls+action('more','更多','more')+'</div>';
}
let input=[],tokens=[],tiles=[];
function draw(){
  hud();chosen=null;
  const m=run.mode;
  play.className='';play.dataset.mode=m;
  if(pairMode()){
    play.innerHTML=run.layout.map((code,slot)=>{
      const i=run.words[code%6];if(run.done.includes(i))return empty();
      if(code<6)return m==='pair'?picture(i,slot):cnCard(i,slot);
      const w=WORDS[i][0];
      return '<button class="tile text" data-i="'+i+'" data-kind="text" style="animation-delay:'+slot*16+'ms" aria-label="'+w+'，单词"><span class="word" lang="en" style="--size:'+wordWidth(w)+'cqw">'+splitWord(w)+'</span>'+ic('sound')+'</button>';
    }).join('');
  }else if(m==='ear'){
    play.className='listening';
    play.innerHTML='<div class="soundbar">'+action('listen',ic('sound')+'点我听单词','call')+'</div>'+run.options.map(earPictures()?picture:cnCard).join('');
  }else if(!run.result)drawBuild();
  else play.innerHTML='';
  $('#foot').innerHTML=feet()+action('hint',emblem('bulb')+'提示','hint');
  intro()
}
function openLevel(n,m,replay=false,auto=true){
  if(!E.unlocked(p,n))return;
  if(!modesFor(n).includes(m))m=modesFor(n)[0];
  leave();p.level=n;p.mode=m;
  const k=n+m;
  if(replay||!p.runs[k]||(auto&&p.runs[k].result)){
    p.runs[k]=E.makeRun(p,n,m);
    if(replay&&n===0)p.runs[k].layout=E.shuffle(p.runs[k].layout);
  }
  run=p.runs[k];save();draw();
  if(run.result)results(false);else if(auto&&['ear','spell'].includes(m))question();
}
function dailyWords(t){
  const pool=topics[t].ids;
  const due=E.reviews(p),weak=due.filter(i=>p.memory[i].weak&&p.memory[i].need!=='spell');
  const unseen=pool.filter(i=>!p.memory[i]);
  const fresh=stage().kind==='extra'?E.shuffle(unseen):[...E.shuffle(unseen.filter(i=>i<300)),...E.shuffle(unseen.filter(i=>i>=300))];
  const familiar=E.shuffle(E.ids(p).filter(i=>!E.ready(p.memory[i]))).sort((a,b)=>E.rank(p.memory[b])-E.rank(p.memory[a]));
  const dueOnly=due.filter(i=>!p.memory[i].weak);
  return [...new Set([...fresh.slice(0,4),...weak.slice(0,3),...dueOnly.slice(0,2),...familiar.slice(0,1),...dueOnly,...weak,...fresh,...familiar,...pool.filter(i=>p.memory[i]?.need!=='spell'),...E.shuffle(rng(1560).filter(i=>p.memory[i]?.need!=='spell'))])].slice(0,10);
}
function setOptions(){
  if(!run.practice||run.mode!=='ear'||!run.queue.length)return;
  const i=run.queue[0],allPics=run.words.every(x=>x<300);
  const pool=E.shuffle(topics[E.area[i]].ids.filter(x=>!allPics||x<300));
  run.options=E.shuffle([i,...pool.filter(x=>x!==i).slice(0,5)]);
}
function startReview(daily=false){
  const fromBook=dialog.open&&['book','plan'].includes(dialog.dataset.screen);
  const targetTopic=fromBook&&bookTopic!==15?bookTopic:theme();
  const due=E.reviews(p);
  if(!due.length&&!daily){tell('暂时没有待复习的单词');return}
  const spell=!daily&&due.length&&E.nextSkill(p.memory[due[0]])==='spell';
  const target=daily?dailyWords(targetTopic):due.filter(i=>(E.nextSkill(p.memory[i])==='spell')===!!spell).slice(0,6);
  if(!target.length){if(countDue())startReview();return}
  beginPractice(target,spell?'spell':'ear',daily,targetTopic);
}
function beginPractice(target,m,daily,t){
  leave();run=E.makeRun(p,p.level,m,true,target);
  run.topic=t;
  run.daily=daily;run.words=target;run.queue=E.shuffle(target);
  setOptions();draw();question();
}
function question(){
  if(run.queue.length){
    if(!p.prefs.sound&&run.mode==='ear'){p.prefs.sound=true;hud();save();tell('听力练习已打开声音')}
    voice(run.queue[0],$('.call'));
  }
}
function highlight(i){
  clearTimeout(hintTimer);
  $$('.hinted').forEach(n=>n.classList.remove('hinted'));
  const a=$$('.tile').filter(n=>+n.dataset.i===i);
  a.forEach(n=>{n.style.animationDelay='0s';n.classList.add('hinted')});
  hintTimer=setTimeout(()=>a.forEach(n=>n.classList.remove('hinted')),1850);
}
function hint(){
  const i=chosen?+chosen.dataset.i:run.queue[0];
  if(i===undefined)return;
  E.help(p,run,i);save();hud();
  if(!pairMode()&&run.mode!=='ear'){
    if(run.mode==='phrase')$('.chunk.right')?.classList.add('glow');
    else{
      const k=tiles.findIndex((v,n)=>v===tokens[input.length]&&!input.includes(n));
      if(k>=0)$('#piece-'+k)?.classList.add('glow');
    }
    voice(i);talk('试试高亮的<br>这一块！');return;
  }
  talk(trimLine(i));voice(i);highlight(i)
}
function choose(tile){
  if(busy||dialog.open||run.result)return;
  const id=+tile.dataset.i,kind=tile.dataset.kind;
  $$('.hinted').forEach(n=>n.classList.remove('hinted'));
  if(run.mode==='ear'){
    const target=run.queue[0];
    if(id===target)correct(target,[tile]);else incorrect(target,id,[tile]);
    return;
  }
  if(chosen===tile){chosen=null;tile.classList.remove('chosen');if(run.mode!=='zh'||kind==='text')voice(id,tile);return}
  if(!chosen||chosen.dataset.kind===kind){
    chosen?.classList.remove('chosen');chosen=tile;tile.classList.add('chosen');
    if(kind==='text'||run.mode==='pair')voice(id,tile);
    talk(kind==='pic'?'选对应的<br>英文单词吧！':run.mode==='zh'?'选出对应的<br>中文意思吧！':'找到对应的<br>图片吧！',4600);return;
  }
  const a=+chosen.dataset.i,prev=chosen;chosen=null;
  prev.classList.remove('chosen');
  if(a===id){voice(id,tile);correct(id,[prev,tile])}
  else{if(kind==='text')voice(id,tile);incorrect(a,id,[prev,tile])}
}
function incorrect(i,j,nodes){
  busy=true;nodes.forEach(n=>{n.style.animationDelay='0s';n.classList.add('wrong')});
  E.miss(p,run,i,j);save();hud();sfx('no');
  talk(run.mode==='ear'?'再听一遍吧！':'再试一次吧！<br>点灯泡看提示');
  later(()=>{nodes.forEach(n=>n.classList.remove('wrong'));busy=false;
    if(run.mode==='ear'&&p.prefs.sound)question();
    if(run.mistakes%3===0&&i<1560&&(run.mode==='ear'||pairMode())){highlight(i);talk(trimLine(i))}
  },470)
}
function correct(id,nodes){
  const pair=pairMode();if(!E.hit(p,run,id))return;
  busy=true;sfx('ok');cheer();nodes.forEach(n=>{
    n.style.animationDelay='0s';n.classList.add('yes');burst(n);
    if(run.mode==='ear')n.insertAdjacentHTML('beforeend','<span class="answer">'+(id<300?fullName(id):WORDS[id][0])+'</span>');
  });
  if(!pair&&run.mode!=='ear')voice(id);
  const complete=run.done.length===run.words.length;
  if(complete){E.finish(p,run);if(!run.practice&&!p.pet.visits.includes(theme())){p.pet.visits.push(theme());p.pet.photos[theme()]=p.pet.outfit}}
  save();hud();talk(trimLine(id),2100);
  later(()=>{
    if(pair)nodes.forEach(n=>n.outerHTML=empty());
    else if(!complete){setOptions();draw();if(p.prefs.sound&&['ear','spell'].includes(run.mode))question()}
    busy=false;if(complete)results();
  },pair?590:run.mode==='ear'?960:run.mode==='spell'?(p.prefs.slow?1840:1490):1550)
}
function drawBuild(){
  const i=run.queue[0],w=WORDS[i][0],cn=WORDS[i][1],m=run.mode;
  play.className='builder '+m;input=[];
  const listen=action('listen',ic('sound'),'call','aria-label="听发音"');
  let prompt='',body='';
  if(m==='phrase'){
    const part=PARTS[i-1560];
    prompt='<b>'+cn+'</b>'+listen;
    const choices=run.options.map(j=>button('chunk',PARTS[j-1560][1],j,'chunk'+(i===j?' right':''))).join('');
    body='<div class="phraseText">'+part[0]+' <span>?</span></div><div class="chunks">'+choices+'</div>';
  }else{
    const spell=m==='spell';
    tokens=spell?[...w.toLowerCase().replace(/ /g,'')]:w.split(' ');
    tiles=E.shuffle(tokens);
    if(tiles.join('')===tokens.join(''))tiles.push(tiles.shift());
    prompt=(spell&&i<300?art(i):'')+'<b>'+cn+'</b>'+listen;
    body='<div id="slots"></div><div id="pieces">'+tiles.map((s,k)=>action('piece',s,'piece','data-id="'+k+'" id="piece-'+k+'"')).join('')+'</div>';
  }
  play.innerHTML='<section class="pad"><h3>'+({phrase:'选出合适的搭配',spell:'按顺序拼出英文',sentence:'把单词排成一句话'})[m]+'</h3><div class="prompt">'+prompt+'</div>'+body+'</section>';
  if(m!=='phrase')renderInput();
}
function renderInput(){
  const i=run.queue[0],w=WORDS[i][0],spell=run.mode==='spell';
  $$('.piece').forEach((b,k)=>{b.disabled=input.includes(k);b.classList.remove('glow')});
  let html='';
  if(spell){
    let n=0;html=w.split(' ').map(s=>'<span class="letters">'+[...s].map(c=>{const k=n++;return '<i class="'+(k===input.length?'cursor':'')+'">'+(k<input.length?c:'')+'</i>'}).join('')+'</span>').join('');
  }else html=input.length?input.map(k=>tiles[k]).join(' '):'先选第一个单词';
  $('#slots').innerHTML=html;
  if(input.length===tiles.length)$('#slots').classList.add('solved');
}
function piece(k,el){
  const i=run.queue[0];
  if(!Number.isInteger(k)||!tiles[k]||input.includes(k))return;
  if(tiles[k]!==tokens[input.length]){incorrect(i,-1,[el]);return}
  input.push(k);renderInput();
  if(input.length===tiles.length)correct(i,[$('#slots')]);else sfx('tap')
}
function chunk(j,el){
  const i=run.queue[0];if(i!==j){incorrect(i,j,[el]);return}
  $('.phraseText').textContent=WORDS[i][0];correct(i,[el])
}
function vocab(i,flags=false){
  const [name,cn]=WORDS[i],w=p.memory[i];
  let state=rankText[E.rank(w)];
  if(flags&&w?.due)state+=' · '+(w.weak?(w.both?'再拼、再听':w.need==='spell'?'再拼一次':'再听一次'):E.ready(w)?(E.nextSkill(w)==='spell'?'今天拼写':'今天听辨'):Math.ceil((w.due-Date.now())/86400000)+' 天后复习');
  return button('voice',(i<300?art(i):'')+'<span><b lang="en">'+name+'</b><small>'+cn+'</small>'+(flags?'<em>'+state+'</em>':'')+'</span>'+ic('sound'),i,'vocab'+(flags&&w?.weak?' weak':''));
}
function results(celebrate=true){
  const r=run.result,n=run.level,practice=run.practice,m=run.mode,next=nextFor(n);
  const title=practice?(run.daily?'混合练习完成！':'复习完成！'):label(n)+' 完成！';
  const passed=run.words.length-new Set(run.errors.concat(run.help)).size;
  const rewards=practice?'':'<div class="rewards">'+starRow(r.stars)+'<span>'+emblem('coin')+' +'+r.earned+'</span></div>';
  const alt=stage().modes.find(k=>!(p.medals[n]&E.flags[k]));
  const offers=practice?action('back','返回关卡','primary')+(countDue()?action('review','继续复习','secondary'):''):
    action('replay','再玩一次','secondary')+(alt?action(alt,modeName(alt),'secondary'):'')+(next==null?action('map','选主题','primary'):action('next','下一关','primary'));
  const done=stage().kind==='core'&&topics[theme()].core.every(k=>p.medals[k]);
  const message=practice?'已更新单词本':done?'本主题看图学词已通关！':run.words.some(i=>i>=1560)?'点击句子听发音':'点词卡再听一遍';
  modal('result',title,rewards+'<p class="summary">独立答对 '+passed+' / '+run.words.length+'　·　'+message+'</p><div class="vlist'+(n>=60&&stage().words[0]>=1560?' lines':'')+'">'+run.words.map(i=>vocab(i)).join('')+'</div><div class="buttons">'+offers+'</div>'+
    (!practice&&countDue()?action('review','待复习 '+countDue()+' 个词 · 去练习','link'):'')+
    (!practice&&done?button('catalog','本主题更多词汇和玩法',theme(),'link'):'')
    ,false);
  if(!practice)$('.modHead').insertAdjacentHTML('afterbegin',action('map',emblem('map'),'tomap','aria-label="打开地图"'));
  if(celebrate){
    const seq=round,soundId=clip;
    const win=()=>{if(seq===round&&clip===soundId&&dialog.open&&dialog.dataset.screen==='result')sfx('win')};
    if(audio&&!audio.paused){audio.addEventListener('ended',win,{once:true});setTimeout(()=>audio?.removeEventListener('ended',win),4000)}else win();
    burst($('.rewards')||$('#modalTitle'),true);
  }
}
function world(){
  const places=topics.map(({name,ids,core},t)=>{
    const hits=ids.filter(i=>p.memory[i]?.hits).length;
    return '<section class="place tone'+(t%5)+(t===theme()?' current':'')+'">'+button('enter',art(spot[t])+'<span>'+name+'<small>学过 '+hits+' / '+ids.length+' 词</small></span>',t,'jumpTopic')+
      '<div class="coreline">'+core.map((n,j)=>button('stage',(j+1)+(p.medals[n]?ic('check'):''),n,'dot'+(n===run.level?' selected':'')+(p.medals[n]?' done':''))).join('')+button('catalog','全部',t,'all')+'</div></section>';
  }).join('');
  modal('map','选个主题出发','<p class="summary">点主题直接玩，也可以任选关卡</p><div class="islands">'+places+'</div><p class="small">每个主题都有 4 关图文练习。点「全部」可选拓展词、短语和句子。</p>')
}
function catalog(t){
  const topic=topics[t];
  let rows='';
  for(const [kind,title,desc] of [['core','看图学词','图文、听音、中英、拼写'],['extra','拓展词汇','中英、听音、拼写'],['phrase','短语搭配','选出正确的后半句'],['sentence','句子拼接','给单词排好顺序']]){
    rows+='<section class="sect"><h3>'+title+'<small>'+desc+'</small></h3><div class="levels">'+topic[kind].map((n,j)=>button('stage','<b>'+(j+1)+'</b>'+starRow(E.stars(p.medals[n])),n,'node'+(n===run.level?' here':''))).join('')+'</div></section>';
  }
  modal('catalog',topic.name,'<div class="tripstats">'+action('map','换主题','secondary')+button('bookTopic',topic.ids.length+' 个单词',t,'secondary')+'</div>'+rows);
}
function more(){
  const t=theme(),topic=topics[t],pick=(kind,check)=>stage().kind===kind?p.level:topic[kind].find(n=>!(p.medals[n]&E.flags[check]))??topic[kind][0];
  const std=stage().kind==='extra'?'extra':'core';
  const entries=[['pair',pick('core','pair'),'图片和英文配对',0],['ear',pick(std,'ear'),std==='core'?'听声音，选图片':'听声音，选中文',1],['zh',pick(std,'zh'),'中文和英文配对',2],['spell',pick(std,'spell'),'拼出完整的单词',3],['phrase',pick('phrase','phrase'),'找出恰当的搭配',4],['sentence',pick('sentence','sentence'),'给句子里的单词排序',5]];
  const icons=[60,236,65,61,63,79];
  const cards=entries.map(([m,n,d,j])=>action('mode',art(icons[j])+'<span>'+modeName(m,n)+'<small>'+d+'</small></span>','jumpTopic tone'+j%5,'data-mode="'+m+'" data-id="'+n+'"')).join('');
  modal('more','选择玩法','<div class="tripstats"><span>'+topic.name+' · '+topic.ids.length+' 词</span>'+button('catalog','挑选关卡',t,'secondary')+'</div><div class="modes">'+cards+'</div>'+
    '<div class="buttons">'+button('extras','拓展词汇 · '+(topic.ids.length-20)+' 词',t,'primary')+action('daily','混合练习','secondary')+'</div>');
}
const familiarCount=()=>Object.values(p.memory).filter(w=>w.hits>0).length;
function book(t=bookTopic,f=0,page=0,search=''){
  bookTopic=t;bookFilter=f;bookPage=page;
  const tally=r=>Object.values(p.memory).filter(w=>E.rank(w)===r).length;
  const radar=[1,2,3,4,5].map((r)=>button('rank','<b>'+tally(r)+'</b>'+rankText[r],r,bookFilter===r?'active':'')).join('');
  const selector='<select aria-label="单词主题" id="bookTopic">'+topics.concat([{name:'所有主题'}]).map((topic,i)=>'<option value="'+i+'" '+(t===i?'selected':'')+'>'+topic.name+'</option>').join('')+'</select>';
  modal('book','我的单词本','<div class="tripstats"><span>答对过 '+familiarCount()+' / 1560 个</span>'+action('plan','复习计划','secondary')+'</div><div class="radar">'+radar+'</div><div class="buttons tiny">'+action('review','复习 '+countDue()+' 词','primary',countDue()?'':'disabled')+action('daily','混合练习','secondary')+action('due','查看待复习','secondary')+'</div>'+
    '<div class="browse">'+selector+'<input type="search" id="lookup" placeholder="查英文或中文" aria-label="查英文或中文"></div><div id="listing"></div>');
  $('#lookup').value=search;
  showWords();
  $('#lookup').oninput=()=>{bookPage=0;showWords()};
  $('#bookTopic').onchange=e=>book(+e.target.value,0);
}
function showWords(){
  const q=$('#lookup').value.trim().toLowerCase(),all=bookFilter===6?E.reviews(p):bookTopic===15?rng(1560):topics[bookTopic].ids;
  const ids=all.filter(i=>(bookFilter===6||!bookFilter||E.rank(p.memory[i])===bookFilter)&&(!q||fullName(i).toLowerCase().includes(q)));
  const pageCount=Math.max(1,Math.ceil(ids.length/12));bookPage=Math.min(pageCount-1,Math.max(0,bookPage));
  const items=ids.slice(bookPage*12,bookPage*12+12);
  $('#listing').innerHTML='<div class="pager">'+(bookFilter?action('unfilter',(bookFilter===6?'待复习':rankText[bookFilter])+' ×','tag'):'<span>'+ids.length+' 词</span>')+action('prevpage','上页','tag',bookPage?'':'disabled')+'<span>'+(bookPage+1)+' / '+pageCount+'</span>'+action('nextpage','下页','tag',bookPage+1<pageCount?'':'disabled')+'</div>'+
    (items.length?'<div class="vlist">'+items.map(i=>vocab(i,true)).join('')+'</div>':'<p class="summary">没有符合条件的单词</p>');
}
function plan(){
  const now=Date.now(),m=Object.values(p.memory);
  const upcoming=[1,2,3,4,5,6,7].map(d=>m.filter(w=>!w.weak&&w.due>now+(d-1)*86400000&&w.due<=now+d*86400000).length);
  const bars=upcoming.map((a,j)=>'<div><b>'+a+'</b><span style="height:'+Math.max(4,a*70/Math.max(1,...upcoming))+'px"></span><small>'+(j+1)+'天后</small></div>').join('');
  modal('plan','记忆与复习','<div class="buttons tiny">'+action('review','现在复习 · '+countDue()+' 词','primary',countDue()?'':'disabled')+action('daily','混合练习','secondary')+'</div><h3>未来 7 天 · 预计到期词数</h3><div class="bars">'+bars+'</div><div class="guide"><h3>答错和用过提示的词先练</h3>配对和听力里的错词会再考听辨，拼写错词要独立拼对。每次复习最多 6 个词。到期的词会先考听辨，熟悉后穿插拼写。<h3>记住了，就隔久一点再见</h3>独立答对后依次安排 1、2、4、7、14、30 天的复习。到期前重复答对不会跳级。<h3>看懂、听懂、会拼</h3>初识代表配对成功。听懂和会拼分别记录独立答对的能力。听辨和拼写都达成，并跨过两次间隔复习，才标为已巩固。<h3>混合练习</h3>优先选本主题 4 个新词，再搭配 3 个错词、2 个到期词和 1 个熟词。某类词不足时自动补齐，拼写错词单独复习。</div>'+action('book','回单词本','secondary'))
}
function petLine(n){voice(1800+n)}
const food=[0,41,1,40];
const suits=['小小探险家','小厨师','青蛙雨衣','小魔法师','宇航员'];
const homes=['阳光小屋','树屋营地','花园甜点店','海底城堡','星际小屋'];
let houseTab=0;
function roomImage(){return [SCENES.room,SCENES.forest,SCENES.cafe,SCENES.sea,SCENES.space][p.pet.room]}
function house(tab=0){
  houseTab=tab;
  const pet=p.pet,xp=doneCount()+p.meals+pet.walked.length,lv=Math.min(9,Math.floor(xp/5)+1);
  const header='<div class="petstats"><span>Lv.'+lv+' '+['新朋友','好搭档','探险家','小旅行家','冒险伙伴','环球伙伴','寻宝达人','星空旅伴','最佳拍档'][lv-1]+'</span><span>'+emblem('coin')+p.coins+'</span></div>';
  const tabs=['喂养','换装','布置','相册'].map((v,i)=>button('houseTab',v,i,i===tab?'sel':'')).join('');
  let content='';
  if(tab===0){
    content=action('request',ic('sound')+'<span id="petline">'+PETLINES[3+pet.request]+'</span>','request')+
    '<div class="food">'+food.map((x,j)=>button('feed',art(x)+'<span>'+WORDS[x][0]+'</span>',j,'snack')).join('')+'</div><p class="small">听听 Momo 想吃什么，喂对才扣 5 枚金币。已喂 '+p.meals+' 次</p>';
  }else if(tab<3){
    const room=tab===2,owned=room?pet.decor:pet.owned,which=room?pet.room:pet.outfit;
    content='<p class="small">点选喜欢的'+(room?'小屋':'服装')+'，购买后会自动使用。</p><div class="wardrobe">'+(room?homes:suits).map((name,j)=>{
      const price=(room?[0,10,15,20,25]:[0,10,20,30,40])[j];
      return button('wear',(room?art([120,180,43,200,221][j]):'<img alt="" src="'+PETS[j]+'">')+'<span>'+name+'</span><em>'+(which===j?'使用中':owned.includes(j)?'已拥有':price+' 金币')+'</em>',j,which===j?'worn':'');
    }).join('')+'</div><p id="petline" class="small">'+(room?'布置会保存在小屋里。':'换装会同步到游戏画面。')+'</p>';
  }else content='<p class="small">已收集 '+pet.visits.length+' / 15 张纪念照。每个主题过一关就能拍一张，点照片去旅行。</p><div class="album">'+topics.map((q,j)=>{
    const ok=pet.visits.includes(j);
    return button('enter','<span>'+(ok?'<img src="'+PETS[p.pet.photos?.[j]??0]+'" alt="">':art(spot[j]))+'</span>'+q.name,j,'photo'+(ok?' claimed':''));
  }).join('')+'</div>';
  modal('house','Momo 的小屋',header+'<div class="pet-scene">'+action('pet','<img alt="" src="'+PETS[pet.outfit]+'">','','aria-label="摸摸小狗"')+'</div>'+
    '<div class="growth"><span><i style="width:'+(lv===9?100:xp%5*20)+'%"></i></span>'+(lv===9?'满级伙伴':'再得 '+(5-xp%5)+' 点成长值升级')+'</div><div class="groups petTabs">'+tabs+'</div>'+content);
  $('.pet-scene').style.backgroundImage='url('+roomImage()+')';
  if(tab===3)$$('.photo.claimed span').forEach(el=>{el.style.backgroundImage='url('+SCENES[BACKS[+el.closest('button').dataset.id]]+')'});
}
function pet(){
  const n=[0,8,11,1][Math.floor(Math.random()*4)];
  if(dialog.open){
    const pic=$('.pet-scene button');burst(pic);if(p.prefs.motion)pic.animate?.([{scale:1},{scale:1.13,rotate:'-6deg'},{scale:1}],{duration:450});
    if($('#petline'))petMessage(PETLINES[n],2100)
  }else{cheer();talk(PETLINES[n],2800)}
  petLine(n)
}
function petMessage(text,duration){
  const line=$('#petline');line.textContent=text;
  if(!houseTab)setTimeout(()=>{if(line.isConnected&&line.textContent===text)line.textContent=PETLINES[3+p.pet.request]},duration)
}
function feed(j){
  if(p.coins<5){$('#petline').textContent='还差 '+(5-p.coins)+' 枚金币，一起去闯关吧！';return}
  if(!E.feed(p,j)){$('#petline').textContent='再听听看！ '+PETLINES[3+p.pet.request];petLine(3+p.pet.request);return}
  save();hud();house(0);burst($('.pet-scene button'));petLine(7);petMessage('Thank you!  +1 成长值',1550)
}
function wear(j){
  const k=houseTab===2?'room':'outfit';
  if(!E.buy(p,k,j)){$('#petline').textContent='金币还不够，去闯关赚金币吧！';return}
  hud();save();house(houseTab);burst($('.pet-scene button'));
  if(k==='outfit'&&j===1)petLine(10);else sfx('pet')
}
function preferences(){
  const pref=[['sound','游戏声音','单词、Momo 和操作音效'],['effects','操作音效','答题时的提示音和过关旋律'],['slow','慢速朗读','放慢语速，保持原来的音高'],['motion','动态效果','角色动作和消除动画']];
  const rows=pref.map(([a,t,d])=>action('toggle','<span>'+t+'<small>'+d+'</small></span><i></i>','pref','role="switch" aria-checked="'+p.prefs[a]+'" data-key="'+a+'"')).join('');
  modal('settings','游戏设置',speakerPanel()+rows+'<div class="buttons tiny">'+action('help','玩法说明','secondary')+action('replay','本关重玩','secondary')+action('download','导出进度','secondary')+action('import','导入进度','secondary')+'</div><p class="small" id="status">'+(canSave?'进度保存在当前浏览器里。换设备前请导出进度。':'浏览器不允许保存，请手动导出。')+'</p><input type="file" accept=".json,application/json" id="upload" hidden>');
  refreshVoices();
  $('#deviceVoice').onchange=e=>setSpeaker(e.target.value,e.target);
  $('#upload').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{
      if(f.size>3000000)throw Error();
      const data=JSON.parse(await f.text());
      if(!Array.isArray(data?.medals)||!((data.version===1&&data.level<20&&data.medals.length===20)||(data.version===2&&data.medals.length===E.count))||!Number.isSafeInteger(data.coins)||data.coins<0||!Number.isSafeInteger(data.meals)||data.meals<0||!E.unlocked(p,data.level)||![data.runs,data.memory].every(v=>v&&typeof v==='object'&&!Array.isArray(v)))throw Error();
      backup=E.restore(data);
      modal('load','导入学习进度','<p class="summary">这份记录已通过 '+backup.medals.filter(Boolean).length+' 关，拥有 '+backup.coins+' 枚金币。导入后将替换当前进度。</p><div class="buttons">'+action('settings','取消','secondary')+action('load','确认导入','primary')+'</div>');
    }catch{$('#status').textContent='无法读取这份记录，请选择游戏导出的 JSON 文件。'}
  }
}
function help(){
  modal('help','怎么玩？','<div class="guide"><h3>想学什么就点什么</h3>点「换主题」进入任意地区。每个主题都有四关图文练习，点「全部」还能挑选拓展词、短语和句子。<h3>两张卡配一对</h3>点图片，再点对应的英文，先点英文也可以。听音模式随时能重播，没听清可以在设置里打开慢速。<h3>再试试「更多」</h3>中英配对、单词拼写、短语搭配、句子拼接，任选一种。灯泡会提示下一步。<h3>给 Momo 买新衣服</h3>单词关完成一种玩法得两颗星，完成第二种再得一颗。短语和句子通关得三颗。每种玩法首通得 10 金币，重玩得 2 金币。复习不扣也不发金币。点小屋就可以听 Momo 点餐、换装、布置房间和看旅行相册。每通过一个新关卡或喂对一次，成长值加 1。每 5 点升一级，最高 9 级。</div>'+action('settings','返回设置','secondary'))
}
function toggle(k){p.prefs[k]=!p.prefs[k];if(!p.prefs.sound)clearSound();save();hud()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const a=b.dataset.do,id=+b.dataset.id;
  if(busy&&a!=='sound')return;
  if(b.classList.contains('tile')){choose(b);return}
  switch(a){
    case 'sound':toggle('sound');if(p.prefs.sound)sfx('tap');tell(p.prefs.sound?'声音已打开':'已静音');break;
    case 'pet':pet();break;
    case 'ear':case 'pair':case 'zh':case 'spell':case 'phrase':case 'sentence':
      if(a!==run.mode||run.result)openLevel(p.level,a);else if(a==='ear')question();break;
    case 'listen':if(!p.prefs.sound)toggle('sound');question();break;
    case 'hint':hint();break;
    case 'close':hide();break;
    case 'map':world();break;
    case 'catalog':catalog(id);break;
    case 'more':more();break;
    case 'enter':{
      const core=topics[id].core,ongoing=core.find(n=>!p.medals[n]&&modesFor(n).some(m=>p.runs[n+m]));
      const n=ongoing??pickTopic(id);
      const m=modesFor(n).find(m=>p.runs[n+m]?.done.length&&!p.runs[n+m].result);
      openLevel(n,m);break
    }
    case 'extras':openLevel(topics[id].extra.find(n=>!p.medals[n])??topics[id].extra[0]);break;
    case 'mode':openLevel(id,b.dataset.mode);break;
    case 'piece':piece(id,b);break;
    case 'chunk':chunk(id,b);break;
    case 'plan':plan();break;
    case 'rank':book(15,id);break;
    case 'due':book(15,6);break;
    case 'unfilter':book(bookTopic);break;
    case 'nextpage':case 'prevpage':bookPage+=a==='nextpage'?1:-1;showWords();break;
    case 'daily':startReview(true);break;
    case 'review':startReview();break;
    case 'settings':preferences();break;
    case 'toggle':toggle(b.dataset.key);b.setAttribute('aria-checked',String(p.prefs[b.dataset.key]));if(b.dataset.key==='slow'&&p.prefs.sound)voice(6);break;
    case 'speaker':setSpeaker(b.dataset.speaker,b);break;
    case 'sample':sampleVoice(id,b);break;
    case 'download':{
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(p)],{type:'application/json'}));
      a.download='Momo-学习进度.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000);break
    }
    case 'import':$('#upload').click();break;
    case 'load':if(backup){p=backup;backup=null;openLevel(p.level,p.mode,false,false)}break;
    case 'help':help();break;
    case 'house':house();petLine(3+p.pet.request);break;
    case 'houseTab':house(id);if(!id)petLine(3+p.pet.request);break;
    case 'request':if(!p.prefs.sound)toggle('sound');$('#petline').textContent=PETLINES[3+p.pet.request];petLine(3+p.pet.request);break;
    case 'feed':feed(id);break;
    case 'wear':wear(id);break;
    case 'book':book(dialog.open&&dialog.dataset.screen==='plan'?bookTopic:theme());break;
    case 'bookTopic':book(id);break;
    case 'voice':if(!p.prefs.sound)toggle('sound');voice(id,b);break;
    case 'next':openLevel(nextFor(p.level),p.mode);break;
    case 'stage':openLevel(id);break;
    case 'back':openLevel(p.level,p.mode,false,false);break;
    case 'replay':if(run.practice)beginPractice(run.words,run.mode,run.daily,theme());else openLevel(p.level,p.mode,true);break;
  }
});
dialog.addEventListener('cancel',e=>{e.preventDefault();if(dialog.dataset.screen!=='result')hide()});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog||dialog.dataset.screen==='result')return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearSound();else hud()});
logo();openLevel(p.level,p.mode,false,false);
if(!canSave)tell('临时模式，离开游戏前请手动导出进度');
})();
