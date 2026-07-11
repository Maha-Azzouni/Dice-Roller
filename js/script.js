document.getElementById("rollButton").onclick = function() {
    let values = [];
    let images = [];
    
    let iterations = document.getElementById("numDice").value;
    
    for (let i = 0; i < iterations; i++) {
        const die = Math.floor(Math.random() * 6) + 1;
        values.push(die);
        images.push(`<img src="images/${die}.png" >`);
    
    }
    document.getElementById("result").textContent = `Dice: ${values.join(", ")}`;   
    document.getElementById("diceImage").innerHTML = images.join(" ");
}