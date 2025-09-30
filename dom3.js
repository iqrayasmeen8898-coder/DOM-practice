let newBtn=document.createElement("button");
newBtn.innerText="Click";
// document.body.appendChild(newBtn);  
console.log(newBtn);
// let div=document.querySelector("div");
// div.append(newBtn);
// let div=document.querySelector("body").prepend(newBtn);
// div.prepend(newBtn);
let div=document.querySelector("div");
div.before(newBtn);
// let div=document.querySelector("div");
// div.after(newBtn);
// let para=document.querySelector("p");
// para.remove();

let newHeading=document.createElement("h1");
newHeading .innerText="<h1>Iam a new</h1>";
console.log(newHeading);
