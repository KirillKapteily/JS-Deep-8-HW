let bookmarkInput = document.querySelector("#bookmarkInput");
let addBookmarkBtn = document.querySelector("#addBookmarkBtn");
let bookmarkList = document.querySelector("#bookmarkList");

let saveBtn = document.querySelector("#saveBtn");
let usernameN = document.querySelector("#username");
let passwordN = document.querySelector("#password");

//1 task
let addUrl = () => {
    const li = document.createElement("li");
    let savedUrl = bookmarkInput.value;
    // localStorage.setItem("URL", JSON.stringify(savedUrl));
    let savedUrls = JSON.parse(localStorage.getItem("URLS")) || [];
    savedUrls.push(savedUrl);
    localStorage.setItem("URLS", JSON.stringify(savedUrls));
    li.innerHTML = `${savedUrl} <button class="delete">Delete</button> `
    bookmarkList.appendChild(li);
}

bookmarkList.addEventListener("click", function (event) {
    const target = event.target;

    if (target.classList.contains("delete")) {
        localStorage.removeItem("URL");
        let thiuse = event.target.closest("li");
        thiuse.remove();
    }
});


//2task
saveBtn.addEventListener("click", function () {
    let username = usernameN.value;
    let password = passwordN.value;

   localStorage.setItem("userName", JSON.stringify(username));
   localStorage.setItem("userPassword", JSON.stringify(password));
});

const savedUsername = JSON.parse(localStorage.getItem("userName"));
const savedPassword = JSON.parse(localStorage.getItem("userPassword"));

if (savedUsername) {
    usernameN.value = savedUsername;
}
if (savedPassword) {
    passwordN.value = savedPassword;
}
//1 task end
addBookmarkBtn.addEventListener("click", addUrl);