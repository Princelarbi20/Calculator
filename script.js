const btn = document.querySelectorAll("button");
const display=document.getElementById("display")
const clearScreen=document.getElementById("clear")

function appdendDisplay(input){
    display.value+=input
}

clearScreen.addEventListener("click",function(){
    display.value=""
})

function calculateFun(){
    try{
        display.value=eval(display.value)
    }
    
    catch(error){
        display.value="Error"
        return
    }
    
}
