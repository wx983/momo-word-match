// Run: node test-v2.cjs  (Node 18+, no dependencies or player data required.)
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');
const {words, parts} = require('./data.json');
const range = n => Array.from({length:n}, (_,i)=>i);
const copy = a => a===undefined ? undefined : JSON.parse(JSON.stringify(a));
const sort = a => a.slice().sort((x,y)=>x-y);
const restore = p => E.restore(copy(p));
const day = 86400000;
const date = Date.UTC(2026, 11, 22, 12);
const pair = m => m === 'pair' || m === 'zh';
const modes = {
  core:['pair','ear','zh','spell'],
  extra:['zh','ear','spell'],
  phrase:['phrase'],
  sentence:['sentence']
};
const modesPerLesson = E.lessons.reduce((n,l)=>n+l.modes.length,0);

function start(p,level,mode){
  const lesson=E.lessons[level];
  assert.ok(E.unlocked(p,level));
  assert.ok(lesson.modes.includes(mode));
  p.mode=mode; p.level=level;
  const r=E.makeRun(p,level,mode);
  assert.equal(r.words.length,lesson.words[0]<1560?6:4);
  assert.equal(new Set(r.words).size,r.words.length);
  assert.ok(lesson.words.every(i=>r.words.includes(i)));
  assert.ok(r.words.every(i=>E.area[i]===lesson.t));
  assert.ok(r.words.every(i=>E.lessons[E.locations[i]].kind===lesson.kind));
  assert.deepEqual(sort(r.queue),sort(r.words));
  assert.deepEqual(sort(r.options),sort(r.words));
  if(pair(mode))assert.deepEqual(sort(r.layout),range(12));
  p.runs[level+mode]=r;
  return r;
}

function solve(p,r){
  if(r.queue.length)assert.equal(E.finish(p,r),undefined);
  while(r.queue.length){
    const i=pair(r.mode)?r.queue.at(-1):r.queue[0];
    const before=r.done.length;
    assert.ok(E.hit(p,r,i),'应接受正确答案 '+i);
    assert.equal(E.hit(p,r,i),false,'连续点击同一题不得二次计分');
    assert.equal(r.done.length,before+1);
  }
  assert.deepEqual(sort(r.done),sort(r.words));
  const previous=p.coins, result=E.finish(p,r);
  assert.equal(p.coins,previous+result.earned);
  assert.deepEqual(E.finish(p,r),result);
  assert.equal(p.coins,previous+result.earned,'结算重入不得重复给金币');
  return result;
}

test('15 主题含 1560 个词、120 组短语、120 组句子，所有题目可定位',()=>{
  assert.equal(E.themes.length,15);
  assert.equal(E.topics.length,15);
  assert.deepEqual(E.sizes,[60,100,120,120,100,60,120,100,120,150,80,80,150,80,120]);
  assert.equal(words.length,1800);
  assert.equal(parts.length,240);
  assert.equal(E.count,335);
  assert.equal(modesPerLesson,945);
  assert.deepEqual(sort(E.topics.flatMap(t=>t.ids)),range(1560));
  assert.deepEqual(sort(E.lessons.flatMap(l=>l.words)),range(1800));
  assert.equal(new Set(words.map(([w])=>w.toLowerCase())).size,words.length);
  for(const [t,topic] of E.topics.entries()){
    assert.equal(topic.name,E.themes[t]);
    assert.equal(topic.ids.length,E.sizes[t]);
    assert.equal(new Set(topic.ids.map(i=>words[i][1])).size,topic.ids.length,'同主题中译不能混淆');
    assert.equal(topic.core.length,4);
    assert.equal(topic.extra.length,Math.ceil((E.sizes[t]-20)/6));
    assert.equal(topic.phrase.length,2);
    assert.equal(topic.sentence.length,2);
    for(const kind of Object.keys(modes))topic[kind].forEach((id,index)=>{
      const l=E.lessons[id];
      assert.deepEqual([l.t,l.level,l.kind,l.index],[t,id,kind,index]);
      assert.deepEqual(sortText(l.modes),sortText(modes[kind]));
      for(const i of l.words){
        const [en,zh]=words[i];
        assert.match(zh,/\p{Script=Han}/u);
        assert.equal(E.locations[i],id);
        assert.equal(E.area[i],t);
        if(i<1560){
          assert.match(en,/^[A-Za-z]+( [A-Za-z]+)*$/);
          assert.ok(topic.ids.includes(i));
        }else{
          const [a,b,cn]=parts[i-1560];
          assert.deepEqual([a+' '+b,cn],[en,zh]);
        }
      }
      if(l.words[0]>=1560)for(const side of [0,1]){
        assert.equal(new Set(l.words.map(i=>parts[i-1560][side])).size,4,'同组词块不得重复');
      }
    });
  }
  function sortText(a){return a.slice().sort()}
});

