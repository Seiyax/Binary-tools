/* ---- Navigation ---- */
function showTool(toolId, el) {
  document.querySelectorAll('.tool').forEach(t => t.classList.remove('active'));
  document.querySelector(`#${toolId}`).classList.add('active');

  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

/* ---- Toast (only one active) ---- */
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  container.innerHTML = ""; // only one toast

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${
    type === "error" ? "exclamation-circle" : "info-circle"
  }"></i> ${message}`;
  container.appendChild(toast);

  // Auto dismiss
  setTimeout(() => {
    toast.style.animation = "toast-out 0.4s forwards";
    setTimeout(() => toast.remove(), 400);
  }, 3000);

  // Click-to-dismiss
  toast.addEventListener("click", () => {
    toast.style.animation = "toast-out 0.4s forwards";
    setTimeout(() => toast.remove(), 400);
  });
}
function resetConversion() {
  document.getElementById("conversionInput").value = "";
  document.getElementById("conversionResult").value = "";
  document.getElementById("conversionSteps").innerText = "";
  document.getElementById("conversionSteps").classList.add("hidden");
}
function swapBases() {
  const fromEl = document.getElementById("fromBase");
  const toEl = document.getElementById("toBase");
    document.getElementById("conversionInput").value = "";
  document.getElementById("conversionResult").value = "";
  document.getElementById("conversionSteps").innerText = "";
  document.getElementById("conversionSteps").classList.add("hidden");

  // Swap dropdown values
  let temp = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = temp;

  // Swap input/result if available
  const input = document.getElementById("conversionInput").value.trim();
  const output = document.getElementById("conversionResult").value.trim();

  if (output) {
    document.getElementById("conversionInput").value = output;
    document.getElementById("conversionResult").value = input;
  }

  // Clear steps
  document.getElementById("conversionSteps").innerText = "";
  document.getElementById("conversionSteps").classList.add("hidden");

}
/* ---- Converter ---- */
const baseLabels = { 2:"Binary", 8:"Octal", 10:"Decimal", 16:"Hexadecimal" };
const baseRegex = { 2:/^[01]+$/, 8:/^[0-7]+$/, 10:/^[0-9]+$/, 16:/^[0-9a-fA-F]+$/ };
function convertNumber() {
  const from = +document.getElementById("fromBase").value;
  const to = +document.getElementById("toBase").value;
  const input = document.getElementById("conversionInput").value.trim();

  if (!input) {
    showToast("Please enter a number to convert.", "error");
    return;
  }
  if (!baseRegex[from].test(input)) {
    showToast(`Invalid input for ${baseLabels[from]}.`, "error");
    return;
  }

  const decimal = parseInt(input, from);
  const result = decimal.toString(to).toUpperCase();

  // Detailed steps
  let steps = `Step 1: Read input "${input}" as ${baseLabels[from]} (base-${from}).\n`;
  if (from !== 10) {
    steps += `        Convert "${input}" → Decimal = ${decimal}.\n`;
  } else {
    steps += `        Already in Decimal, value = ${decimal}.\n`;
  }

  if (to !== 10) {
    steps += `\nStep 2: Convert Decimal ${decimal} → ${baseLabels[to]} (base-${to}).\n`;
    steps += explainDivision(decimal, to);
    steps += `\nFinal Answer: ${input} (${baseLabels[from]}) = ${result} (${baseLabels[to]}).`;
  } else {
    steps += `\nStep 2: Decimal stays the same.\n`;
    steps += `\nFinal Answer: ${input} (${baseLabels[from]}) = ${decimal} (Decimal).`;
  }

  document.getElementById("conversionResult").value = result;
  document.getElementById("conversionSteps").innerText = steps;
  document.getElementById("conversionSteps").classList.remove("hidden");
}

// helper function: show repeated division method
function explainDivision(num, base) {
  if (num === 0) return "        0 in any base is still 0.";
  let work = "";
  let n = num, remainders = [];
  while (n > 0) {
    let q = Math.floor(n / base);
    let r = n % base;
    work += `        ${n} ÷ ${base} = ${q} remainder ${r}\n`;
    remainders.push(r.toString(base).toUpperCase());
    n = q;
  }
  return "        Reading remainders bottom → top = " + remainders.reverse().join("") + "\n";
}
function resetCalculator() {
  document.getElementById("calcInput1").value = "";
  document.getElementById("calcInput2").value = "";
  document.getElementById("calcResult").value = "";
  document.getElementById("calcSteps").innerText = "";
  document.getElementById("calcSteps").classList.add("hidden");
}

