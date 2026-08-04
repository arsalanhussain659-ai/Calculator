let display = document.getElementById("display");

function append(value){
    // Clear error state when user starts typing after error
    if(display.value === "Error"){
        display.value = "";
    }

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
        // Prevent multiple decimals in a number
        if(value === "."){
            // Extract the current number being entered
            const currentNumber = display.value.split(/[\+\-\*\/]/).pop();
            if(currentNumber.includes(".")){
                return; // Don't add another decimal
            }
        }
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

    // Add keyboard support for percentage and sign toggle
    if(key === "%"){
        percentage();
    }

    // Handle +/- key (often represented as '_' or Shift+-)
    if(key === "_" || (event.shiftKey && key === "-")){
        toggleSign();
    }

});

function percentage(){

    if(display.value !== "" && display.value !== "Error"){
        // Only apply if not ending with an operator
        if(display.value.search(/[\+\-\*\/]$/) === -1){
            // Split by operators and get last number
            const parts = display.value.split(/[\+\-\*\/]/);
            const lastNumber = parts[parts.length - 1];

            if(lastNumber !== ""){
                const percentageValue = parseFloat(lastNumber) / 100;
                // Replace last number with its percentage
                display.value = display.value.substring(0, display.value.lastIndexOf(lastNumber)) + percentageValue;
            }
        }
    }

}

function toggleSign(){

    if(display.value !== "" && display.value !== "Error"){
        // Only toggle if not ending with operator
        if(display.value.search(/[\+\-\*\/]$/) === -1){
            // Split by operators and get last number
            const parts = display.value.split(/[\+\-\*\/]/);
            const lastNumber = parts[parts.length - 1];
            const expressionWithoutLast = display.value.substring(0, display.value.lastIndexOf(lastNumber));

            if(lastNumber !== ""){
                let toggledNumber;
                if(lastNumber.startsWith("-")){
                    toggledNumber = lastNumber.substring(1);
                } else {
                    toggledNumber = "-" + lastNumber;
                }
                display.value = expressionWithoutLast + toggledNumber;
            }
        }
    }

}