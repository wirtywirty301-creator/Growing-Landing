// ЛР14, задание 02. clear() только на отдельном тестовом origin.
const output = document.querySelector("#storage-result");
const saveTest = document.querySelector("#save-test");
const clearTest = document.querySelector("#clear-test");
const testOrigin = location.origin === "http://127.0.0.1:5501";

function showStorage() {
    output.textContent = "demo: " + localStorage.getItem("demo") +
        "\nПервый ключ: " + localStorage.key(0) +
        "\nКоличество ключей: " + localStorage.length;
}

if (testOrigin) {
    saveTest.disabled = false;
    clearTest.disabled = false;
    showStorage();
    saveTest.addEventListener("click", () => {
        localStorage.setItem("demo", "42");
        localStorage.setItem("temporary", "удалить");
        localStorage.removeItem("temporary");
        showStorage();
        output.textContent += "\nУдалённый ключ: " + localStorage.getItem("temporary");
    });
    clearTest.addEventListener("click", () => {
        localStorage.clear();
        showStorage();
    });
} else {
    output.textContent = "Откройте http://127.0.0.1:5501/storage-test.html. На других origin очистка отключена.";
}