test('新用户可直接从任一主题任一关开始，不依赖第一主题或上一关',()=>{
  const p=E.initial();
  for(const bad of [null,false,'0',-1,NaN,Infinity,.5,E.count])assert.equal(E.unlocked(p,bad),false);
  for(let n=E.count-1;n>=0;n--)assert.equal(E.unlocked(p,n),true);
  for(let t=14;t>=0;t--){
    const s=E.initial();
    const n=E.topics[t].core[3];
    solve(s,start(s,n,'pair'));
    const restored=restore(s);
    assert.equal(restored.level,n);
    assert.equal(restored.medals.filter(Boolean).length,1);
    assert.equal(restored.medals[n],E.flags.pair);
    assert.ok(E.ids(restored).every(i=>E.area[i]===t));
  }
});

test('335 关全部 945 种玩法组合依次首通及重玩，完整存档不丢题、不重复奖励',()=>{
  let p=E.initial(), count=0, answers=0;
  for(const l of [...E.lessons].reverse()){
    let bits=0;
    for(const mode of l.modes){
      const r=start(p,l.level,mode);
      answers+=r.words.length;
      if(!pair(mode))assert.equal(E.hit(p,r,r.queue[1]),false);
      assert.equal(E.hit(p,r,99999),false);
      const result=solve(p,r);
      bits|=E.flags[mode];count++;
      assert.equal(result.earned,10);
      assert.equal(result.retry,false);
      assert.equal(p.medals[l.level],bits);
      assert.equal(result.stars,l.modes.length===1||mode!==l.modes[0]?3:2);
    }
  }
  assert.equal(count,945);
  assert.equal(answers,5550);
  assert.equal(p.coins,9450);
  assert.equal(p.medals.reduce((n,b)=>n+E.stars(b),0),1005);
  assert.deepEqual(sort(E.ids(p)),range(1560));
  assert.ok(E.ids(p).every(i=>p.memory[i].ear>0&&p.memory[i].spell>0));
  p=restore(p);
  assert.equal(Object.keys(p.runs).length,945);
  assert.deepEqual(sort(p.pet.visits),range(15));
  assert.ok(JSON.stringify(p).length<2500000,'存档不应包含图片或音频');
  for(const l of E.lessons)for(const m of l.modes){
    const r=p.runs[l.level+m];
    assert.equal(E.finish(p,r).earned,10);
    assert.equal(E.finish(p,r).stars,3);
    const result=solve(p,start(p,l.level,m));
    assert.equal(result.retry,true);
    assert.equal(result.earned,2);
    assert.equal(result.stars,3);
  }
  assert.equal(p.coins,945*12);
  assert.deepEqual(restore(p),p);
});

test('每一类不同玩法可交错开始，未完成的进度在切换和刷新后分别恢复',()=>{
  const p=E.initial();
  for(const topic of E.topics){
    for(const kind of Object.keys(modes)){
      const n=topic[kind].at(-1);
      for(const mode of modes[kind]){
        const r=start(p,n,mode);
        E.help(p,r,r.queue[0]);
        assert.ok(E.hit(p,r,r.queue[0]));
        assert.equal(E.finish(p,r),undefined);
      }
    }
  }
  const loaded=restore(p);
  assert.equal(p.coins,0);
  assert.deepEqual(p.medals,range(E.count).map(()=>0));
  assert.deepEqual(loaded.runs,p.runs);
  for(const r of Object.values(loaded.runs))assert.equal(solve(loaded,r).earned,10);
  assert.equal(loaded.coins,Object.keys(loaded.runs).length*10);
});

