$(function(){
 const $form=$("#foodForm"),$list=$("#foodList");if(!$form.length||!$list.length)return;
 const $name=$("#foodName"),$cal=$("#foodCalories"),$type=$("#foodType");
 let foods=[];try{const saved=JSON.parse(localStorage.getItem("nutriplanFoodLog")||"[]");if(Array.isArray(saved))foods=saved;}catch(e){}
 function save(){try{localStorage.setItem("nutriplanFoodLog",JSON.stringify(foods));}catch(e){}}
 function render(){
  $list.empty();const total=foods.reduce((s,f)=>s+Number(f.calories),0);$("#totalCalories").text(total.toLocaleString());
  const pct=Math.min(total/2000*100,100);$("#calorieProgress").css("width",pct+"%").attr("aria-valuenow",Math.round(pct));$("#progressText").text(Math.round(pct)+"% of a 2,000 kcal reference");
  $("#clearFoods").toggleClass("d-none",!foods.length);
  if(!foods.length){$list.append($("<div>",{class:"empty-state",text:"🍽️ Your food diary is empty. Add your first food to get started."}));return;}
  $.each(foods,function(_,food){
   const $info=$("<div>").append($("<strong>",{text:food.name}),$("<small>",{text:food.type}));
   const $remove=$("<button>",{type:"button",class:"remove-food",text:"×","aria-label":"Remove "+food.name}).on("click",function(){foods=foods.filter(x=>x.id!==food.id);save();render();showToast("Food removed.");});
   const $right=$("<div>",{class:"food-row-right"}).append($("<span>",{text:Number(food.calories).toLocaleString()+" kcal"}),$remove);
   $list.append($("<div>",{class:"food-row"}).append($info,$right));
  });
 }
 $form.on("submit",function(e){e.preventDefault();if(!this.checkValidity()){$(this).addClass("was-validated");return;}
  foods.push({id:Date.now()+"-"+Math.random(),name:$name.val().trim(),calories:+$cal.val(),type:$type.val()});save();render();this.reset();$(this).removeClass("was-validated");showToast("Food added to your diary.");});
 $("#clearFoods").on("click",function(){foods=[];save();render();showToast("Food diary cleared.");});render();
});
