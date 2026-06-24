let display = document.getElementById("display");
function append(value){

    if(
        display.value === "" &&
        ["+","-","*","/"].includes(value)
    ){
        return;
    }

    let lastChar = display.value.slice(-1);

    if(
        ["+","-","*","/"].includes(lastChar) &&
        ["+","-","*","/"].includes(value)
    ){
        display.value =
            display.value.slice(0,-1) + value;
    }

    else{
        display.value += value;
    }

}
function clearDisplay(){
    display.value = "";
}

function calculate(){

    try{
        display.value = eval(display.value);
    }

    catch{
        display.value = "Error";
    }

}
document.addEventListener("keydown", function(event){

    const key = event.key;

    if(
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ){
        append(key);
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        display.value = display.value.slice(0,-1);
    }

    if(key === "Escape"){
        clearDisplay();
    }

});
function percentage(){

    if(display.value !== ""){

        display.value = parseFloat(display.value) / 100;

    }

}
function toggleSign(){

    if(display.value.startsWith("-")){

        display.value = display.value.substring(1);

    }

    else{

        display.value = "-" + display.value;

    }

}
