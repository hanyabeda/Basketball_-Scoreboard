let homescore = document.getElementById("home-score");
let guestscore = document.getElementById("guest-score");
let home = 0;
let guest = 0;

function addhome(points) {
    home += points;
    homescore.textContent = home;
}

function addguest(points) {
    guest += points;
    guestscore.textContent = guest;
}

function newgame() {
    home = 0;
    guest = 0;
    homescore.textContent = 0;
    guestscore.textContent = 0;
}