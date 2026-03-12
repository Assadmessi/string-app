const sentenceInput = document.getElementById("sentenceInput");
const searchInput = document.getElementById("searchInput");
const messageInput = document.getElementById("messageInput");
const startInput = document.getElementById("startInput");
const endInput = document.getElementById("endInput");
const consoleOutput = document.getElementById("consoleOutput");

const checkIncludesBtn = document.getElementById("checkIncludesBtn");
const runSliceBtn = document.getElementById("runSliceBtn");
const runAllBtn = document.getElementById("runAllBtn");
const clearBtn = document.getElementById("clearBtn");

function printLine(text) {
  if (consoleOutput.textContent === "Click a button to see the result here.") {
    consoleOutput.textContent = "";
  }

  consoleOutput.textContent += text + "\n";
  consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

function clearConsole() {
  consoleOutput.textContent = "";
}

function runIncludesDemo() {
  const sentence = sentenceInput.value;
  const searchText = searchInput.value;
  const result = sentence.includes(searchText);

  printLine("Here are some examples of the includes() method:");
  printLine(`sentence.includes("${searchText}") returns ${result}.`);

  if (searchText) {
    if (result) {
      printLine(`The text "${searchText}" was found in the sentence.`);
    } else {
      printLine(`The text "${searchText}" was not found in the sentence.`);
    }
  } else {
    printLine("You did not enter any search text.");
  }

  printLine("");
}

function runSliceDemo() {
  const message = messageInput.value;
  const start = Number(startInput.value);
  const endValue = endInput.value.trim();

  const slicedText =
    endValue === "" ? message.slice(start) : message.slice(start, Number(endValue));

  printLine("Here are some examples of the slice() method:");
  printLine(
    `message.slice(${start}${endValue === "" ? "" : ", " + Number(endValue)}) returns "${slicedText}".`
  );
  printLine("");
}

function runFullDemo() {
  clearConsole();

  const sentence = sentenceInput.value;
  const searchText = searchInput.value;
  const hasSearchText = sentence.includes(searchText);
  const hasJavaScript = sentence.includes("JavaScript");
  const lowercaseSearch = searchText.toLowerCase();
  const hasLowercaseSearch = sentence.includes(lowercaseSearch);

  const message = messageInput.value;
  const start = Number(startInput.value);
  const endValue = endInput.value.trim();
  const end = endValue === "" ? undefined : Number(endValue);

  const platform = end === undefined ? message.slice(start) : message.slice(start, end);
  const greetingWord = message.slice(0, 7);
  const endPunctuation = message.slice(-1);

  printLine("Here are some examples of the includes() method:");
  printLine(`sentence.includes("${searchText}") returns ${hasSearchText}.`);
  printLine(
    `sentence.includes("JavaScript") returns ${hasJavaScript} because the word "JavaScript" is not in the sentence.`
  );
  printLine(
    `sentence.includes("${lowercaseSearch}") returns ${hasLowercaseSearch} because includes() is case-sensitive.`
  );
  printLine("");

  printLine("Here are some examples of the slice() method:");
  printLine(`The text "${platform}" was sliced from the message.`);
  printLine(`The first word is "${greetingWord}".`);
  printLine(`The ending punctuation mark is "${endPunctuation}".`);
  printLine("");

  printLine("Workshop complete! You now know how to use includes() and slice().");
}

checkIncludesBtn.addEventListener("click", () => {
  clearConsole();
  runIncludesDemo();
});

runSliceBtn.addEventListener("click", () => {
  clearConsole();
  runSliceDemo();
});

runAllBtn.addEventListener("click", runFullDemo);
clearBtn.addEventListener("click", clearConsole);