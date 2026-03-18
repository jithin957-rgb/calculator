const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            display.value = "";
        } 
        if (value === "DEL") {
    display.value = display.value.slice(0, -1);
}
else if (value === "%") {
    let current = display.value;
    display.value = eval(current) / 100;
}
        else if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                alert("Invalid input");
            }
        } 
        else {
            display.value += value;
        }
    });
});
