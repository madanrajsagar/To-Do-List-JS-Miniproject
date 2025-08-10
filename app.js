let ul= document.querySelector("ul");
let inp= document.querySelector("input");
let btn= document.querySelector("button");

btn.addEventListener("click",function(){
    let item = document.createElement("li");
    let dbtn= document.createElement("button");
    dbtn.innerText="Delete";
    item.innerText=inp.value; 
    dbtn.classList.add("delete");
    item.appendChild(dbtn);
    ul.appendChild(item);
    inp.value="";
});



ul.addEventListener("click",function(event)
{
    console.log("button clicked");
    tbtn= event.target.parentElement;
    tbtn.remove();
})

// let dbtns= document.querySelectorAll(".delete");

// console.dir(dbtns);

// for(dbtn1 of dbtns)
// {
//     dbtn1.addEventListener("click",function(){
//         console.log("button deleted");
//         let per=dbtn1.parentElement;
//         per.remove();
//         console.log(per);
//     });
// }