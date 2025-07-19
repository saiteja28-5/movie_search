function convert(){
    let m= document.getElementById("m");
    let centi_meter=m.value*100;
    let result="converted value:"+centi_meter+"cm";
    document.getElementById("out").innerText=result
}