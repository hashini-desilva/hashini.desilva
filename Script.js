alert("Hello world"); //alert box
 console.log("Hello world");
 let name="Hashini";
let age=18;
 console.log(name);
 console.log("Age is" + age);


 function sayHello(){
     alert("Hello")
 }

/* create a function that adds 2 numbers together and displays the result in a alert box when button is clicked  */
 let number1 = 10;
let number2 = 11;
function sayHello(){    alert(number1 + number2)

 }
 let msg=document.getElementById("msg");

 function changeText(){
     msg.innerText = "Text is changed";
 }
//  function
//  console.log(msg);
let price= document.getElementById("price")
function discount(){
    price.innerText = "Rs.1000"

}
console.log(msg);
let h1=document.grtElementById("h1");
function change(){
    h1.style.padding="500";
    h1.style.justifyContent
    h1.style.scale50px
}
function setDarkTheme(){
    document.documentElement.style.setProperty('--bg-color','black');
    document.documentElement.style.setProperty('--text-color','white');


}
function setLightTheme(){
    document.documentElement.style.setProperty('--bg-color','white');
    document.documentElement.style.setProperty('--text-color','black');


}



