
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let error = document.getElementById("error");

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (name === "" || email === "") {
        error.textContent = "All fields are required!";
        return;
    }

    if (!email.match(emailPattern)) {
        error.textContent = "Enter a valid email!";
        return;
    }

    error.textContent = "";
    alert("Form submitted successfully!");
}); // TO-DO LIST
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") return;

    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = function () {
        this.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

