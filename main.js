import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
    if (user) {
        
        console.log("Tài khoản hiện tại:", user.email);
        const name = user.email.split('@')[0];
        
        if(document.getElementById('navUsername')) {
            document.getElementById('navUsername').innerText = `(${name})`;
        }
    } else {
        
        window.location.href = "index.html";
    }
});

const userIcon = document.getElementById('userIcon');
const userDropdown = document.getElementById('userDropdown');

if (userIcon && userDropdown) {
    userIcon.addEventListener('click', (e) => {
        e.preventDefault();
        if (userDropdown.style.display === "block") {
            userDropdown.style.display = "none";
        } else {
            userDropdown.style.display = "block";
        }
    });

   
    window.addEventListener('click', (e) => {
        if (!userIcon.contains(e.target)) {
            userDropdown.style.display = "none";
        }
    });
}


const btnLogout = document.getElementById('btnLogout');
if (btnLogout) {
    btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        signOut(auth)
            .then(() => {
                alert("Đã đăng xuất thành công!");
                window.location.href = "index.html";
            })
            .catch((error) => {
                console.error("Lỗi đăng xuất:", error.message);
            });
    });
}