function swapCalculatorInputs() {
  const input1 = document.getElementById("calcInput1");
  const input2 = document.getElementById("calcInput2");

  const temp = input1.value;
  input1.value = input2.value;
  input2.value = temp;

  // Clear result/steps after swap
  document.getElementById("calcResult").value = "";
  document.getElementById("calcSteps").innerText = "";
  document.getElementById("calcSteps").classList.add("hidden");
}
/* ---- Calculator ---- */
function calculateBinary() {
  const a = document.getElementById("calcInput1").value.trim();
  const b = document.getElementById("calcInput2").value.trim();
  const op = document.getElementById("calcOperator").value;

  if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b)) {
    showToast("Inputs must be binary.", "error");
    return;
  }

  const decA = parseInt(a, 2), decB = parseInt(b, 2);
  let result, steps = "";

  // Step 1 & 2: Show conversions
  steps += `Step 1: Input A = ${a} (Binary). Convert to Decimal → ${decA}.\n`;
  steps += `Step 2: Input B = ${b} (Binary). Convert to Decimal → ${decB}.\n`;

  // Step 3: Perform operation
  switch (op) {
    case "add":
      result = decA + decB;
      steps += `Step 3: Perform addition in Decimal: ${decA} + ${decB} = ${result}.\n`;
      break;
    case "subtract":
      result = decA - decB;
      steps += `Step 3: Perform subtraction in Decimal: ${decA} - ${decB} = ${result}.\n`;
      break;
    case "multiply":
      result = decA * decB;
      steps += `Step 3: Perform multiplication in Decimal: ${decA} × ${decB} = ${result}.\n`;
      break;
    case "divide":
      if (decB === 0) {
        showToast("Cannot divide by zero.", "error");
        return;
      }
      result = Math.floor(decA / decB);
      steps += `Step 3: Perform division in Decimal: ${decA} ÷ ${decB} = ${result} (rounded down).\n`;
      break;
  }

  // Step 4: Convert result back to Binary with detailed division
  const binaryResult = result >= 0 ? result.toString(2) : "-" + Math.abs(result).toString(2);
  steps += `Step 4: Convert result (${result}) back to Binary:\n`;

  if (result < 0) {
    steps += `  (Since result is negative, we convert absolute value ${Math.abs(result)})\n`;
  }

  let n = Math.abs(result);
  let breakdown = "";
  while (n > 0) {
    breakdown += `   ${n} ÷ 2 = ${Math.floor(n / 2)} remainder ${n % 2}\n`;
    n = Math.floor(n / 2);
  }
  steps += breakdown || "   0 in Decimal is 0 in Binary.\n";
  if (breakdown) steps += "   Reading bottom → top gives " + binaryResult + ".\n";

  // Final Answer
  steps += `Final Answer: ${a} (Binary) ${symbolFor(op)} ${b} (Binary) = ${binaryResult} (Binary)`;

  // Display results
  document.getElementById("calcResult").value = binaryResult;
  document.getElementById("calcSteps").innerText = steps;
  document.getElementById("calcSteps").classList.remove("hidden");

  // --- Short Method ---
  steps+=`--- Short Method ---\n`;
  steps+=`A (${a} Binary) → Decimal ${decA}\n`;
  steps+=`B (${b} Binary) → Decimal ${decB}\n`;
  steps+=`Perform operation in Decimal → ${result}\n`;
  steps+=`Convert back to Binary → ${result<0?"-":""}${binResult}\n`;
  steps+=`Final Answer: ${a} ${symbolFor(op)} ${b} = ${result<0?"-":""}${binResult} Binary`;

  document.getElementById("calcResult").value=result<0?"-"+binResult:binResult;
  document.getElementById("calcSteps").innerText=steps;
  document.getElementById("calcSteps").classList.remove("hidden");
}




// Helper for operator symbols
function symbolFor(op) {
  switch (op) {
    case "add": return "+";
    case "subtract": return "−";
    case "multiply": return "×";
    case "divide": return "÷";
  }
}

/* ---- Translator ---- */
function textToBinary() {
  const text = document.getElementById("translatorInput").value;
  if (!text) { showToast("Please enter text.", "error"); return; }
  document.getElementById("translatorResult").value = text.split("")
    .map(ch => ch.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");
}
function binaryToText() {
  const bin = document.getElementById("translatorInput").value.trim();
  if (!bin) { showToast("Please enter binary.", "error"); return; }
  try {
    const parts = bin.split(/\s+/);
    document.getElementById("translatorResult").value = parts
      .map(b => { if (!/^[01]{8}$/.test(b)) throw 0; return String.fromCharCode(parseInt(b, 2)); })
      .join("");
  } catch { showToast("Invalid binary input (must be 8-bit groups).", "error"); }
}
function resetTranslator() {
  document.getElementById("translatorInput").value = "";
  document.getElementById("translatorResult").value = "";
}

/* ---- Copy buttons ---- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".copy").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.previousElementSibling;
      const text = target.value !== undefined ? target.value : target.innerText;
      navigator.clipboard.writeText(text).then(
        () => showToast("Copied to clipboard.", "info"),
        () => showToast("Failed to copy.", "error")
      );
    });
  });
});
