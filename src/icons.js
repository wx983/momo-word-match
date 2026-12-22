/* UI pictograms are original inline vectors. */
const symbols={
sound:'<path fill="currentColor" stroke="none" d="M3 8.5h3.4L12 4q2-1.4 2 1.1v13.8q0 2.5-2 1.1l-5.6-4.5H3q-1.6 0-1.6-1.6v-3.8Q1.4 8.5 3 8.5Z"/><path d="M17 8.4a5.3 5.3 0 010 7.2m2.9-10.2a9.3 9.3 0 010 13.2"/>',
mute:'<path fill="currentColor" stroke="none" d="M3 8.5h3.4L12 4q2-1.4 2 1.1v13.8q0 2.5-2 1.1l-5.6-4.5H3q-1.6 0-1.6-1.6v-3.8Q1.4 8.5 3 8.5Z"/><path d="m17 10 5 5m0-5-5 5"/>',
gear:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="m10 1 4 .01.85 2.89 1.53.61 2.7-1.34 2.76 2.77-1.35 2.67.67 1.52 2.75.87v3.6l-2.75.83-.67 1.56 1.35 2.66-2.76 2.8-2.7-1.38-1.53.64L14 24.5h-4l-.88-2.79-1.5-.64-2.67 1.38-2.77-2.8 1.33-2.66-.68-1.56L.07 14.6V11l2.76-.87.68-1.52-1.33-2.67 2.77-2.77 2.67 1.34 1.5-.61ZM12 8.15a4.6 4.6 0 100 9.2 4.6 4.6 0 000-9.2Z" transform="translate(.45 -.2) scale(.96)"/>',
close:'<path d="m6 6 12 12M18 6 6 18" stroke-width="3.3"/>',
check:'<path d="m4 12 5 5 11-11" stroke-width="3"/>',
lock:'<rect x="4" y="10" width="16" height="12" rx="3.3" fill="currentColor" stroke="none"/><path d="M7 10V7a5 5 0 0110 0v3" stroke-width="2.8"/><circle cx="12" cy="15" r=".9" stroke="white"/><path d="M12 16v2" stroke="white"/>',
cards:'<g fill="currentColor" stroke="none"><rect x="1" y="5" width="12" height="16" rx="2.3" transform="rotate(-14 7 14)"/><rect x="9.5" y="2" width="13" height="17" rx="3.1" transform="rotate(12 16 11)" stroke="var(--active,#fff)" stroke-width="1.4"/></g><path fill="var(--active,#fff)" stroke="none" d="m16.2 6 1.4 3.3 3.1 1.4-3.4 1.3-1.5 3.2-1.1-3.6-3.1-1.5 3.2-.9Z"/>',
ears:'<path d="M3 15v-3a9 9 0 0118 0v3" stroke-width="2.6"/><g fill="currentColor" stroke="none"><rect x="1" y="11" width="7" height="10" rx="2.7"/><rect x="16" y="11" width="7" height="10" rx="2.7"/></g>',
paw:'<g fill="currentColor" stroke="none"><ellipse cx="4" cy="10" rx="2.7" ry="3.6" transform="rotate(-26 4 10)"/><ellipse cx="9.2" cy="5.6" rx="2.65" ry="3.7" transform="rotate(-9 9.2 5.6)"/><ellipse cx="15.7" cy="6" rx="2.65" ry="3.7" transform="rotate(14 15.7 6)"/><ellipse cx="20.6" cy="11" rx="2.6" ry="3.6" transform="rotate(28 20.6 11)"/><path d="M4 18c1-4 5-8 8-8s9 6 8 9-3 3.8-6 2.6q-2-1-4.5-.2C5 23 3 21 4 18"/></g>',
heart:'<path stroke="none" fill="currentColor" d="M12 21C0 14-1 7 4 4q4-3 8 2 4-5 8-2c5 3 4 10-8 17"/>'
};
function ic(name){return '<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+symbols[name]+'</svg>'}
const starPath='M28 7Q32-1 36 7l6.1 12.1 13.2 2Q64 22 58 29L48.3 39l2.1 13Q52 61 44 57l-12-6.2L20 57Q12 61 13.6 52l2.1-13L6 29Q0 22 8.7 21.1l13.2-2Z';
const emblems={
star:'<path d="'+starPath+'" fill="url(#y)" stroke="#e58e0b" stroke-width="3"/><path d="m14 25 10-1.7 6.3-12" stroke="#fff9a1" stroke-width="4" fill="none"/>',
coin:'<circle cx="32" cy="33" r="28.5" fill="#ffa312" stroke="#e98b06" stroke-width="3"/><circle cx="32" cy="30" r="26.5" fill="url(#y)" stroke="#ffdb42" stroke-width="3"/><circle cx="32" cy="30.8" r="20.2" fill="#ffbb19" stroke="#ec8b0d" stroke-width="2.3"/><path d="'+starPath+'" transform="translate(13 12) scale(.6)" fill="#ffe75b" stroke="#ffe144" stroke-width="2.5"/><path d="M11 23Q15 10 32 7" stroke="#fff8ba" stroke-width="4" fill="none"/>',
map:'<g transform="rotate(-9 32 32)"><path d="M9 16l16-6 15 7 14-6 7 38-17 6-18-5-22 6Z" fill="#ffda7a" stroke="#af6a36" stroke-width="2.6"/><path fill="#ffefb8" d="m10 20 14-6 1 32-17 5Zm31 0 11-5 5 31-13 5Z"/><path d="m12 37 10-8 13 4 9-4 10 6-3-12-10 5-13-6-7 1Z" fill="#8dce48"/><path d="m11 45q9-12 18-7t24 3" stroke="#4dbeee" stroke-width="6" fill="none"/><path d="m24 12 1.5 36m15-30 4 35" stroke="#c89043" stroke-width="2" opacity=".6"/></g><path d="M40 35Q14 8 36 3Q52 0 54 13Q55 20 40 35Z" fill="url(#r)" stroke="#bf3827" stroke-width="2.4"/><circle cx="40.8" cy="14" r="5.6" fill="#fff7d1"/>',
book:'<g transform="rotate(9 32 32)"><rect x="11" y="7" width="43" height="51" rx="7" fill="#0c81ba" stroke="#1b6897" stroke-width="2.5"/><rect x="14" y="43" width="37" height="12" rx="3.6" fill="#fff3c7"/><path d="M11 49q0-6 7-6h36V9q0-4-4-4H18q-7 0-7 7Z" fill="url(#b)" stroke="#1b6897" stroke-width="2.3"/><path d="M22 6v36" stroke="#328aca" stroke-width="3"/><path d="M16 12v26" stroke="#8beefb" stroke-width="3"/><path d="m35 44 9 0 0 17-4.5-4-4.5 4" fill="#ff5d4d" stroke="#c84436" stroke-width="1.3"/><path d="m29 32 8-19 8 19m-13-6h10" stroke="#fffbe9" stroke-width="4.6" fill="none"/></g>',
home:'<path d="M9 26 32 9l23 17v29H9Z" stroke="#a45c30" stroke-width="2.6" fill="#ffce62"/><path d="M16 30v20m32-20v20" stroke="#ffeb98" stroke-width="3"/><path d="M21 56V43a11 11 0 0122 0v13Z" fill="#814327"/><path d="M32 14 8 34Q0 34 3 26L27 5q5-4 10 0l24 21q2 8-6 8Z" fill="url(#r)" stroke="#b74324" stroke-width="2.5"/><path d="M11 23 30 7" stroke="#ffb072" stroke-width="3"/><rect x="5" width="54" y="52" height="6" rx="2.5" fill="#ee9040" stroke="#ab5426" stroke-width="2"/><path fill="#fff" d="M32 30q-10-6-6-9 3-2 6 1 3-3 6-1 4 3-6 9"/>',
bulb:'<path d="M23 46C22 36 12 36 12 22a20 20 0 1140 0c0 13-10 15-11 24Z" fill="url(#y)" stroke="#d4850b" stroke-width="3"/><path d="M29 44q0-16-5-18t-1 4q3 3 9 0 8 3 10-1t-3-3q-5 1-4 18" fill="none" stroke="#fff" stroke-width="3"/><path d="M22 45h20l-3 11-4 4h-6l-4-4Z" fill="#7894ae" stroke="#47617b" stroke-width="2.7"/><path d="m26 50 12-1m-11 6 10-1M19 21q0-9 9-11" fill="none" stroke="#fffcdc" stroke-width="3.4"/>'
};
let uid=0;
function emblem(key){
  const suffix='p'+(++uid);
  const defs='<defs>'+[['y','#fff478','#ffb400'],['r','#ff8660','#f4492e'],['b','#61dcfb','#218dec']].map(([k,a,b])=>'<linearGradient id="'+k+suffix+'" x2=".25" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+'</defs>';
  return '<svg class="emblem '+key+'" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+defs+emblems[key].replace(/url\(#(.)\)/g,'url(#$1'+suffix+')')+'</svg>';
}
function art(i){
  const s='i'+(++uid)+'_';
  const a=ART[WORDS[i][0]];
  return '<svg class="picture" aria-hidden="true" viewBox="0 0 120 120">'+(a||'').replace(/id="/g,'id="'+s).replace(/url\(#/g,'url(#'+s)+'</svg>';
}
