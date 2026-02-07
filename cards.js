export function generateCard(id,website,username,password,masterKey) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.id = id;
    
    const fragment = document.createDocumentFragment();

    const title = document.createElement("h3");
    title.textContent = `Website: ${website}`;
    fragment.appendChild(title);

    const name = document.createElement("p");
    name.textContent = `Username: ${username}`;
    fragment.appendChild(name);

    
    const userPassword = document.createElement("p")
    userPassword.textContent = "Password: ••••••••";


    const showPasswordDiv = document.createElement("div");
    const showPasswordLabel = document.createElement("label");
    showPasswordLabel.textContent = "Show Password:"
    const showPassword = document.createElement("input");
    showPassword.type = "checkbox";

    showPasswordDiv.appendChild(showPasswordLabel)
    showPasswordDiv.appendChild(showPassword);

    fragment.appendChild(userPassword);
    fragment.appendChild(showPasswordDiv)
    showPassword.classList.add("view-btn");

    showPassword.addEventListener("click",async function() {
        if (showPassword.checked && (userPassword.textContent === "Password: ••••••••"))  {
                try {
                    const module = await import("./utils.js");
                    const confirmed = await module.showMasterKeyBox(masterKey);
                    if (!confirmed) {
                        showPassword.checked = false;
                        return
                    };
                } catch(err) {
                    console.log(err);
                };
            const bytes = CryptoJS.AES.decrypt(password,masterKey);
            const originalPassword = bytes.toString(CryptoJS.enc.Utf8);

            userPassword.textContent = `Password: ${originalPassword}`;
        } 
        else {
            userPassword.textContent = "Password: ••••••••";
        }
    })

    const btnBox = document.createElement("div")
    btnBox.classList.add("btn-box")

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("card-btn");
    btnBox.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("del-btn","card-btn")
    btnBox.appendChild(delBtn);

    fragment.appendChild(btnBox);

    card.appendChild(fragment);

    return card;
}


export async function searchFunc(searchBy,searchBar) {
    const loader = document.getElementById("loader");
    const loaderText = document.getElementById("loader-text");
    const cardsBox = document.getElementById("cards-box")
    const noPasswords = document.getElementById("nopasswords")
    noPasswords.style.display = "none";
    cardsBox.style.display = "none";
    loader.style.display = "";
    loaderText.style.display = "";
    loaderText.textContent = "Loading...";

    await new Promise(resolve => setTimeout(resolve,1000));
    loader.style.display = "none";
    loaderText.style.display = "none";
    cardsBox.style.display = "";

    let show = true ;
    let regexSearch = null;
    if(searchBar !== null) {
    regexSearch = new RegExp (searchBar.split("").join(".*?"),'i');
    }

    const savedCards = JSON.parse(localStorage.getItem("savedCards")) || [];

    savedCards.forEach(savedCard => {

        if(regexSearch && (regexSearch.test(savedCard[searchBy]))) {
            const card = document.getElementById(savedCard.id);
            card.style.display = "";
            show = false;
        } else if (searchBar === null) {
            const card = document.getElementById(savedCard.id);
            card.style.display = "";
            show = false;
        } else {
            const card = document.getElementById(savedCard.id);
            card.style.display = "none";
        }
    });

    if (show) {
        noPasswords.style.display = "";
    };
};