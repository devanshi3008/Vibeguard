// This file contains intentional vulnerabilities for testing
const password = "hardcoded_secret_123";
const apiKey = "sk-abc123supersecretkey";

function runQuery(userInput) {
  const query = "SELECT * FROM users WHERE id = " + userInput;
  db.execute(query);
}

function renderPage(userInput) {
  document.getElementById("output").innerHTML = userInput;
}

function dangerousEval(code) {
  eval(code);
}

const exec = require('child_process').exec;
exec(userInput);
