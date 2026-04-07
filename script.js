let game;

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
    
}
randomgame();
switch (game) {
    case 0:
        window.alert("You got a surprise quiz!");
        break;
       
case 1:
 window.alert("You got a number guesser!");
break;

case 2:
 window.alert("You got a counter!");
break;

case 3:
 window.alert("Clicker Game! :D Redirecting...");
 window.location.href = "";

break;

case 4:
 window.alert("Custom Game! :D Redirecting...");
break;
    
}
 window.location.href= minigames[randomhtml];