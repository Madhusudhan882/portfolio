
// Welcome message
console.log("Welcome to Madhusudhan's Portfolio!");

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");

const terminalCommands = {
  help: [
    "Available commands:",
    "  about       - Learn about Madhusudhan",
    "  skills      - List technical skills",
    "  projects    - View portfolio projects",
    "  contact     - Get contact links",
    "  education   - View education details",
    "  whoami      - Identify the user",
    "  clear       - Clear the terminal"
  ],
  about: [
    "Madhusudhan K",
    "B.Tech AI & Data Science student at Meenakshi Sundararajan Engineering College.",
    "Focused on AI, software development and real-world problem solving."
  ],
  skills: [
    "C++, Python, HTML, CSS, JavaScript, SQL",
    "Tools: Git, GitHub"
  ],
  projects: [
    "1. Bus Ease",
    "2. Accessibility Navigator",
    "3. AI Admission Assistant",
    "4. DisasterLink"
  ],
  contact: [
    "Email: YOUR_EMAIL@gmail.com",
    "GitHub: github.com/YOUR_USERNAME",
    "LinkedIn: linkedin.com/in/YOUR_USERNAME"
  ],
  education: [
    "CGPA: 8.4",
    "B.Tech - Artificial Intelligence & Data Science",
    "2025-Present"
  ],
  whoami: ["madhusudhan"]
};

function appendTerminalLine(text, className = "") {
  const line = document.createElement("p");
  line.textContent = text;
  if (className) {
    line.className = className;
  }
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

if (terminalForm && terminalInput && terminalOutput) {
  terminalForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const command = terminalInput.value.trim().toLowerCase();

    if (!command) {
      return;
    }

    appendTerminalLine(`madhusudhan@portfolio:~$ ${command}`, "terminal-user-command");

    if (command === "clear") {
      terminalOutput.replaceChildren();
    } else if (terminalCommands[command]) {
      terminalCommands[command].forEach(line => appendTerminalLine(line));
    } else {
      appendTerminalLine(`command not found: ${command}. Type 'help' for available commands.`);
    }

    terminalInput.value = "";
  });

  document.querySelector("#terminal").addEventListener("click", function() {
    terminalInput.focus();
  });
}
