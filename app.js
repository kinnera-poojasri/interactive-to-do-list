
let tasks = [];
let filter = "all";

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");

function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (e) {
        return [];
    }
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
    list.innerHTML = "";

    let visible = tasks.filter(t =>
        filter === "all" ||
        (filter === "active" && !t.done) ||
        (filter === "done" && t.done)
    );

    visible.forEach(t => {
        let li = document.createElement("li");
        li.dataset.id = t.id;
        li.className = t.done ? "done" : "";

        let span = document.createElement("span");
        span.textContent = t.text;

        let toggle = document.createElement("button");
        toggle.textContent = t.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";

        let del = document.createElement("button");
        del.textContent = "Delete";
        del.dataset.action = "delete";

        li.append(span, toggle, del);
        list.append(li);
    });

    count.textContent =
        tasks.filter(t => !t.done).length + " left";
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let value = input.value.trim();
    if (!value) return;

    tasks.push({
        id: Date.now(),
        text: value,
        done: false
    });

    input.value = "";
    save();
    render();
});

list.addEventListener("click", function(e) {
    let action = e.target.dataset.action;
    if (!action) return;

    let id = Number(e.target.closest("li").dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(t => t.id !== id);
    }

    if (action === "toggle") {
        tasks.forEach(t => {
            if (t.id === id) t.done = !t.done;
        });
    }

    save();
    render();
});

document.querySelector(".filters").addEventListener("click", e => {
    if (!e.target.dataset.filter) return;
    filter = e.target.dataset.filter;
    render();
});

document.getElementById("clear").addEventListener("click", () => {
    tasks = tasks.filter(t => !t.done);
    save();
    render();
});

tasks = load();
render();
