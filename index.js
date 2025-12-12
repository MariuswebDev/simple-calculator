const addBtn = document.getElementById("add");
const subBtn = document.getElementById("subtract");
const multBtn = document.getElementById("multiply");
const divBtn = document.getElementById("divide");

function addNum(a, b) {
    return a + b;
}

function subNum(a, b) {
    return a - b;
}

function multNum(a, b) {
    return a * b;
}

function divNum(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

addBtn.addEventListener("click", () => {
    calculate("add");
});

subBtn.addEventListener("click", () => {
    calculate("subtract");
});

multBtn.addEventListener("click", () => {
    calculate("multiply")
});

divBtn.addEventListener("click", () => {
    calculate("divide")
})

function calculate(operation) {
    const num1Input = prompt("Enter firstNumber: ");
    if (num1Input === null) return;

    const num1 = parseFloat(num1Input);
    if (isNaN(num1)) {
        alert("Invalid Number!");
        return
    }

    const num2Input = prompt("Enter secondNumber: ");
    if (num2Input === null) return;

    const num2 = parseFloat(num2Input);
    if (isNaN(num2)) {
        alert("Invalid Number!");
        return
    }
    let result;
    let symbol;

    try {
        switch (operation) {
            case "add":
                result = addNum(num1, num2);
                symbol = "+";
                break;

            case "subtract":
                result = subNum(num1, num2);
                symbol = "-";
                break;

            case "multiply":
                result = multNum(num1, num2);
                symbol = "x";
                break;

            case "divide":
                result = divNum(num1, num2);
                symbol = "%";
                break;

        }
    } catch (error) {
        alert(error.message);
    }

    document.getElementById("resultValue").textContent = result;

    const history = document.getElementById("historyList");
    const historyItem = document.createElement("div");
    historyItem.textContent = `${num1} ${symbol} ${num2} = ${result}`;
    history.appendChild(historyItem);
    const historyContainer = document.getElementById("history");
    historyContainer.style.display = "block";
}

document.getElementById("clear").addEventListener("click", () => {
    document.getElementById("resultValue").textContent = "_";
    document.getElementById("historyList").textContent = "";
    document.getElementById("history").style.display = "none";
})

