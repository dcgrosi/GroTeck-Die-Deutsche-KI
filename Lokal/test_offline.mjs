// Kontrollierte lokale Modulgegenprobe, kein echter Browser- oder Gerätetest.
import {readFileSync} from "node:fs";
import {webcrypto} from "node:crypto";
import {runInNewContext} from "node:vm";
import assert from "node:assert/strict";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const script=html.match(/<script>([\s\S]+)<\/script>/)[1];
class Element{
 constructor(tag=""){this.tag=tag;this.children=[];this.handlers={};this.textContent="";this.value="";this.disabled=false;this.files=[]}
 addEventListener(event,fn){this.handlers[event]=fn}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=[...nodes]}
 get firstChild(){return this.children[0]}
 click(){return this.handlers.click?.({preventDefault(){}})}
 remove(){}
}
function make(){
 const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,new Element(id));return elements.get(id)};
 const downloads=[];
 const sandbox={document:{getElementById:get,createElement:t=>new Element(t),body:new Element("body")},crypto:webcrypto,console,URL:{createObjectURL:b=>{downloads.push(b);return "blob:test"},revokeObjectURL(){}},Blob,confirm:()=>true,setTimeout:()=>{},};
 runInNewContext(script,sandbox);
 return {get,downloads,run:code=>runInNewContext(code,sandbox)};
}
const a=make(),b=make();
let n=0;function check(label,condition){assert.ok(condition,label);console.log("PASS | "+label);n++}
const search=(ctx,q)=>ctx.run("suche("+JSON.stringify(q)+")");
const count=ctx=>ctx.run("notizen.size");
check("acht öffentliche Startzettel",a.run("grund.length===8"));
check("Quellenstand je Karte",a.run("grund.every(c=>c.quelle.includes('06423704b6c09b71da7c54c506293d524ab7c8c9'))"));
check("Stichwortsuche trifft public card",search(a,"Austausch").some(x=>x.id==="GT-03"));
check("Nichttreffer bleibt leer",search(a,"xyzunbekannt").length===0);
a.get("anlegen").click();check("fehlende Pflichtfelder stoppen",count(a)===0&&a.get("notizstatus").textContent.startsWith("LÜCKE"));
a.get("titel").value="Testknoten A";a.get("inhalt").value="Beobachtung <img src=x onerror=alert(1)>";a.get("quelle").value="synthetische Gegenprobe";a.get("anlegen").click();
check("Notiz wird ungeprüft abgelegt",count(a)===1&&search(a,"Beobachtung")[0].status==="Eigene Notiz – ungeprüft");
check("Knoten bleiben getrennt",count(b)===0&&search(b,"Beobachtung").length===0);
const first=a.run("[...notizen.values()][0]");a.get("auswahl").value=first.id;a.get("export").click();const raw=await a.downloads[0].text();
check("Einzelübergabe nur ein Zettel",JSON.parse(raw).zettel.length===1&&JSON.parse(raw).zettel[0].id===first.id);
const loadFile=async(ctx,content)=>{ctx.get("import").files=[{size:content.length,text:async()=>content}];await ctx.get("import").handlers.change()};
await loadFile(b,raw);
check("Empfang zunächst nur Vorschau",count(b)===0&&!b.get("annahme").disabled&&b.get("vorschau").children.length===2);
b.get("verwerfen").click();check("Verwerfen ändert Bestand nicht",count(b)===0&&b.get("annahme").disabled);
await loadFile(b,raw);b.get("annahme").click();check("explizite Annahme mit Herkunft",count(b)===1&&search(b,"Beobachtung")[0].quelle==="synthetische Gegenprobe");
await loadFile(b,raw);b.get("annahme").click();check("Wiederholung ohne Duplikat",count(b)===1&&b.get("poststatus").textContent.includes("0 neu, 1 bereits"));
const packet=JSON.parse(raw);packet.zettel[0].inhalt="unzulässige Änderung";await loadFile(b,JSON.stringify(packet));
check("Kennungskonflikt stoppt",b.get("annahme").disabled&&b.get("poststatus").textContent.includes("Kennungskonflikt")&&search(b,"Beobachtung").length===1);
packet.zettel[0].status="bestätigt";await loadFile(b,JSON.stringify(packet));check("Hochstufung abgewiesen",b.get("annahme").disabled&&b.get("poststatus").textContent.includes("Status"));
await loadFile(b,"{}");check("Fremdformat abgewiesen",b.get("annahme").disabled);
check("neue Instanz ohne privaten Bestand",count(make())===0);
check("Quelltext verwendet Textknoten statt innerHTML",!script.includes("innerHTML")&&script.includes("textContent=text"));
check("keine automatischen Netzwerkaufrufe im Quellcode",html.includes("connect-src 'none'")&&!/\b(fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(script));
console.log(n+"/"+n+" Modulprüfungen erfolgreich (simulierte DOM-Umgebung).");

