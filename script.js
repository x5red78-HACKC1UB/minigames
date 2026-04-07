const minigames =[
"minigames/quiz.html",
"minigames/numberguesser.html",
"minigames/counter.html",
"minigames/custom.html",
"minigames/clicker.html"
];
function randomgame() {
    const randomhtml= Math.floor(Math.random() * minigames.length);
    window.location.href= minigames[randomhtml];
}
randomgame();