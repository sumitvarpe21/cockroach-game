let box = document.getElementById("box");
let score = document.getElementById("score");
let count = 0;

function moveBox() {
    let x = Math.random() * 270;
    let y = Math.random() * 170;
    box.style.left = x + "px";
    box.style.top = y + "px";
}

box.onclick = function () {
    count++;
    score.innerText = count;
    moveBox();
};

setInterval(moveBox, 1000);
moveBox();