test('同类错词优先填入配图关和拓展关，跨主题、跨词库不混入',()=>{
  for(const [t,topic] of E.topics.entries()){
    const p=E.initial();
    const other=E.topics[(t+1)%15];
    const mark=(n,i,at)=>E.record(p,E.makeRun(p,n,'ear'),i,false,at);
    mark(other.core[0],other.ids[0],date-2000);
    mark(other.extra[0],other.ids[20],date-2000);
    mark(topic.core[0],topic.ids[0],date-1000);
    mark(topic.extra[0],topic.ids[20],date-1000);
    for(const n of topic.core.slice(1)){
      const a=E.wordSet(p,n);
      assert.ok(a.includes(topic.ids[0]));
      assert.ok(a.every(i=>E.area[i]===t&&i<300));
    }
    const n=topic.extra.at(-1),a=E.wordSet(p,n);
    assert.ok(a.every(i=>i>=300&&i<1560&&E.area[i]===t));
    if(E.lessons[n].words.length<6)assert.ok(a.includes(topic.ids[20]));
  }
});

test('记忆状态区分未学、易错、识图、听辨、拼写、长期巩固；间隔不被同日刷题加速',()=>{
  const p=E.initial();
  const rank=()=>E.rank(p.memory[0]);
  function record(m,ok,at){E.record(p,E.makeRun(p,0,m),0,ok,at)}
  assert.equal(rank(),0);
  record('pair',true,date);
  assert.equal(rank(),2);
  record('ear',true,date+10);assert.equal(rank(),3);
  record('spell',true,date+20);assert.equal(rank(),4);
  let t=date;
  for(const [n,days] of [1,2,4,7,14,30,30].entries()){
    const w=p.memory[0],next=t+days*day;
    assert.equal(w.step,Math.min(6,n+1));
    assert.equal(w.due,next);
    assert.equal(E.ready(w,next-1),false);
    assert.equal(E.ready(w,next),true);
    assert.deepEqual(E.reviews(p,next),[0]);
    record('spell',true,next-1);
    assert.equal(w.due,next);
    t=next;
    record('ear',true,t);
    assert.equal(rank(),n===0?4:5);
  }
  record('spell',false,t+100);
  assert.equal(rank(),1);
  assert.equal(p.memory[0].need,'spell');
  record('pair',true,t+101);record('ear',true,t+102);
  assert.equal(rank(),1);
  record('spell',true,t+103);
  assert.equal(rank(),4);
  assert.equal(p.memory[0].step,1);
  assert.equal(p.memory[0].due,t+103+day);
});

test('错配两词、听音只记目标，查看提示不会当场清除复习；复习无金币',()=>{
  const p=E.initial(),pairRun=start(p,0,'pair');
  const [i,j,k]=pairRun.words;
  E.miss(p,pairRun,i,j);
  assert.deepEqual(sort(E.reviews(p)),sort([i,j]));
  E.help(p,pairRun,k);E.help(p,pairRun,k);
  assert.deepEqual(pairRun.help,[k]);assert.equal(p.memory[k].need,'ear');
  solve(p,pairRun);
  assert.deepEqual(sort(E.reviews(p)),sort([i,j,k]));
  E.record(p,E.makeRun(p,0,'zh'),i,true);
  assert.equal(p.memory[i].weak,true);
  const r=E.makeRun(p,0,'ear',true,[i]);
  assert.equal(new Set(r.options).size,6);
  assert.ok(r.options.includes(i));
  const other=r.options.find(w=>w!==i),before=copy(p.memory[other]);
  E.miss(p,r,i,other);assert.deepEqual(p.memory[other],before);
  assert.equal(solve(p,r).earned,0);assert.equal(p.memory[i].weak,true);
  const s=E.makeRun(p,0,'ear',true);
  assert.deepEqual(sort(s.words),sort([i,j,k]));
  assert.equal(solve(p,s).earned,0);
  assert.equal(p.coins,10);assert.equal(p.medals[0],1);
  assert.deepEqual(E.reviews(p),[]);
});

test('复习按易错优先和到期日排序，每轮最多六题，识图、拼写可以分开处理',()=>{
  const p=E.initial();
  for(let i=0;i<10;i++){
    const m=i%2?'spell':'ear';
    E.record(p,E.makeRun(p,E.locations[i],m),i,i<7,Date.now()-day*3+i*500);
  }
  const q=E.reviews(p);
  assert.deepEqual(q,[7,8,9,0,1,2,3,4,5,6]);
  const a=E.makeRun(p,0,'ear',true,q.filter(i=>p.memory[i].need!=='spell'));
  assert.equal(a.words.length,6);
  assert.deepEqual(a.words,[8,0,1,2,3,4]);
  assert.equal(solve(p,a).earned,0);
  assert.deepEqual(E.reviews(p),[7,9,5,6]);
  assert.equal(solve(p,E.makeRun(p,0,'spell',true,[7,9])).earned,0);
  assert.deepEqual(E.reviews(p),[5,6]);
  assert.equal(p.coins,0);
});

