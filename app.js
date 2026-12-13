const $=id=>document.getElementById(id);
const today=new Date();
$("greeting-date").textContent=today.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
$("today-label").textContent=today.toLocaleDateString(undefined,{month:"long",year:"numeric"}).toUpperCase();
const quotes=["Small steps still move you forward.","You don't need a perfect day to make progress.","Give your attention to what matters.","Start where you are. Use what you have.","Make space for the things that make you feel alive."];
$("daily-quote").textContent=quotes[today.getDate()%quotes.length];
const defaults=[{id:1,title:"Plan my priorities",time:"Morning",done:false},{id:2,title:"Take a little time for myself",time:"Afternoon",done:false},{id:3,title:"Reset my space",time:"Evening",done:false}];
let tasks=JSON.parse(localStorage.getItem("daylo-tasks")||"null")||defaults;
let habits=JSON.parse(localStorage.getItem("daylo-habits")||"null")||[{name:"Drink water",emoji:"💧"},{name:"Read a little",emoji:"📖"},{name:"Move my body",emoji:"🌿"},{name:"Get enough rest",emoji:"🌙"}];
let checked=JSON.parse(localStorage.getItem("daylo-checked")||"{}");
function save(){localStorage.setItem("daylo-tasks",JSON.stringify(tasks));localStorage.setItem("daylo-habits",JSON.stringify(habits));localStorage.setItem("daylo-checked",JSON.stringify(checked))}
function render(){
 const done=tasks.filter(t=>t.done).length,pct=tasks.length?Math.round(done/tasks.length*100):0;
 $("progress-number").textContent=pct+"%";$("progress-fill").style.width=pct+"%";
 $("progress-count").textContent=`${done} of ${tasks.length} tasks complete`;
 $("progress-title").textContent=pct===100&&tasks.length?"Look at you. Day well done.":pct>0?"You're making progress.":"You're getting there.";
 $("task-list").innerHTML=tasks.map(t=>`<div class="task ${t.done?"done":""}"><button class="check" data-check="${t.id}" aria-label="Complete task">${t.done?"✓":""}</button><div class="task-copy"><div class="task-name">${escapeHTML(t.title)}</div><div class="task-time">${escapeHTML(t.time)}</div></div><button class="delete" data-delete="${t.id}" aria-label="Delete task">×</button></div>`).join("");
 $("empty-state").classList.toggle("hidden",tasks.length>0);
 $("habit-grid").innerHTML=habits.map((h,i)=>`<button class="habit ${checked[i]?"checked":""}" data-habit="${i}"><span class="emoji">${h.emoji}</span><strong>${h.name}</strong><small>${checked[i]?"Completed today ✓":"Tap when completed"}</small></button>`).join("");
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("task-list").addEventListener("click",e=>{const c=e.target.closest("[data-check]"),d=e.target.closest("[data-delete]");if(c){const t=tasks.find(x=>x.id==c.dataset.check);t.done=!t.done;save();render()}if(d){tasks=tasks.filter(x=>x.id!=d.dataset.delete);save();render()}});
$("habit-grid").addEventListener("click",e=>{const b=e.target.closest("[data-habit]");if(!b)return;const i=b.dataset.habit;checked[i]=!checked[i];save();render()});
function openModal(){$("task-modal").classList.remove("hidden");$("task-input").focus()}
function closeModal(){$("task-modal").classList.add("hidden");$("task-input").value=""}
$("add-open").onclick=openModal;$("nav-add").onclick=openModal;$("modal-close").onclick=closeModal;
$("task-modal").addEventListener("click",e=>{if(e.target===$("task-modal"))closeModal()});
$("task-save").onclick=()=>{const title=$("task-input").value.trim();if(!title){$("task-input").focus();return}tasks.push({id:Date.now(),title,time:$("task-time").value,done:false});save();render();closeModal();const toast=$("toast");toast.textContent="Added to your day ✦";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1600)};
$("profile-btn").onclick=()=>alert("DAYLO keeps your tasks and habits on this iPhone. Your data stays in this browser.");
document.querySelectorAll(".nav-item[data-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");const tab=b.dataset.tab;if(tab==="planner")document.querySelector(".section").scrollIntoView({behavior:"smooth"});else if(tab==="habits")document.querySelector(".habits").scrollIntoView({behavior:"smooth"});else if(tab==="you")alert("Your DAYLO profile. Personal settings are coming soon.");else window.scrollTo({top:0,behavior:"smooth"})});
render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));