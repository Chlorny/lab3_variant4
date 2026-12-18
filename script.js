let timer;
let nomer = 0;

function randomChislo() {
    return Math.floor(Math.random() * 100) + 1;
}
function dodatyRyadok() {
    nomer++;

    let tablica = document.getElementById("tablica");
    let ryadok = tablica.insertRow();

    ryadok.insertCell().textContent = nomer;
    ryadok.insertCell().textContent = randomChislo();
    ryadok.insertCell().textContent = randomChislo();
    ryadok.insertCell().textContent = randomChislo();
}
document.getElementById("start").onclick = function() {
    let interval = Number(document.getElementById("interval").value);

    if (interval < 1) {
        alert("Введіть інтервал від 1 секунди!");
        return;
    }

    clearInterval(timer);
    timer = setInterval(dodatyRyadok, interval * 1000);
};
document.getElementById("stop").onclick = function() {
    clearInterval(timer);
};