//document.getElementById("heading1").innerHTML="DOM IS AWESOME";
//let p=document.getElementById("para1");
//p.innerHTML="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbig Para."


function addrow(){
    let table=document.getElementById("table1")
    let newrow=table.insertRow()
    let cell1=newrow.insertCell(0)
    let cell2=newrow.insertCell(1)
    let cell3=newrow.insertCell(2)
    cell1.innerHTML="004"
    cell2.innerHTML="rama krishna"
    cell3.innerHTML="19"
}
addrow()
console.log(document)
