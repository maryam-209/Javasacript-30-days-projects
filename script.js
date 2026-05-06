let count=0;
const countDisplay=document.getElementById('count');
document.getElementById('inc').addEventListener('click',()=>{
count++;
updateDisplay();

});
document.getElementById('dec').addEventListener('click',()=>{
count--;
updateDisplay();

});
document.getElementById('reset').addEventListener('click',()=>{
count=0;
updateDisplay();

});
function updateDisplay(){
    countDisplay.textContent=count;
if(count>0){
    countDisplay.style.color="green";
}else if(count<0){
countDisplay.style.color="red";
}else{
    countDisplay.style.color="#333";
}



}