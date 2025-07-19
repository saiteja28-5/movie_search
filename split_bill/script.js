

function split(){
    let total=document.getElementById("amount");
    let people=document.getElementById("people");
    let amount=total.value/people.value.toFixed(2);
    let result="Each person should give: "+amount;
    document.getElementById("head").innerText=result;
     
     document.getElementById("replace").style.display="none";
     document.getElementById("head").fontSize="24px";
     total.value="";
     people.value="";
   
}
    