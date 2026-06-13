import { auth } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

document.getElementById('registerForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Lấy chính xác theo ID trong file HTML của em
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Kiểm tra mật khẩu khớp nhau
    if (password !== confirmPassword) {
        alert("Mật khẩu xác nhận không trùng khớp!");
        return;
    }

    // Mật khẩu Firebase yêu cầu tối thiểu 6 ký tự
    if (password.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự!");
        return;
    }

    // Gửi dữ liệu tạo tài khoản lên Firebase
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert("Đăng ký tài khoản mới thành công!");
            window.location.href = "index.html"; // Chuyển về trang đăng nhập
        })
        .catch((error) => {
            console.error("Lỗi đăng ký:", error.code, error.message);
            if (error.code === 'auth/email-already-in-use') {
                alert("Email này đã được đăng ký bởi tài khoản khác!");
            } else if (error.code === 'auth/invalid-email') {
                alert("Định dạng email không hợp lệ!");
            } else {
                alert("Đăng ký thất bại: " + error.message);
            }
        });
});