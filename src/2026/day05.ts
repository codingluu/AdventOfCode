import { readWords } from "../utils.ts"

const inputs = readWords("inputs/inputs05.txt");

// const inputs = readWords("inputs/inputs05_demo.txt");

function pushButton(num: number, button: string): number{
    if(button.length == 3){
        const result: number = num * 10 + parseInt(button[1]);
        if(result <= 9999) return result;
    } 
    else if(button[1] == "*"){
        const result: number = num * parseInt(button[2]);
        if(result <= 9999) return result;
    } 
    else if(button[1] == "/"){
        const result: number = Math.floor(num / parseInt(button[2]));
        if(result <= 9999) return result;
    } 
    else if(button[2] == "-"){
        const result: number = parseInt(num.toString().replace(new RegExp(button[1], "g"), button[4]));
        if(result <= 9999) return result;
    } 
    else if(button.startsWith("[oct]")){
        const result: number = parseInt(num.toString(8));
        if(result <= 9999) return result;
    } 
    else if(button.startsWith("[bksp]")){
        const result: number = Math.floor(num / 10);
        if(result <= 9999) return result;
    } 
    else {
        console.log("unknown Button: ", button)
        return 0;
    }
    return 0;
}

const numbers: number[] = [];

for (const button1 of inputs){
    for(const button2 of inputs){
        for(const button3 of inputs){
            const num = pushButton(pushButton(pushButton(0, button1), button2), button3);
            if(!numbers.includes(num)) numbers.push(num);
        }
    }
}

const bigNumbers: number[] = [];
const queue: number[] = [0];

while(queue.length > 0){
    const num: number = queue.shift()!;
    if(bigNumbers.includes(num)) continue;
    else bigNumbers.push(num);
    for(const button of inputs){
        const num2: number = pushButton(num, button);
        if(num2 < 10000) queue.push(num2);
    }
}


function compareNumbers(a: number, b: number): number {
  return a - b;
}

const sortedNumbers = numbers.map(Number).sort(compareNumbers)
const sortedBigNumbers = bigNumbers.map(Number).sort(compareNumbers)

console.log(sortedNumbers, "Länge: ", numbers.length);

// console.log("Nach 3 Buttons: ", numbers.reduce((a, x) => a + x)); // Part 1: 26802
console.log("Max: ", bigNumbers.reduce((a, x) => a + x)); // Part 2: 

// console.log(pushButton(pushButton(pushButton(0, "[1->9]"), "[oct]"), "[9]"));
// console.log(pushButton(9, "[5]"));
// console.log(pushButton(9, "[*2]"));
// console.log(pushButton(90, "[/2]"));
// console.log(pushButton(90, "[9->4]"));

// 26893 ist falsch