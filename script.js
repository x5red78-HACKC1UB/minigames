let game;
let answer;
let integer1=Math.floor((Math.random()*12));
let integer2=Math.floor((Math.random()*12));
let randomnumber=Math.floor(Math.random() * 10)+1
let answer2;

const minigames =[
"minigames/quiz.html",
"minigames/numberguesser.html",
"minigames/counter.html",
"minigames/custom.html",
"minigames/clicker.html"
];
function randomgame() {
    const randomhtml= Math.floor(Math.random() * minigames.length);
    game=randomhtml;
    window.location.href= minigames[randomhtml];
    console.log(randomhtml);
}
randomgame();
switch (game) {
    case 0:
        window.alert("You got a surprise quiz!");
        window.location.href=minigames[0];
        answer = window.prompt(`What is ${integer1} x ${integer2}`);
        answer=Number(answer)
        console.log(typeof"answer")
        if (answer === integer1 * integer2) {
            window.alert("Correct");
        } else {
             window.alert("Incorrect");
        }
        break;
       
case 1:
 window.alert("You got a number guesser!");
 answer2=window.prompt("Pick a number!  (between 1-10)");
 answer2=Number(answer2);
 if (answer2===randomnumber) {
    window.alert("Impressive!");
 } else {
    window.alert("Wrong!");
 }
console.log(randomnumber)
break;

case 2:
 window.alert("You got a counter!");
 
break;

case 3:
 window.alert("Clicker Game! :D Redirecting...");
 window.location.href = "https://x5red78-hackc1ub.github.io/money-cliker/";

break;

case 4:
 window.alert("Custom Game! :D Redirecting...");
  window.location.href = "https://x5red78-hackc1ub.github.io/Fruit-battle-/";
break;
    
}
