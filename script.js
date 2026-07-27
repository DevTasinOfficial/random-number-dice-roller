const mybtn = document.getElementById("myBtn");
const result = document.getElementById("result");

mybtn.onclick = () => {
    let min = 1;
    let max = 20;
    let randomNumber = Math.floor(Math.random() * (max - min) ) ;
    result.textContent = randomNumber;
}

const rollBtn = document.getElementById('rollBtn');
const myLabel1 = document.getElementById('myLabel1');
const myLabel2 = document.getElementById('myLabel2');
const myLabel3 = document.getElementById('myLabel3');
const diceResult = document.getElementById('diceResult');
const min = 1;
const max = 6;
let randomNum1;
let randomNum2;
let randomNum3;


rollBtn.onclick = () =>{
    randomNum1 = Math.floor(Math.random() * max) + min;
    randomNum2 = Math.floor(Math.random() * max) + min;
    randomNum3 = Math.floor(Math.random() * max) + min;
    myLabel1.innerHTML = randomNum1;
    myLabel2.innerHTML = randomNum2;
    myLabel3.innerHTML = randomNum3;
}