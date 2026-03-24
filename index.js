let history = [];

function add(a, b) {
  let result = a + b;

  history.push({
    num1: a,
    num2: b,
    operator: "+",
    result: result
  });

  return result;
}

function subtract(a, b) {
  let result = a - b;

  history.push({
    num1: a,
    num2: b,
    operator: "-",
    result: result
  });

  return result;
}

function multiply(a, b) {
  let result = a * b;

  history.push({
    num1: a,
    num2: b,
    operator: "*",
    result: result
  });

  return result;
}

function divide(a, b) {
  if (b === 0) {
    console.log("Cannot divide by zero");
    return null;
  }

  let result = a / b;

  history.push({
    num1: a,
    num2: b,
    operator: "/",
    result: result
  });

  return result;
}

function displayHistory() {
  if (history.length === 0) {
    console.log("No history yet");
  } else {
    for (let i = 0; i < history.length; i++) {
      let h = history[i];
      console.log(h.num1 + " " + h.operator + " " + h.num2 + " = " + h.result);
    }
  }
}