test('宠物点餐顺序、选错不扣款、低余额保护，装扮购买和切换不重复扣费',()=>{
  const p=E.initial();
  for(let i=0;i<5;i++){
    p.coins=i;assert.equal(E.feed(p,0),false);assert.equal(p.coins,i);
    assert.equal(E.buy(p,'outfit',1),false);assert.equal(E.buy(p,'room',1),false);
    assert.equal(p.coins,i);
  }
  p.coins=200;
  for(let n=0;n<4;n++){
    const before=p.coins;
    assert.equal(E.feed(p,(n+1)%4),false);assert.equal(p.coins,before);
    assert.equal(E.feed(p,n),true);assert.equal(p.coins,before-5);
  }
  assert.equal(p.pet.request,0);assert.equal(p.meals,4);
  for(const [k,prices] of [['outfit',[0,10,20,30,40]],['room',[0,10,15,20,25]]]){
    for(let n=0;n<5;n++){
      const before=p.coins;
      assert.equal(E.buy(p,k,n),true);assert.equal(p.coins,before-prices[n]);
      assert.equal(E.buy(p,k,n),true);assert.equal(p.coins,before-prices[n]);
      assert.equal(p.pet[k],n);
    }
  }
  assert.equal(p.coins,10);
  for(const v of [-1,5,null,false,2.5,'4']){
    assert.equal(E.buy(p,'room',v),false);assert.equal(E.buy(p,'outfit',v),false);
  }
  assert.equal(E.buy(p,'invalid',0),false);
  for(const m of ['outfit','room'])for(const i of [0,3,1,4,2])assert.equal(E.buy(p,m,i),true);
  assert.equal(p.coins,10);
  p.pet.walked=[6,12];p.pet.visits=[1,3,14];
  assert.deepEqual(restore(p),p);
});

function legacy(){
  // A real v1 shape: 20 badges, 0..99 picture IDs, old temporal fields and
  // a partially played second animal lesson with apple as its review word.
  return {version:1,level:5,mode:'ear',coins:55,meals:1,
    medals:[3,1,2,1,1,...Array(15).fill(0)],
    prefs:{sound:true,effects:false,slow:true,motion:true,system:false},
    memory:{0:{seen:2,hits:1,wrong:1,ear:0,weak:true,step:0,due:date},
      26:{seen:1,hits:1,wrong:0,ear:1,weak:false,step:1,due:date+day}},
    runs:{'5ear':{level:5,mode:'ear',practice:false,words:[26,27,28,29,30,0],
      options:[26,29,28,30,27,0],layout:range(12),queue:[29,0,27,28,30],done:[26],
      errors:[],help:[],mistakes:0}}};
}

test('兼容旧版 20 关存档，保留词汇记忆、历史金币、星数和未完成进度',()=>{
  const old=legacy(),p=E.restore(old);
  assert.equal(p.version,2);assert.equal(p.level,5);assert.equal(p.mode,'ear');
  assert.equal(p.meals,1);assert.equal(p.coins,55);
  assert.deepEqual(p.medals.slice(0,20),old.medals);
  assert.ok(p.medals.slice(20).every(n=>n===0));
  assert.equal(p.prefs.slow,true);assert.equal(p.prefs.effects,false);
  assert.deepEqual(sort(p.pet.visits),[0,1]);
  assert.equal(p.memory[0].need,'ear');assert.equal(p.memory[0].spell,0);
  assert.equal(p.memory[26].ear,1);assert.equal(p.memory[26].due,date+day);
  const r=p.runs['5ear'];
  assert.ok(r.words.every(i=>E.area[i]===1));
  assert.deepEqual(r.done,[26]);assert.equal(r.queue.length,5);
  assert.equal(solve(p,r).earned,10);
  assert.equal(p.coins,65);assert.equal(p.medals[5],2);
  assert.deepEqual(restore(p),p);
});

