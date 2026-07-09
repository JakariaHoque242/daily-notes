const note = document.getElementById("note");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const themeBtn = document.getElementById("themeBtn");
const status = document.getElementById("status");
const date = document.getElementById("date");
const time = document.getElementById("time");

// Show Date & Time
function updateDateTime() {
    const now = new Date();

    date.innerText = now.toDateString();

    time.innerText = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Load Saved Note
note.value = localStorage.getItem("note") || "";

// Load Theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀️";
}

// Save Note
saveBtn.addEventListener("click", () => {
    localStorage.setItem("note", note.value);

    status.innerText = "✅ Note Saved!";
    setTimeout(() => {
        status.innerText = "";
    }, 2000);
});

// Clear Note
clearBtn.addEventListener("click", () => {

    if (confirm("Delete this note?")) {
        note.value = "";
        localStorage.removeItem("note");

        status.innerText = "🗑️ Note Deleted!";
        setTimeout(() => {
            status.innerText = "";
        }, 2000);
    }

});

// Dark Mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "🌙";
    }

});