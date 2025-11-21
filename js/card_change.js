const loginCard = document.getElementById("loginCard");
const registerCard = document.getElementById("registerCard");

function showRegister() {
    registerCard.classList.add("active");
    loginCard.classList.remove("active");
}

function showLogin() {
    loginCard.classList.add("active");
    registerCard.classList.remove("active");
}


// login btn
function focusLogin() {
  // Hiển thị form nếu đang ẩn (nếu cần)
    showLogin()
    document.getElementById("username--login").focus();
}

function focusSginIn() {
  // Hiển thị form nếu đang ẩn (nếu cần)
    showRegister()
    document.getElementById("username--register").focus();
}
