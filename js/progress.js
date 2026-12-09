document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("weightForm");if(!form)return;
 const dateEl=document.getElementById("entryDate"),weightEl=document.getElementById("entryWeight"),history=document.getElementById("weightHistory");
 dateEl.value=new Date().toISOString().slice(0,10);let entries=[];
 try{const saved=JSON.parse(localStorage.getItem("nutriplanWeights")||"[]");if(Array.isArray(saved))entries=saved;}catch(e){}
 let chart=null;
 function render(){
  entries.sort((a,b)=>a.date.localeCompare(b.date));
  const latest=entries[entries.length-1],first=entries[0];
  document.getElementById("latestWeight").textContent=latest?Number(latest.weight).toFixed(1):"—";
  const change=latest&&first?Number(latest.weight)-Number(first.weight):null;
  document.getElementById("weightChange").textContent=change===null?"—":(change>0?"+":"")+change.toFixed(1);
  history.replaceChildren();[...entries].reverse().forEach(item=>{
   const row=document.createElement("div");row.className="weight-entry";
   const d=document.createElement("span"),right=document.createElement("span"),w=document.createElement("strong"),del=document.createElement("button");
   d.textContent=new Date(item.date+"T12:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
   right.className="d-inline-flex align-items-center gap-2";
   w.textContent=Number(item.weight).toFixed(1)+" kg";
   del.type="button";del.className="btn btn-sm btn-outline-danger py-0 px-2";del.textContent="×";
   del.addEventListener("click",()=>{entries=entries.filter(x=>x.date!==item.date);try{localStorage.setItem("nutriplanWeights",JSON.stringify(entries));}catch(e){}render();showToast("Weight entry deleted.");});
   right.append(w,del);row.append(d,right);history.append(row);
  });
  const emptyEl=document.getElementById("chartEmpty");
emptyEl.classList.toggle("d-none",entries.length>0);
if(chart)chart.destroy();
if(typeof Chart==="undefined"){emptyEl.textContent="Chart unavailable offline — your weight entries are still saved below.";emptyEl.classList.remove("d-none");}
else if(entries.length){chart=new Chart(document.getElementById("weightChart"),{type:"line",data:{labels:entries.map(x=>new Date(x.date+"T12:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short"})),datasets:[{label:"Weight (kg)",data:entries.map(x=>Number(x.weight)),borderColor:"#247a50",backgroundColor:"rgba(36,122,80,.12)",fill:true,tension:.3}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:false}}}});}
}
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.checkValidity()){form.classList.add("was-validated");return;}
  const entry={date:dateEl.value,weight:Number(weightEl.value)};const existing=entries.findIndex(x=>x.date===entry.date);if(existing>=0)entries[existing]=entry;else entries.push(entry);
  try{localStorage.setItem("nutriplanWeights",JSON.stringify(entries));}catch(e){}render();weightEl.value="";form.classList.remove("was-validated");showToast("Weight update saved.");});
 document.getElementById("clearWeights").addEventListener("click",()=>{entries=[];try{localStorage.removeItem("nutriplanWeights");}catch(e){}render();showToast("Weight history cleared.");});render();
});

