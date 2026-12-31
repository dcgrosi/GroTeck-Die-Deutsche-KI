// GT-DE-KI-FAEHIGKEIT-3112 – isolierter Test, keine echte Browser-/Mikrofonprobe.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('./faehigkeitskompass.html',import.meta.url),'utf8');
const source=html.split('<script>\n')[1].split('</script>')[0];
const el=new Map();
const mk=(tag='')=>({tag,value:'unbekannt',textContent:'',children:[],handlers:{},addEventListener(e,fn){this.handlers[e]=fn},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a}});
const doc={getElementById(id){if(!el.has(id))el.set(id,mk());return el.get(id)},createElement:mk,createTextNode:x=>({textContent:x})};
const talks=[];let cancels=0;const voices=[{lang:'de-DE',localService:false},{lang:'en-US',localService:true},{lang:'de-DE',localService:true}];
const speech={getVoices:()=>voices,speak:u=>talks.push(u),cancel:()=>cancels++};
function Utt(t){this.text=t}
const fn=Function('document','speechSynthesis','SpeechSynthesisUtterance','Blob','URL','TextEncoder','crypto',source+'\nreturn {plan,lokaleStimmen,browserKann,zeigen,sprechen};');
const api=fn(doc,speech,Utt,function(){},{createObjectURL:()=>''},function(){},{getRandomValues:()=>{}});
let checks=0,combos=0;const check=x=>{assert.ok(x);checks++};
for(const geraet of ['unbekannt','android','ios','pc','sonstiges'])for(const ram of ['unbekannt','unter4','4bis7','ab8'])for(const platz of ['unbekannt','unter1','1bis3','ab4'])for(const offline of ['unbekannt','ja','nein'])for(const stimme of ['unbekannt','ja','nein'])for(const browser of [true,false]){
 const a=api.plan({geraet,ram,platz,offline,stimme,browser});
 check(Object.keys(a).length===6&&Object.values(a).every(x=>typeof x==='string'&&x.length>0));
 check(browser?a.basis.startsWith('KANDIDAT'):a.basis.startsWith('LÜCKE'));
 check(ram==='unbekannt'||platz==='unbekannt'?a.modell.startsWith('LÜCKE'):ram==='unter4'||platz==='unter1'?a.modell.startsWith('TEXTWEG'):a.modell.startsWith('PRÜFKANDIDAT'));
 check(stimme==='ja'?a.sprache.startsWith('KANDIDAT'):stimme==='nein'?a.sprache.startsWith('TEXTWEG'):a.sprache.startsWith('LÜCKE'));
 check(a.freigabe.includes('Kein Modell automatisch'));combos++;
}
const base={geraet:'android',ram:'4bis7',platz:'ab4',offline:'ja',stimme:'unbekannt',browser:true};
for(const k of Object.keys(base)){assert.throws(()=>api.plan({...base,[k]:'fake'}));checks++}
check(api.lokaleStimmen(speech).length===1);check(!api.lokaleStimmen(null).length);check(api.browserKann());
doc.getElementById('pruefen').handlers.click();check(doc.getElementById('ergebnis').children.length===6);check(talks.length===0);
doc.getElementById('sprechprobe').handlers.click();check(talks.length===1&&talks[0].voice.localService===true);
talks[0].onend();check(doc.getElementById('sprechstatus').textContent.includes('Nur du'));
doc.getElementById('stop').handlers.click();check(cancels===1);
voices.splice(0,voices.length,{lang:'de-DE',localService:false});doc.getElementById('sprechprobe').handlers.click();check(talks.length===1);
check(html.includes("connect-src 'none'")&&!/\bfetch\s*\(|XMLHttpRequest|navigator\.getUserMedia|localStorage|sessionStorage|document\.cookie/.test(source));
console.log(combos+' Auswahlkombinationen; '+checks+'/'+checks+' Einzelprüfungen bestanden (DOM-Simulation, keine Gerätefreigabe).');
