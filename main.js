const darkBtn = document.getElementById("toggle-btn");
let isEditing = false;
let cardId = null;
let masterKey = CONFIG.MASTER_KEY;

darkBtn.addEventListener("click", async function () {
    try {
        const module = await import("./utils.js");
        
        module.toggleMode();
    } catch(err) {
        console.error(err);
    }
})

const viewPassword = document.getElementById("view-password");

document.getElementById("view-password").addEventListener("click", async function () {
    try {
        const module = await import("./utils.js");
        module.showPassword();
    } catch(err) {
        console.error(err);
    }
})

const myForm = document.getElementById("myform");
myForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    try {
        const website = document.getElementById("website").value;
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const errorBox = document.getElementById("error-box");
        const cardsBox = document.getElementById("cards-box");

        errorBox.textContent = "";
        errorBox.style.display = "none"

        if (website === "" || username === "" || password === "") {
            errorBox.textContent = "Please fill all details before saving!!!";
            errorBox.style.display = "";
            return ;
        } 

        const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%&]).{8,}$/;

        if (!passwordPattern.test(password)) {
            errorBox.textContent = "Password's length must be atleast 8 digit and contain atleast one letter, one digit and one special character(!@#$%&)."
            errorBox.style.display = "";
            return ;
        };

        const module = await import("./cards.js");
        const encryptedPassword = CryptoJS.AES.encrypt(password,masterKey);

        if(isEditing) {
            const savedCards = JSON.parse(localStorage.getItem("savedCards")) || [];
            savedCards.forEach(savedCard => {
                if (String(savedCard.id)=== cardId) {
                    savedCard.website = website;
                    savedCard.username = username;
                    savedCard.password = encryptedPassword.toString();
                };
            });

            localStorage.setItem("savedCards", JSON.stringify(savedCards));

            const card = module.generateCard(cardId,website,username,encryptedPassword,masterKey);
            cardsBox.appendChild(card);
            document.getElementById("submit-btn").textContent = "Save Password"
            isEditing = false;
            cardId = null;
            document.getElementById("form-container").classList.remove("editForm");
            document.getElementById("form-title").textContent = "Add New Password";
        
        } else {

        const newCard = {
            id: Date.now(),
            website: website,
            username: username,
            password:encryptedPassword.toString()
        }

        const savedCards = JSON.parse(localStorage.getItem("savedCards")) || [];
        savedCards.push(newCard);
        localStorage.setItem("savedCards", JSON.stringify(savedCards));

        const card = module.generateCard(newCard.id,website,username,password);
        cardsBox.appendChild(card);
    }
        myForm.reset();
        cardsBox.scrollIntoView({behavior:"smooth", block:"end"});
    } catch(err){
        alert("Something went wrong, Please try again!!!");
        console.log(err);
    }
    
})

document.getElementById("cards-box").addEventListener("click", async function (event) {
    const card = event.target.closest(".card");

    if (event.target.textContent === "Delete" && card) {

        const savedCards = JSON.parse(localStorage.getItem("savedCards"));

        const updatedCards = savedCards.filter(savedCard => String(savedCard.id) !== card.id);
        localStorage.setItem("savedCards", JSON.stringify(updatedCards));
        card.remove();
    };

    if (event.target.textContent === "Edit" && card) {

        try {
            const module = await import("./utils.js");
            const confirmed = await module.showMasterKeyBox(masterKey);
            if (!confirmed) return ;
            } catch(err) {
                console.log(err);
            };

        const website = document.getElementById("website");
        const username = document.getElementById("username");
        const password = document.getElementById("password");

        const savedCards = JSON.parse(localStorage.getItem("savedCards"));
        savedCards.forEach(savedCard => {

            if (String(savedCard.id) === card.id) {
                const bytes = CryptoJS.AES.decrypt(savedCard.password,masterKey);
                const decryptedPassword = bytes.toString(CryptoJS.enc.Utf8);

                website.value = savedCard.website;
                username.value = savedCard.username;
                password.value = decryptedPassword;
            };
        });
        const myForm = document.getElementById("myform");
        myForm.scrollIntoView({behavior:"smooth", block:"start"})
        document.getElementById("submit-btn").textContent = "Update Password"
        isEditing = true;
        cardId = card.id;
        document.getElementById("form-container").classList.add("editForm");
        document.getElementById("form-title").textContent = "Update Password Details";
        card.remove();
    };
 
});

const searchForm = document.getElementById("search-form");
searchForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const searchBy = document.getElementById("search-by").value;
    const searchBar = document.getElementById("search-bar").value;

    try{
        const module = await import("./cards.js");
        module.searchFunc(searchBy,searchBar);
    } catch (err) {
        console.error(err);
    }
})

window.addEventListener("DOMContentLoaded", async function () {

    const isDark = localStorage.getItem("isDark") === "true";

    if (isDark) {
        document.documentElement.classList.add("dark-theme")
        localStorage.setItem("isDark", true);
        const toggleBox = document.getElementById("toggle-btn");
        toggleBox.textContent = "Light"
    }

    try {
        const savedCards = JSON.parse(localStorage.getItem("savedCards")) || [];
        const cardsBox = document.getElementById("cards-box")

        const module = await import("./cards.js")
        console.table(savedCards)

        savedCards.forEach(card => {
            const newCard = module.generateCard(card.id,card.website,card.username,card.password,masterKey);
            cardsBox.appendChild(newCard);
        }); 
    } catch(err) {
        console.log(err);
    };

    const module = await import("./cards.js");
    module.searchFunc("website", null)
    
});
