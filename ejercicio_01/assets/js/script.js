const divhi= document.getElementById("div-hi");
const divhiqs= document.querySelector("#div-hi");
const div= document.getElementsByTagName("div");
const divqs= document.querySelector("div");

/*
console.log(divhi);
console.log(divhiqs);
console.log(div);
console.log(divqs);

*/

const divClass= document.getElementsByClassName("div-class");
const divClass_sq= document.querySelectorAll(".div-class");
const divClass_sq_single= document.querySelector(".div-class");

console.log("divClass_sq_single","-----");
console.log(divClass_sq_single);

console.log("divClass_sq","-----");

for (const element of divClass) {
    console.log(element);
    
}
console.log("divClass_sq","-----");

for (const element of divClass_sq) {
    console.log(element);
}


