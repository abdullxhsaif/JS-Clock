function updateClock() {
    const now = new Date();
    let hours = String(now.getHours()).padStart(2,"0");
    let minuites = String(now.getMinutes()).padStart(2,"0");
    let seconds = String(now.getSeconds()).padEnd(2,"0");
    document.getElementById("clock").textContent =
    `${hours}: ${minuites} : ${seconds}`;
}
setInterval(updateClock,1000);
updateClock();