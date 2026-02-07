export function toggleMode() {
    let isDark = localStorage.getItem("isDark") === "true";
    const root = document.documentElement;
    const toggleBox = document.getElementById("toggle-btn");

    if (isDark) {
        root.classList.remove("dark-theme");
        isDark = false;
        toggleBox.textContent = "Dark"
    } else {
        root.classList.add("dark-theme");
        isDark = true;
        toggleBox.textContent = "Light"
    }
    localStorage.setItem("isDark", isDark);
}

export function showPassword() {
    const viewPassword = document.getElementById("view-password");
    const password = document.getElementById("password");

    if ((viewPassword.checked) && (password.type === "password")) {
        password.type = "text";
    } else {
        viewPassword.checked = false;
        password.type = "password";
    }
}

export async function showMasterKeyBox(masterkey) {
    return new Promise ((resolve) => {
        const box = document.getElementById("masterkey-container");
        const masterKeyInput = document.getElementById("master-key");
        const confirmKey = document.getElementById("confirm-masterkey")
        console.log(masterKeyInput);
        box.style.display = "";

        confirmKey.onclick = () => {
            const masterKeyValue = masterKeyInput.value
            if (masterkey === masterKeyValue) {
            box.style.display = "none";
            masterKeyInput.value = ""
            resolve(true);
            } else {
            box.style.display = "none";
            alert("Invalid master key");
            masterKeyInput.value = ""
            resolve(false);
            }
        };
    })
};