const CATS=[
{name:"⭐ Hamari Apps — IUH Studio",color:"#f6d365",apps:[
["Mail Agent","https://iuhtravel.github.io/iuh-agent/","#b8860b",1],
["PicMilao","https://iuhtravel.github.io/picmilao/","#059669",1],
["IUH Pictures","https://iuhtravel.github.io/iuh-pictures/","#7c3aed",1],
["MP3 Grabber","https://iuh-mp3-grabber.dockhosting.cloud/","#d97706",1],
["IUH Travel","https://iuhtravel.github.io/","#0284c7",1],
["IUH Marketing","https://iuh-marketing.netlify.app","#111827",1]]},
{name:"💬 Social Apps",color:"#25d366",apps:[
["WhatsApp","https://web.whatsapp.com","#25d366"],
["Facebook","https://www.facebook.com","#1877f2"],
["Instagram","https://www.instagram.com","#e1306c"],
["LinkedIn","https://www.linkedin.com","#0a66c2"],
["YouTube","https://www.youtube.com","#ff0000"],
["TikTok","https://www.tiktok.com","#111111"],
["X","https://x.com","#000000"],
["Telegram","https://web.telegram.org","#229ed9"],
["Pinterest","https://www.pinterest.com","#e60023"],
["Business Suite","https://business.facebook.com","#1877f2"]]},
{name:"🎬 Editing & Design",color:"#a855f7",apps:[
["Canva","https://www.canva.com","#00c4cc"],
["CapCut","https://www.capcut.com","#111111"],
["InShot","https://inshot.com","#ff5a5f"],
["CapCut Web","https://www.capcut.com/editor","#374151"],
["Canva Web","https://www.canva.com/create/","#7d2ae8"],
["remove.bg","https://www.remove.bg","#5b21b6"]]},
{name:"🤖 AI Tools",color:"#38bdf8",apps:[
["ChatGPT","https://chatgpt.com","#10a37f"],
["Gemini","https://gemini.google.com","#4285f4"],
["Flow","https://labs.google/fx/tools/flow","#9333ea"],
["Google AI Studio","https://aistudio.google.com","#1a73e8"],
["Meta AI","https://www.meta.ai","#0082fb"],
["ElevenLabs","https://elevenlabs.io","#111111"],
["Leonardo","https://leonardo.ai","#7c3aed"],
["Runway","https://runwayml.com","#16a34a"],
["Kling","https://klingai.com","#f97316"],
["Higgsfield","https://higgsfield.ai","#db2777"],
["Suno","https://suno.com","#111827"],
["Udio","https://www.udio.com","#6d28d9"]]},
{name:"💼 Kaam & Freelance",color:"#f59e0b",apps:[
["Fiverr","https://www.fiverr.com","#1dbf73"],
["Upwork","https://www.upwork.com","#14a800"],
["Freelancer","https://www.freelancer.com","#29b2fe"],
["Indeed","https://www.indeed.com","#2557a7"],
["GitHub","https://github.com","#24292e"],
["Netlify","https://app.netlify.com","#00ad9f"],
["Hostinger","https://www.hostinger.com","#673de6"],
["TeraBox","https://www.terabox.com","#2563eb"]]},
{name:"💰 Paisay & Bank",color:"#22c55e",apps:[
["Payoneer","https://myaccount.payoneer.com","#ff4800"],
["NayaPay","https://nayapay.com","#00a651"],
["Meezan","https://www.meezanbank.com","#006341"],
["RedotPay","https://www.redotpay.com","#e11d48"]]},
{name:"📁 Google & Rozana",color:"#facc15",apps:[
["Gmail","https://mail.google.com","#ea4335"],
["Drive","https://drive.google.com","#34a853"],
["Photos","https://photos.google.com","#fbbc04"],
["Maps","https://maps.google.com","#34a853"],
["Translate","https://translate.google.com","#4285f4"],
["Meet","https://meet.google.com","#00832d"],
["Play Store","https://play.google.com/store","#01875f"],
["Notion","https://www.notion.so","#111111"],
["Trello","https://trello.com","#0079bf"],
["Zoom","https://zoom.us","#2d8cff"]]}
];
const $=id=>document.getElementById(id);
async function hash(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("iuh-hub:"+t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function showApp(){$("lockScreen").classList.add("hidden");$("app").classList.remove("hidden");render("")}
function setupLock(){
 const saved=localStorage.getItem("iuh_hub_pw");
 if(sessionStorage.getItem("iuh_hub_unlocked")==="1"&&saved){showApp();return}
 if(!saved){$("pw2").classList.remove("hidden");$("lockBtn").textContent="Password Set Karo";$("lockMsg").textContent="Pehli dafa password set karein (kam se kam 4 harf)."}
 $("lockBtn").onclick=async()=>{
  const p=$("pw1").value;
  if(!saved){
   if(p.length<4){$("lockMsg").textContent="Password kam se kam 4 harf ka ho.";return}
   if(p!==$("pw2").value){$("lockMsg").textContent="Dono password aik jaisay nahi hain.";return}
   localStorage.setItem("iuh_hub_pw",await hash(p));sessionStorage.setItem("iuh_hub_unlocked","1");showApp();
  }else{
   if(await hash(p)===saved){sessionStorage.setItem("iuh_hub_unlocked","1");showApp()}
   else $("lockMsg").textContent="Ghalat password hai.";
  }
 };
 $("pw1").addEventListener("keydown",e=>{if(e.key==="Enter")$("lockBtn").click()});
}
function render(q){
 q=q.trim().toLowerCase();let total=0;const main=$("cats");main.innerHTML="";
 CATS.forEach(cat=>{
  const apps=cat.apps.filter(a=>!q||a[0].toLowerCase().includes(q));
  if(!apps.length)return;total+=apps.length;
  const sec=document.createElement("section");sec.className="cat";
  sec.innerHTML=`<h2 style="background:${cat.color}">${cat.name}</h2>`;
  const grid=document.createElement("div");grid.className="grid";
  apps.forEach(a=>{
   const b=document.createElement("a");b.className="app-btn";b.href=a[1];
   b.innerHTML=`<span class="ic" style="background:${a[2]}">${a[0].replace(/[^A-Za-z]/g,"").slice(0,2).toUpperCase()}</span><span>${a[0]}</span>`;
   if(a[3]){b.onclick=e=>{e.preventDefault();openViewer(a[0],a[1])}}
   else{b.target="_blank";b.rel="noopener"}
   grid.appendChild(b);
  });
  sec.appendChild(grid);main.appendChild(sec);
 });
 $("count").textContent=total+" apps";
 if(!total)main.innerHTML="<p style='text-align:center'>Koi app nahi mili.</p>";
}
function openViewer(title,url){
 $("viewerTitle").textContent=title;$("viewerOpen").href=url;
 $("viewerFrame").src=url;$("viewer").classList.remove("hidden");
}
$("viewerClose").onclick=()=>{$("viewer").classList.add("hidden");$("viewerFrame").src="about:blank"};
$("search").addEventListener("input",e=>render(e.target.value));
$("lockNow").onclick=()=>{sessionStorage.removeItem("iuh_hub_unlocked");location.reload()};
let deferred=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;$("installBtn").classList.remove("hidden")});
$("installBtn").onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$("installBtn").classList.add("hidden")}else alert("Browser menu se 'Add to Home Screen' dabayein.")};
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
setupLock();