test('无效版本、余额、索引、题序和学习记录隔离；异常字段不影响合法存档',()=>{
  for(const bad of [null,7,'not a save',{},[],undefined])assert.deepEqual(E.restore(bad),E.initial());
  const p=E.initial(),r=start(p,1,'pair');
  start(p,0,'ear');p.coins=25;E.hit(p,r,r.queue[0]);
  for(const patch of [{version:7},{coins:-1},{coins:NaN},{coins:1.2},{meals:-4},{level:E.count},{level:-1},{medals:[1]}]){
    assert.deepEqual(E.restore({...p,...patch}),E.initial());
  }
  for(const patch of [{layout:null},{words:[0,1]},{queue:[]},{errors:[888]},{options:[]},
    {mode:'extra'},{done:null},{practice:true},{mistakes:-1},{words:range(6)}]){
    const bad=copy(p);Object.assign(bad.runs['1pair'],patch);
    const recovered=E.restore(bad);
    assert.equal(recovered.runs['1pair'],undefined);
    assert.deepEqual(recovered.runs['0ear'],p.runs['0ear']);
    assert.equal(recovered.coins,25);
  }
  const bad=copy(p),w=bad.memory[r.done[0]];
  Object.assign(bad.memory,{'-1':w,'1800':w,'00':w,'9x':w,'55':{...w,step:7},'56':{...w,hits:100}});
  Object.assign(bad.pet,{outfit:9,room:-4,decor:[8,-1,'x'],walked:[1,1,35],visits:[-4,14,15]});
  const clean=E.restore(bad);
  assert.deepEqual(clean.memory,p.memory);
  assert.deepEqual(clean.pet.decor,[0]);assert.deepEqual(clean.pet.walked,[1]);
  assert.deepEqual(clean.pet.visits,[14]);assert.equal(clean.pet.room,0);assert.equal(clean.pet.outfit,0);
  solve(p,r);
  const changed=copy(p);changed.runs['1pair'].result.earned=5000;
  assert.equal(E.restore(changed).runs['1pair'],undefined);
});

test('旧关卡的提示不撤销新复习成绩，不能靠拼写代替听辨',()=>{
  const p=E.initial(),r=E.makeRun(p,0,'pair');
  E.help(p,r,0);
  E.record(p,E.makeRun(p,0,'spell'),0,true);
  assert.equal(p.memory[0].weak,true);
  E.record(p,E.makeRun(p,0,'ear'),0,true);
  const before=p.memory[0].due;
  E.hit(p,r,0);
  assert.deepEqual(E.reviews(p),[]);
  assert.equal(p.memory[0].due,before);
});
test('同一个词的听辨和拼写失误都要纠正，重载不丢失',()=>{
  for(const [first,second] of [['ear','spell'],['spell','ear']]){
    let p=E.initial();
    for(const k of [first,second])E.record(p,E.makeRun(p,0,k),0,false);
    p=restore(p);
    assert.equal(p.memory[0].both,true);
    E.record(p,E.makeRun(p,0,first),0,true);
    assert.equal(p.memory[0].need,second);
    assert.deepEqual(E.reviews(p),[0]);
    E.record(p,E.makeRun(p,0,second),0,true);
    assert.deepEqual(E.reviews(p),[]);
  }
});
test('按时复习在听辨与拼写间进阶，失误时优先练习对应技能',()=>{
  const p=E.initial();
  for(const [k,mode,expect] of [[0,'pair','ear'],[1,'ear','spell'],[3,'spell','ear'],[7,'ear','spell']]){
    E.record(p,E.makeRun(p,0,mode),0,true,date+k*day);
    assert.equal(E.nextSkill(p.memory[0]),expect);
  }
  E.record(p,E.makeRun(p,0,'ear'),0,false,date+8*day);
  assert.equal(E.nextSkill(p.memory[0]),'ear');
});

test('新旧存档的发音设置互不冲突，切换发音人不改变学习记录',()=>{
  const p=E.initial(),r=start(p,1,'pair');
  E.hit(p,r,r.queue[0]);
  const previous=copy(p);
  delete previous.prefs.speaker;
  previous.prefs.system=true;
  assert.equal(restore(previous).prefs.speaker,'pip');
  for(const voice of ['pip','sunny','local:en-US|English voice']){
    p.prefs.speaker=voice;assert.deepEqual(restore(p),p);
  }
  for(const invalid of [null, 123, 'bright', 'system', 'local:zh-CN|other', 'constructor']){
    p.prefs.speaker=invalid;
    const fixed=restore(p);assert.equal(fixed.prefs.speaker,'pip');
    assert.deepEqual(fixed.memory,p.memory);assert.deepEqual(fixed.runs,p.runs);
  }
});
