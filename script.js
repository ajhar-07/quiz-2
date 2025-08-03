const btn=document.getElementById('btn');
const num1=document.getElementById('num1');
const num2=document.getElementById('num2');
const input=document.getElementById('input');
const score=document.getElementById('score');
const qstn_no=document.getElementById('qstn_no');
let count=0
let qstn_count=0
let sum1=num1.innerText=Math.floor(Math.random()*10);
let sum2=num2.innerText=Math.floor(Math.random()*10);

let multiply=sum1*sum2
multiply=Number(multiply)
console.log(multiply,typeof(multiply));

btn.addEventListener('click',()=>{
    let val=input.value
    val=val.trim()
    val=Number(val)
    if (val==="") {
        alert("please ans the question")
    }

    else if(val===multiply){
      count++
      console.log(count);
      
      score.innerHTML=count
      sum1=num1.innerText=Math.floor(Math.random()*10);
      sum2=num2.innerText=Math.floor(Math.random()*10)
      multiply=sum1*sum2
     
    }
    qstn_count++
    qstn_no.innerHTML=qstn_count
 sum1=num1.innerText=Math.floor(Math.random()*10);
 sum2=num2.innerText=Math.floor(Math.random()*10);
 multiply=sum1*sum2
 input.value=''

})

