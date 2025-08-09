const buttonValues = [
  "AC",
  "+/-",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "X",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "=",
];
const rightSymbols = ["÷", "X", "-", "+", "="];
const topSymbols = ["AC", "+/-", "%"];

for (let i = 0; i < buttonValues.length; i++) {
  let value = buttonValues[i];
  let button = document.createElement("button");
  button.innerText = value;
  if (value == "0") {
    button.style.gridColumn = "span 2";
    button.style.width = "150px";
  } else if (rightSymbols.includes(value)) {
    button.style.backgroundColor = "#ffae00ff";
  } else if (topSymbols.includes(value)) {
    button.style.backgroundColor = "#D4D4D2";
    button.style.color = "#1C1C1C";
  }

  button.addEventListener("click", function () {
    if (rightSymbols.includes(value)) {
      if (value == "=") {
        if (A != null) {
          B = display.value;
          let numA = Number(A);
          let numB = Number(B);

          if (operator == "÷") {
            display.value = numA / numB;
          } else if (operator == "X") {
            display.value = numA * numB;
          } else if (operator == "-") {
            display.value = numA - numB;
          } else if (operator == "+") {
            display.value = numA + numB;
          }
        }
        clearAll();
      } else {
        operator = value;
        A = display.value;
        display.value = "";
      }
    } else if (topSymbols.includes(value)) {
      if (value == "AC") {
        clearAll();
        display.value = "";
      } else if (value === "+/-") {
        display.value = String(Number(display.value) * -1); // Toggle positive/negative
      } else if (value === "%") {
        display.value = String(Number(display.value) / 100); // Convert to percentage
      }
    } else {
      //numbers
      if (value == ".") {
        if (display.value != "" && !display.value.includes(value)) {
          display.value += value;
        }
      }
      if (value == ".") {
      } else if (display.value == "0") {
        display.value = value;
      } else {
        display.value += value;
      }
    }
  });

  document.getElementById("buttons").appendChild(button);
}
let A = 0;
let operator = null;
let B = null;

function clearAll() {
  A = 0;
  operator = null;
  B = null;
}

const display = document.getElementById("display");
