import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Lấy chính xác theo ID của form Đăng nhập (Email và Password)
    const emailInput = document.getElementById('email').value.trim();
    const passwordInput = document.getElementById('password').value;

    // Gửi yêu cầu đăng nhập lên Firebase
    signInWithEmailAndPassword(auth, emailInput, passwordInput)
        .then((userCredential) => {
            alert("Đăng nhập thành công!");
            window.location.href = "main.html"; // Đá thẳng sang giao diện trang chủ Home Page
        })
        .catch((error) => {
            console.error("Lỗi đăng nhập:", error.code, error.message);
            // Báo chung chung để bảo mật thông tin
            alert("Email hoặc mật khẩu không chính xác. Vui lòng thử lại!");
        });
});