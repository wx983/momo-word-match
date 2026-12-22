/* Injected only into verify.html. A dedicated test save prevents changes to the player's progress. */
(async()=>{
  const check=(ok,msg)=>{if(!ok)throw Error(p.level+' '+run.mode+' '+msg)};
  const click=s=>{const b=$(s);check(b&&!b.disabled,'missing '+s);b.click()};
  const act=(a,id)=>click('[data-do="'+a+'"]'+(id===undefined?'':'[data-id="'+id+'"]'));
  const card=(i,k)=>click('[data-i="'+i+'"][data-kind="'+k+'"]');
  const after=async()=>{for(let j=0;busy&&j<80;j++)await new Promise(res=>setTimeout(res,5));check(!busy,'busy')};
  const view=innerWidth+'×'+innerHeight;
  const report=(ok,t)=>{
    const msg=(ok?'✓ ':'✗ ')+view+' '+t;
    parent.postMessage({ok,report:msg},'*');
    if(parent===window){if(dialog.open)dialog.close();document.body.textContent=msg}
  };
  let total=0,seen=new Set(),issues=new Set();
  const bounds=s=>$(s).getBoundingClientRect();
  function limits(){
    const grid=bounds('#play'),side=bounds('#side'),foot=bounds('#foot'),dog=bounds('#buddy'),track=bounds('.track');
    if(grid.top<track.bottom-1||grid.bottom>foot.top+1||grid.right>innerWidth+1||grid.left<0)issues.add('grid');
    const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
    if(overlap(grid,dog)||overlap(grid,side)||overlap(dog,side)||overlap(dog,foot)||overlap(side,foot))issues.add('controls');
    for(const n of $$('.word,.meaning>span:first-child'))if(n.scrollWidth>n.parentNode.clientWidth+1||n.offsetHeight>n.parentNode.clientHeight+1)issues.add('card '+n.textContent);
    const box=$('.pad');
    if(box&&(box.scrollWidth>box.clientWidth+1||box.scrollHeight>box.clientHeight+1))issues.add('pad '+WORDS[run.queue[0]][0]);
  }
  async function solve(){
    seen.add(run.mode);
    for(const i of run.queue.slice()){
      if(!pairMode())limits();
      if(pairMode()){card(i,'pic');card(i,'text')}
      else if(run.mode==='ear')card(i,'pic');
      else if(run.mode==='phrase')click('.chunk.right');
      else for(const s of tokens){
        const k=tiles.findIndex((t,j)=>s===t&&!input.includes(j));
        click('#piece-'+k);
      }
      await after();total++;check(run.done.includes(i),'answer '+i);
    }
    check(dialog.open&&run.result,'result');
    const saved=E.restore(JSON.parse(localStorage.getItem(storageKey)));
    check(p.coins===saved.coins&&(run.practice||saved.runs[p.level+p.mode]?.done.length===run.done.length),'resume');
  }
  try{
    await document.fonts.ready;
    const dc=new OfflineAudioContext(1,16000,16000);
    for(const pack of ['pip','sunny']){
      check(AUDIO[pack].length===1812,'count '+pack);
      for(const i of [0,205,1516,1598,1799,1800,1811]){
        const buf=await dc.decodeAudioData(await (await fetch(AUDIO[pack][i])).arrayBuffer());
        check(buf.duration>.17&&buf.getChannelData(0).some(x=>Math.abs(x)>.04),'audio '+pack+' '+i);
      }
    }
    const nowPlaying=(pack,i)=>check(audio&&audio.src===new URL(AUDIO[pack][i],location.href).href,'play '+pack+' '+i);
    card(0,'pic');nowPlaying('pip',0);card(0,'pic');
    act('settings');click('[data-speaker=sunny]');nowPlaying('sunny',6);
    check($('#voiceInfo').textContent.includes('Sunny')&&E.restore(JSON.parse(localStorage.getItem(storageKey))).prefs.speaker==='sunny','voice preference');
    act('sample',1803);nowPlaying('sunny',1803);
    click('[data-key=slow]');check(audio.playbackRate===.8,'slow');
    click('[data-key=slow]');check(audio.playbackRate===1,'speed');
    check($('.voicePanel').scrollWidth<=$('.voicePanel').clientWidth+1,'voice panel');
    act('close');card(1,'text');nowPlaying('sunny',1);card(1,'text');
    act('house');nowPlaying('sunny',1803);act('close');act('book');act('voice',0);nowPlaying('sunny',0);act('close');
    p.prefs.speaker='local:en-US|missing';voice(3);nowPlaying('pip',3);
    act('settings');click('[data-speaker=pip]');nowPlaying('pip',6);
    act('sample',1803);nowPlaying('pip',1803);act('close');
    sfx=()=>{};voice=()=>{};
    act('sound');act('settings');
    for(const k of ['motion','effects','slow'])click('[data-key="'+k+'"]');
    act('sample');check($('[data-key="sound"]').getAttribute('aria-checked')==='true','sound state');
    act('close');check(!p.prefs.effects&&p.prefs.slow&&!p.prefs.motion,'preferences');
    act('house');act('feed',0);check(p.meals===0&&p.coins===0,'balance');act('close');
    for(let t=14;t>=0;t--){
      act('map');check($$('.jumpTopic[data-do="enter"]').length===15,'topics');
      act('enter',t);check(theme()===t&&!dialog.open&&$$('.tile.pic svg').length===6,'start '+t);limits();
    }
    const [a,b]=run.queue;card(a,'pic');card(b,'text');await after();
    check(countDue()===2,'weak pair');act('hint');check(run.help.length===1,'hint');
    await solve();check(p.coins===10,'earn');act('review');await solve();check(!countDue(),'ear review');
    act('back');act('map');act('stage',59);
    for(const mode of ['ear','zh','spell','phrase','sentence']){
      if(dialog.open){act('map');act('stage',59)}
      act('more');click('[data-mode="'+mode+'"][data-do="mode"]');
      check(run.mode===mode,'mode '+mode);limits();
      if(mode==='spell'){act('hint');check($('.piece.glow'),'spelling hint')}
      await solve();
      if(mode==='spell'){check(countDue()===1,'spelling');act('review');check(run.mode==='spell','spell retry');await solve();check(countDue()===0,'spell clear')}
    }
    act('map');act('catalog',10);act('stage',topics[10].extra.at(-1));check(run.mode==='zh','extra');limits();await solve();
    act('map');act('enter',9);act('house');
    const balance=p.coins;act('feed',2);check(balance===p.coins,'incorrect food');
    act('feed',0);act('houseTab',1);act('wear',1);act('wear',1);
    act('houseTab',2);act('wear',1);check(p.pet.outfit===1&&p.pet.room===1&&p.coins===balance-25,'purchases');
    act('houseTab',3);check($$('.photo.claimed').length===3,'photos');act('close');
    act('book');act('nextpage');check(bookPage===1,'page');
    $('#lookup').value=WORDS[180][0];$('#lookup').dispatchEvent(new Event('input'));check($('#listing [data-id="180"]'),'search');
    $('#bookTopic').value='7';$('#bookTopic').dispatchEvent(new Event('change'));
    act('plan');check($$('.bars>div').length===7,'calendar');act('daily');
    check(run.words.length===10&&run.daily&&run.words.slice(0,4).every(i=>E.area[i]===7),'mix');
    const pending=JSON.stringify(p.runs),session=run.words.slice();
    act('settings');act('replay');
    check(run.daily&&session.join()===run.words.join()&&pending===JSON.stringify(p.runs),'practice retry');
    await solve();act('back');check(theme()===9,'back from mixed');
    act('settings');
    async function emulateImport(data){
      const transfer=new DataTransfer();
      transfer.items.add(new File([JSON.stringify(data)],'Test.json',{type:'application/json'}));
      const upload=$('#upload');upload.files=transfer.files;
      await upload.onchange({target:upload});
    }
    await emulateImport({version:1,medals:Array(20).fill(0),coins:0,meals:0,runs:{},memory:{},level:24});
    check(dialog.dataset.screen==='settings'&&$('#status').textContent.includes('无法读取'),'conflicting v1 save');
    await emulateImport(p);check(dialog.dataset.screen==='load','import');act('load');check(p.pet.outfit===1&&p.pet.room===1&&p.coins===balance-25,'imported');
    check(seen.size===6,'modes');
    const longest=Array.from({length:1560},(_,i)=>i).sort((a,b)=>WORDS[b][0].length-WORDS[a][0].length).slice(0,10);
    for(const i of longest){openLevel(E.locations[i],'zh',true);limits();openLevel(E.locations[i],'spell',true);run.queue=[i];draw();limits()}
    check(!issues.size,[...issues].join(' / '));
    report(true,'15 主题 · 6 玩法 · '+total+' 题 · 双语音、复习、存档、小屋、布局通过');
  }catch(e){report(false,String(e.message)+' '+String(e.stack).split('\n')[2])}
})();
