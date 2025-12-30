// Correct fields array to match data-field attributes
const fields = ["schoolname", "subjectname", "studentname", "year"];

function changeTemplate() {
    const template = document.getElementById("template").value;

    if (!template) {
        disableInputs(true);
        clearText();
        document.getElementById("bg").src = "";
        return;
    }

    disableInputs(false);

    // Change background image
    document.getElementById("bg").src = "templates/" + template;

    // Load saved data for this template
    const data = JSON.parse(localStorage.getItem(template)) || {};
    fields.forEach(f => {
        const input = document.querySelector(`input[data-field="${f}"]`);
        if(input) input.value = data[f] || "";

        const textDiv = document.querySelector(`.text[data-field="${f}"]`);
        if(textDiv) {
            const valueDiv = textDiv.querySelector(".value");
            valueDiv.innerHTML = formatTextWithNewlines(data[f] || "");
        }
    });
}

function updateText() {
    document.querySelectorAll("input[data-field]").forEach(input => {
        const field = input.getAttribute("data-field");
        const textDiv = document.querySelector(`.text[data-field="${field}"]`);
        if (textDiv) {
            const valueDiv = textDiv.querySelector(".value");
            valueDiv.innerHTML = formatTextWithNewlines(input.value);
        }
    });
}

function saveTemplate() {
    const template = document.getElementById("template").value;
    if (!template) {
        alert("Please choose a template first!");
        return;
    }

    const data = {};
    fields.forEach(f => {
        const input = document.querySelector(`input[data-field="${f}"]`);
        if(input) data[f] = input.value;
    });

    localStorage.setItem(template, JSON.stringify(data));
    alert("Information saved successfully ✅");
}

// Helper: format text with newlines
function formatTextWithNewlines(text) {
    if(text.includes("\n")) {
        return text.split("\n").map(line => `<span>${line}</span>`).join("");
    }
    return text;
}

function disableInputs(state) {
    fields.forEach(f => {
        const input = document.querySelector(`input[data-field="${f}"]`);
        if(input) input.disabled = state;
    });
}

function clearText() {
    fields.forEach(f => {
        const input = document.querySelector(`input[data-field="${f}"]`);
        if(input) input.value = "";

        const textDiv = document.querySelector(`.text[data-field="${f}"]`);
        if(textDiv) textDiv.querySelector(".value").innerHTML = "";
    });
}


function printCover() {
    html2canvas(document.getElementById("cover")).then(canvas => {
        const win = window.open("");
        win.document.write("<img src=\'" + canvas.toDataURL() + "\'>");
        win.print();
    });
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
    disableInputs(true);

    // Attach input listeners
    fields.forEach(f => {
        document.getElementById(f).addEventListener("input", updateText);
    });
});
