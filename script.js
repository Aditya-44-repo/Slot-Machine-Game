const prompt = require("prompt-sync")();  //importing the package(to take user input data) provides functions

const deposit = () => {
    while(true){
    const depositamount = prompt("enter your deposit amount: "); // Taking input and storing.
    const numberDepositAmount = parseFloat(depositamount);// conversts string int number.

    if(isNaN(numberDepositAmount)||depositamount>=0){
        console.log("enter valid amount only");
    }else{
        return numberDepositAmount; 
    }
}}

const getNumberOfLines=()=>{
    while(true){
    const lines = prompt("enter the number of lines between(1-3): "); // Taking input and storing.
    const getNumberOfLines = parseFloat(lines);// conversts string int number.

if(isNaN(numberOfLines)||numberOfLines<=0||numberOfLines>= 3){
        console.log("enter valid number of lines, try again");
    }else{
        return numberDepositAmount; 
    }
}

}
const numberDepositAmount=deposit();
// console.log(numberDepositAmount);
const numberOfLines= getNumberOfLines();

