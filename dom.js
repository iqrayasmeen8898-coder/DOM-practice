document.body.style.backgroundColor = 'red';
                           //  window
// console.log(window)
            //    document
// console.log(document)
console.log(document.body)
                   // take on google link
// location.href = 'https://www.google.com';

                        //  prompt
// let age = prompt("Enter your age")
// age=Number.parseInt(age);
// const candrive= age=>{
//     return age>=18?true:false
//     if(candrive(age)){
//         console.log("You can drive")
//     }
//     else{
//         console.log("You can't drive")
//     }   
// }
// console.log(document.body)


let heading = document.getElementById("heading");
console.log(heading);
// let headings = document . getElementsByClassName("heading-class");
// console.log(headings);
// console.dir(headings);
// console.log("hello!");
// alert("hello")
// console.log(document);
// // console.dir(document);
// console.log(document.body);
// // console.dir(document.body);
//    change 1st child node color
console.log(document.body.childNodes[1].InnerText="hello");
    //  change background color pink
document.body.style.backgroundColor="pink";
        //    access heading using id
// let heading=(document .getElementById("heading"));
// console.dir(heading);
// access headings collection  using classname or Elements
// let headings=(document .getElementsByClassName("heading-class"));
// console.dir(headings);
            //    Access paragraph
// let paras=document.querySelector("p");
// console.dir(paras);
            // return 1st heading
let elements=document.querySelector(".heading-class");
console.dir(elements);
    //    access all headings
let AllEle=document.querySelectorAll(".heading-class");
console.dir(AllEle);
// let element=document.querySelector("#btn");
// console.dir(element);
// console.log(document.body.firstChild);
// document.querySelector("div");
// let div=document.querySelector("div");
// console.dir(div);
// let heading=div.querySelector("h1");
// console.dir(heading);
let div=document.querySelectorAll(".box");
console.dir(div);
let idx=1;
for (div of divs){
    div.innerText=`unique value${idx}`;
    idx++;
    // console.dir(div.innerText);
}
// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";