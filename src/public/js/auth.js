function updateNavbar() {
  const navLinksList = document.getElementById("nav-links-list");
  const authLink = document.getElementById("auth-link");
  const forumLink = document.getElementById("forum-link");
  const adminApproveLink = document.getElementById("admin-approve-link");
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  if (navLinksList && authLink && forumLink && adminApproveLink) {
    if (username && role) {
      // Người dùng đã đăng nhập
      authLink.innerHTML = `
        <div class="user-menu">
          <a href="#" class="user-icon">
            <i class="fas fa-user"></i>
            <span>${username}</span>
          </a>
          <div class="dropdown">
            <a href="#" onclick="logout()">Đăng Xuất</a>
            <a href="/login">Quay lại trang đăng nhập</a>
          </div>
        </div>
      `;

      // Hiển thị mục "Diễn đàn" cho cả user và admin
      forumLink.style.display = "block";

      // Hiển thị mục "Duyệt bài" chỉ cho admin
      if (role === "admin") {
        adminApproveLink.style.display = "block";
      } else {
        adminApproveLink.style.display = "none";
      }

      // Thêm sự kiện cho user-icon để hiển thị/ẩn dropdown
      const userIcon = authLink.querySelector(".user-icon");
      const dropdown = authLink.querySelector(".dropdown");
      if (userIcon && dropdown) {
        userIcon.addEventListener("click", (e) => {
          e.preventDefault();
          dropdown.classList.toggle("active");
        });
      }
    } else {
      // Người dùng chưa đăng nhập
      authLink.innerHTML = '<a href="/login">Đăng Nhập</a>';
      forumLink.style.display = "none";
      adminApproveLink.style.display = "none";
    }
  }
}

// Hàm đăng xuất
function logout() {
  localStorage.removeItem("username");
  localStorage.removeItem("role");
  localStorage.removeItem("userId");
  window.location.href = "/login";
}

// Gọi hàm cập nhật navbar khi trang tải
document.addEventListener("DOMContentLoaded", updateNavbar);
