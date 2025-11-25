const GOAL = 10000
let clicks = 0
let balance = 0

const btn = document.getElementById("button")
const Clicks = document.getElementById("clicks")
const Balance = document.getElementById("balance")
const bar = document.getElementById("bar")

btn.onclick = function () {
    clicks++;
    if (clicks >= GOAL) {
        balance += 1000;
        clicks = 0;
        alert("おめでとう!¥1000をゲットできた!!")
    }
    const progress = (clicks / GOAL) * 100
    bar.style.width = progress + "%"
    Clicks.textContent = clicks
    Balance.textContent = "¥" + balance
}