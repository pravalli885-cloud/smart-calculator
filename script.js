/* ==========================================
   SMART CALCULATOR
   JavaScript
========================================== */

// ==========================
// Get Required Elements
// ==========================

const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn-calc");

// ==========================
// Variables
// ==========================

// First Number
let firstNumber = "";

// Second Number
let secondNumber = "";

// Current Operator
let operator = "";

// True when user starts entering second number
let isSecondNumber = false;

// ==========================
// Update Display
// ==========================

function updateDisplay(value){

    display.innerText = value;

}

// ==========================
// Clear Calculator
// ==========================

function clearCalculator(){

    firstNumber="";

    secondNumber="";

    operator="";

    isSecondNumber=false;

    updateDisplay("0");

}

// ==========================
// Add Number
// ==========================

function addNumber(number){

    // Entering First Number

    if(!isSecondNumber){

        firstNumber += number;

        updateDisplay(firstNumber);

    }

    // Entering Second Number

    else{

        secondNumber += number;

        updateDisplay(firstNumber+" "+operator+" "+secondNumber);

    }

}

// ==========================
// Add Decimal
// ==========================

function addDecimal(){

    // First Number

    if(!isSecondNumber){

        if(firstNumber.includes("."))

            return;

        if(firstNumber==="")

            firstNumber="0";

        firstNumber+=".";

        updateDisplay(firstNumber);

    }

    // Second Number

    else{

        if(secondNumber.includes("."))

            return;

        if(secondNumber==="")

            secondNumber="0";

        secondNumber+=".";

        updateDisplay(firstNumber+" "+operator+" "+secondNumber);

    }

}

// ==========================
// Choose Operator
// ==========================

function chooseOperator(op){

    // Do nothing if first number is empty
    if(firstNumber==="")
        return;

    // If second number already exists,
    // calculate first and continue
    if(secondNumber!==""){

        calculate();

    }

    operator = op;

    isSecondNumber = true;

    updateDisplay(firstNumber + " " + operator);

}

// ==========================
// Square Function
// ==========================

function squareNumber(){

    // Square First Number

    if(!isSecondNumber){

        if(firstNumber==="")

            return;

        let result=Number(firstNumber);

        result=result*result;

        firstNumber=result.toString();

        updateDisplay(firstNumber);

    }

    // Square Second Number

    else{

        if(secondNumber==="")

            return;

        let result=Number(secondNumber);

        result=result*result;

        secondNumber=result.toString();

        updateDisplay(firstNumber+" "+operator+" "+secondNumber);

    }

}
// ==========================
// Calculate Result
// ==========================

function calculate(){

    // If second number is missing
    if(firstNumber==="" || secondNumber==="")
        return;

    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);

    let result;

    // Addition
    if(operator==="+"){

        result = num1 + num2;

    }

    // Subtraction
    else if(operator==="-" ){

        result = num1 - num2;

    }

    // Multiplication
    else if(operator==="*"){

        result = num1 * num2;

    }

    // Division
    else if(operator==="/"){

        if(num2===0){

            updateDisplay("Cannot Divide by 0");

            firstNumber="";
            secondNumber="";
            operator="";
            isSecondNumber=false;

            return;
        }

        result = num1 / num2;

    }

    // Modulo
    else if(operator==="%"){

        result = num1 % num2;

    }

    // Save result as first number
firstNumber = result.toString();

// Reset second number
secondNumber = "";

// Reset operator
operator = "";

// Ready for next calculation
isSecondNumber = false;

// Show result
updateDisplay(firstNumber);

}

// ==========================
// Event Listeners
// ==========================

buttons.forEach(function(button){

    button.addEventListener("click",function(){

        let value = button.dataset.value;

        // AC

        if(value==="AC"){

            clearCalculator();

        }

        // Square

        else if(value==="square"){

            squareNumber();

        }

        // Decimal

        else if(value==="."){

            addDecimal();

        }

        // Equal

        else if(value==="="){

            calculate();

        }

        // Operators

        else if(

            value==="+" ||

            value==="-" ||

            value==="*" ||

            value==="/" ||

            value==="%"
        ){

            chooseOperator(value);

        }

        // Numbers

        else{

            addNumber(value);

        }

    });

});

// ==========================
// Initial Display
// ==========================

clearCalculator();