document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("profileForm");if(!form)return;
 const ids=["age","sex","height","weight","targetWeight","activity","goal","disclaimerCheck"];
 form.addEventListener("submit",e=>{
  e.preventDefault();e.stopPropagation();let valid=true;
  ids.forEach(id=>{const el=document.getElementById(id);const ok=el.type==="checkbox"?el.checked:el.checkValidity();el.classList.toggle("is-invalid",!ok);if(!ok)valid=false;});
  const age=+document.getElementById("age").value,height=+document.getElementById("height").value,weight=+document.getElementById("weight").value,target=+document.getElementById("targetWeight").value;
  const goal=document.getElementById("goal").value,sex=document.getElementById("sex").value;
  const targetField=document.getElementById("targetWeight");
  if(valid&&((goal==="lose"&&target>=weight)||(goal==="gain"&&target<=weight))){targetField.classList.add("is-invalid");targetField.setCustomValidity("Target weight does not match selected goal.");valid=false;}else targetField.setCustomValidity("");
  if(!valid){form.classList.add("was-validated");showToast("Please check the highlighted fields.");return;}
  const activity=+document.getElementById("activity").value,bmi=weight/((height/100)**2);
  const bmr=10*weight+6.25*height-5*age+(sex==="male"?5:-161),maintenance=bmr*activity;
  const calories=Math.round(Math.max(1200,maintenance+(goal==="lose"?-300:goal==="gain"?200:0))/50)*50;
  let label=bmi<18.5?"Below usual range":bmi<25?"Within the usual range":bmi<30?"Above usual range":"Higher range";
  document.getElementById("bmiValue").textContent=bmi.toFixed(1);document.getElementById("bmiLabel").textContent=label;
  document.getElementById("calorieValue").textContent=calories.toLocaleString();document.getElementById("differenceValue").textContent=Math.abs(weight-target).toFixed(1)+" kg";
  const goalName={lose:"gradual weight loss",maintain:"weight maintenance",gain:"gradual weight gain"}[goal];
  document.getElementById("planMessage").textContent=`Your estimated maintenance energy is about ${Math.round(maintenance).toLocaleString()} kcal per day. Your selected goal is ${goalName}. This is a general estimate, not a prescribed target.`;
  document.getElementById("planResults").classList.remove("d-none");
  showSuggestions(goal,document.getElementById("diet").value,document.getElementById("cuisine").value,calories); // from plan-suggestions.js
 
  try{localStorage.setItem("nutriplanProfile",JSON.stringify({age,sex,height,weight,target,activity,goal,calories,bmi:+bmi.toFixed(1)}));}catch(err){}
  document.getElementById("planResults").scrollIntoView({behavior:"smooth",block:"center"});showToast("Your nutrition estimate is ready!");
 });
 ids.forEach(id=>{const el=document.getElementById(id);el.addEventListener("input",()=>{el.classList.remove("is-invalid");if(id==="targetWeight")el.setCustomValidity("");});el.addEventListener("change",()=>el.classList.remove("is-invalid"));});
});