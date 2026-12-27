console.log("Terminal loaded")

const commandInput = document.getElementById("command");

const output = document.getElementById("output");

const commands = {
    help: "Available commands: about, projects, skills, contact",
    about: "Professional footballer and computer science student, working towards IT security",
    projects: "port-scanner, co2-footprint, squad-manager, like-hero-to-zero, this website",
    skills: "Python, Java, JavaScript, HTML, CSS, Linux, Git",
    contact: "biasoliver@yahoo.de, github.com/olibias13",
};

function printLine(text) {
    const line = document.createElement("div");
    line.textContent = text;
    output.append(line);
}

commandInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const command = commandInput.value.trim().toLowerCase();
        const answer = commands[command];
        printLine("visitor@oliverbias:~$ " + command)
        if (Object.hasOwn(commands, command)) {
            printLine(answer);
        } else {
            printLine("Wrong input, try again or type help for more.");
        }
        commandInput.value = "";
    }
})
