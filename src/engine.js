/* A level is a lesson in one topic. Global indices 0..19 and word indices 0..99
   preserve the original release's save format. No level requires a previous win. */
const Engine = (() => {
  const themes=['果蔬庄园','动物森林','美食小镇','快乐校园','交通世界','彩虹乐园','温馨家园','时尚街区','运动世界','自然王国','海底世界','宇宙空间站','情绪星球','时间王国','职业都市'];
  const sizes=[60,100,120,120,100,60,120,100,120,150,80,80,150,80,120];
  const range=(start,n)=>Array.from({length:n},(_,i)=>start+i);
  const topics=themes.map((name,t)=>({name,ids:range(t*20,20),core:[],extra:[],phrase:[],sentence:[]}));
  const lessons=[],area=[],locations=[];
  const add=(t,kind,words)=>{
    const set=topics[t][kind],level=lessons.length;
    const modes=kind==='core'?['pair','ear','zh','spell']:kind==='extra'?['zh','ear','spell']:[kind];
    lessons.push({t,kind,index:set.length,level,words,modes});
    for(const id of words){area[id]=t;locations[id]=level}
    set.push(level);
  };
  let offset=300;
  for(let t=0;t<15;t++){
    const starts=[0,6,11,16,20];
    starts.slice(0,4).forEach((a,j)=>add(t,'core',topics[t].ids.slice(a,starts[j+1])));
  }
  for(let t=0;t<15;t++){
    const ext=range(offset,sizes[t]-20);
    topics[t].ids.push(...ext);offset+=ext.length;
    for(let j=0;j<ext.length;j+=6)add(t,'extra',ext.slice(j,j+6));
    for(const k of ['phrase','sentence'])
      for(let j=0;j<2;j++)add(t,k,range(1560+t*16+(k==='phrase'?0:8)+j*4,4));
  }
  const count=lessons.length,flags={pair:1,ear:2,zh:4,spell:8,phrase:16,sentence:32};
  const DAY=86400000,intervals=[1,2,4,7,14,30];
  const initial=()=>({
    version:2,level:0,mode:'pair',medals:Array(count).fill(0),coins:0,meals:0,memory:{},runs:{},
    pet:{outfit:0,owned:[0],room:0,decor:[0],request:0,quests:0,walked:[],visits:[],photos:{}},
    prefs:{sound:true,effects:true,slow:false,motion:true,speaker:'pip'}
  });
  function shuffle(list){
    const a=list.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    return a;
  }
  const stars=b=>!b?0:(b&48)||((b-1)&b)?3:2;
  const unlocked=(_,n)=>Number.isInteger(n)&&n>=0&&n<count;
  const ids=p=>Object.keys(p.memory).map(Number);
  const ready=(w,at=Date.now())=>!!(w&&(w.weak||w.due&&w.due<=at));
  const reviews=(p,at=Date.now())=>ids(p).filter(i=>ready(p.memory[i],at)).sort((i,j)=>{
    const a=p.memory[i],b=p.memory[j];
    return Number(b.weak)-Number(a.weak)||a.due-b.due||b.wrong-a.wrong;
  });
  const nextSkill=w=>{
    if(w?.weak)return w.need;
    // A scheduled review asks for recognition before free spelling.
    if(!w?.ear)return 'ear';
    return w.step>=2&&(!w.spell||w.step%2===0)?'spell':'ear';
  };
  const rank=w=>w?.weak?1:!w?.seen?0:w.spell&&w.ear&&w.step>=3?5:w.spell?4:w.ear?3:2;
  function wordSet(p,n){
    const {words,kind,t}=lessons[n];
    if(words.length===6||['phrase','sentence'].includes(kind))return [...words];
    // Fill short lessons with previously encountered words from this topic only.
    const pool=topics[t].ids.filter(i=>kind==='core'?i<t*20+20:i>=300);
    const due=reviews(p).filter(i=>pool.includes(i));
    return [...new Set([...words,...due,...shuffle(pool.filter(i=>p.memory[i])),...shuffle(pool.filter(i=>i<words[0])),...shuffle(pool)])].slice(0,6);
  }
  function makeRun(p,n,mode,practice=false,specific=null){
    const words=practice?(specific||reviews(p)).slice(0,6):wordSet(p,n);
    const extra=words.some(i=>i>=300);
    const options=practice?[...new Set([...words,...shuffle(topics[area[words[0]]??0].ids.filter(i=>extra||i<300)),...range(0,20)])].slice(0,6):words;
    const first=!practice&&n===0&&!p.medals[0]&&!ids(p).length;
    return {level:n,mode,practice,words,options:shuffle(options),layout:first?[0,7,2,9,10,5,6,1,3,8,4,11]:shuffle(range(0,12)),queue:shuffle(words),done:[],errors:[],help:[],mistakes:0};
  }
  function markWeak(w,mode,at){
    const spelling=mode==='spell';
    if(w.weak&&w.need!==(spelling?'spell':'ear'))w.both=true;
    w.weak=true;w.step=0;w.due=at;w.last=at;
    w.need=spelling||w.need==='spell'?'spell':'ear';
  }
  function record(p,r,i,right,at=Date.now()){
    const w=p.memory[i]||={seen:0,hits:0,wrong:0,ear:0,spell:0,weak:false,step:0,due:0,last:0,need:''};
    w.seen++;w.last=at;
    const helped=r.help.includes(i)||r.errors.includes(i);
    if(!right){
      w.wrong++;
      if(!r.errors.includes(i))r.errors.push(i);
    }else w.hits++;
    if(!right){markWeak(w,r.mode,at);return}
    // A later clean review takes precedence over an older unfinished round.
    if(helped)return;
    if(r.mode==='ear')w.ear++;
    if(r.mode==='spell')w.spell++;
    if(w.weak){
      if(w.both&&['ear','spell'].includes(r.mode)){
        delete w.both;w.need=r.mode==='spell'?'ear':'spell';return;
      }
      if(w.need!==r.mode)return;
    }
    w.weak=false;w.need='';
    if(!w.due||w.due<=at||!w.step){
      w.due=at+intervals[Math.min(w.step,5)]*DAY;
      w.step=Math.min(w.step+1,6);
    }
  }
  function help(p,r,i){
    if(!r.queue.includes(i)||r.help.includes(i))return;
    r.help.push(i);
    if(i>=1560)return;
    const w=p.memory[i]||={seen:0,hits:0,wrong:0,ear:0,spell:0,weak:false,step:0,due:0,last:0,need:''};
    markWeak(w,r.mode,Date.now());
  }
  function miss(p,r,i,j){
    const pair=['pair','zh'].includes(r.mode);
    if(!r.queue.includes(i)||(!pair&&i!==r.queue[0]))return;
    if(pair&&(!r.queue.includes(j)||i===j))return;
    r.mistakes++;
    if(i>=1560){if(!r.errors.includes(i))r.errors.push(i);return}
    record(p,r,i,false);if(pair)record(p,r,j,false);
  }
  function hit(p,r,i){
    if(!r.queue.includes(i)||(!['pair','zh'].includes(r.mode)&&i!==r.queue[0]))return false;
    if(i<1560)record(p,r,i,true);
    r.done.push(i);r.queue=r.queue.filter(k=>k!==i);
    if(r.mode==='ear')r.options=shuffle(r.options);
    return true;
  }
  function finish(p,r){
    if(!r.practice&&!lessons[r.level]?.modes.includes(r.mode))return;
    if(r.queue.length||!r.done.length||r.result)return r.result;
    const flag=flags[r.mode],prev=p.medals[r.level];
    const earned=r.practice?0:(prev&flag)?2:10;
    if(!r.practice)p.medals[r.level]=prev|flag;
    p.coins+=earned;
    return r.result={earned,stars:stars(p.medals[r.level]),retry:!!(prev&flag),first:!prev};
  }
  function feed(p,target){
    if(p.coins<5||target!==p.pet.request)return false;
    p.coins-=5;p.meals++;p.pet.request=(p.pet.request+1)%4;return true;
  }
  function buy(p,k,i){
    const room=k==='room',list=room?p.pet.decor:p.pet.owned,prices=room?[0,10,15,20,25]:[0,10,20,30,40];
    if(!Number.isInteger(i)||i<0||i>4||!['room','outfit'].includes(k))return false;
    if(!list.includes(i)){if(p.coins<prices[i])return false;p.coins-=prices[i];list.push(i)}
    p.pet[k]=i;return true;
  }
  function restore(data){
    const p=initial(),num=n=>Number.isSafeInteger(n)&&n>=0,old=data?.version===1;
    if(!data||(old&&data.level>=20)||(!old&&data.version!==2)||!num(data.coins)||!num(data.meals)||!Array.isArray(data.medals)||data.medals.length!==(old?20:count)||!unlocked(p,data.level))return p;
    p.coins=data.coins;p.meals=data.meals;
    data.medals.forEach((b,i)=>{if(num(b)&&b<64)p.medals[i]=b&lessons[i].modes.reduce((f,k)=>f|flags[k],0)});
    p.level=data.level;p.mode=lessons[p.level].modes.includes(data.mode)?data.mode:lessons[p.level].modes[0];
    for(const k of ['sound','effects','slow','motion'])if(typeof data.prefs?.[k]==='boolean')p.prefs[k]=data.prefs[k];
    const speaker=data.prefs?.speaker;
    // Releases 1 and 2 had only a system toggle, never a chosen speaker.
    if(!old&&typeof speaker==='string'&&speaker.length<=512&&(speaker==='sunny'||/^local:en[-_a-zA-Z]*\|.+$/.test(speaker)))p.prefs.speaker=speaker;
    for(const [k,w] of Object.entries(data.memory||{})){
      if(String(+k)!==k||!num(+k)||+k>=(old?100:1560)||!w||!['seen','hits','wrong','ear','step','due'].every(j=>num(w[j]))||w.hits+w.wrong!==w.seen||w.ear>w.hits||w.step>6||typeof w.weak!=='boolean')continue;
      p.memory[k]={seen:w.seen,hits:w.hits,wrong:w.wrong,ear:w.ear,step:w.step,due:w.due,weak:w.weak,last:num(w.last)?w.last:0,spell:num(w.spell)&&w.spell+w.ear<=w.hits?w.spell:0,need:w.weak?(w.need==='spell'?'spell':'ear'):''};
      if(w.weak&&w.both===true){p.memory[k].both=true;p.memory[k].need='spell'}
    }
    const valid=(a,len,max)=>Array.isArray(a)&&a.length===len&&new Set(a).size===len&&a.every(x=>num(x)&&x<max);
    for(const [key,r] of Object.entries(data.runs||{})){
      if(!r||!unlocked(p,r.level)||r.practice||!lessons[r.level].modes.includes(r.mode)||key!==r.level+r.mode)continue;
      const l=lessons[r.level],len=l.words[0]>=1560?4:6;
      if(!valid(r.words,len,1800)||!l.words.every(i=>r.words.includes(i))||!valid(r.layout,12,12)||!valid(r.options,len,1800)||!r.options.every(i=>r.words.includes(i))||
        !Array.isArray(r.queue)||!Array.isArray(r.done)||!valid([...r.queue,...r.done],len,1800)||![...r.queue,...r.done].every(i=>r.words.includes(i))||
        ![r.errors,r.help].every(a=>Array.isArray(a)&&a.every(i=>r.words.includes(i)))||!num(r.mistakes))continue;
      if(r.words.some(i=>area[i]!==l.t||(l.kind==='core'&&i>=300)||(l.kind==='extra'&&(i<300||i>=1560)))){
        if(!old)continue;
        const fresh=makeRun(p,r.level,r.mode);
        for(const k of ['done','errors','help'])fresh[k]=r[k].filter(i=>fresh.words.includes(i));
        fresh.queue=fresh.words.filter(i=>!fresh.done.includes(i));fresh.mistakes=r.mistakes;
        if(!r.result)p.runs[key]=fresh;
        continue;
      }
      if(!r.queue.length){
        if(!r.result||![2,10].includes(r.result.earned)||!(p.medals[r.level]&flags[r.mode]))continue;
        r.result.stars=stars(p.medals[r.level]);
      }else delete r.result;
      p.runs[key]=r;
    }
    const pet=data.pet||{},owned=(k,n)=>[...new Set([0,...(Array.isArray(pet[k])?pet[k].filter(i=>num(i)&&i<n):[])])];
    p.pet.owned=owned('owned',5);p.pet.decor=owned('decor',5);
    if(p.pet.owned.includes(pet.outfit))p.pet.outfit=pet.outfit;
    if(p.pet.decor.includes(pet.room))p.pet.room=pet.room;
    if(num(pet.request)&&pet.request<4)p.pet.request=pet.request;
    for(const k of ['walked','visits'])if(Array.isArray(pet[k]))p.pet[k]=[...new Set(pet[k].filter(i=>num(i)&&i<15))];
    for(const t of p.pet.visits)if(num(pet.photos?.[t])&&p.pet.owned.includes(pet.photos[t]))p.pet.photos[t]=pet.photos[t];
    for(const lesson of lessons)if(p.medals[lesson.level]&&!p.pet.visits.includes(lesson.t))p.pet.visits.push(lesson.t);
    return p;
  }
  return {themes,sizes,topics,lessons,area,locations,flags,intervals,count,initial,shuffle,stars,unlocked,ids,ready,reviews,nextSkill,rank,wordSet,makeRun,record,help,miss,hit,finish,feed,buy,restore};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Engine;
