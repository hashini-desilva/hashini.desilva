document.getElementById("myInput").addEventListener('keyup',function(){
    document.getElementById("output").innerHTML= this.value;

});
//This refers to the element that recieves the event 
//in this case.its the input
//Therefore,when the event is triggered by the input , the output paragraph's value
//is changed to the input's value
document.getElementById("box")
.addEventListener("mouseover",function(){
    this.style.background="pink";
});
document.getElementById("box")
.addEventListener("mouseout",function(){
    this.style.background="blue";
});
document.getElementById("heart")
.addEventListener("dblclick",function(){
    this.textContent="❤️"
});

//that makes it zoom in and out when hovered
//ans go back to normal when mouse out
document.getElementById("text")
.addEventListener("dblclick",function(){
    this.style.color="red";
    this.style.backgroundColor="blue";
});
//selecting inputs by key TAB
document.getElementById("email")
.addEventListener("focus",function(){
    this.style.border="2px solid blue";
    //make the user know which input is priority 
});


document.getElementById("email")
.addEventListener("blur",function(){
    this.style.border="4px solid grey";
    //can be used to say input is optional or that it needs to be filled
});

