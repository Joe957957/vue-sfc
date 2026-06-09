<template>
  <header class="navbar">
      <div class="logo">SUPERCELL STORE</div>
      <nav class="nav-links">
          <a href="#">遊戲</a>
          <a href="#">創作者</a>
          <a href="#">支援</a>
      </nav>
      <div class="action-btn">
          <button class="register-btn">註冊</button>
      </div>
  </header>
</template>

<style scoped>
/* --- 導覽列 (Flexbox 排版) --- */
.navbar {
    display: flex;
    justify-content: space-between; 
    align-items: center; 
    background-color: #121212; /* 更深邃的黑 */
    padding: 16px 40px;
    color: white;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); /* 導覽列加上微陰影 */
}

.logo {
    font-size: 22px;
    font-weight: 900;
    letter-spacing: 1.5px;
}

.nav-links {
    display: flex;
    gap: 30px;
}

.nav-links a {
    color: #a0a0a0;
    text-decoration: none;
    font-weight: bold;
    font-size: 15px;
    transition: color 0.3s ease;
}

.nav-links a:hover {
    color: #ffffff;
}

.register-btn {
    background-color: #1890ff; /* Supercell 常見的亮藍色 */
    color: white;
    border: none;
    padding: 10px 24px;
    border-radius: 8px; /* 圓角按鈕 */
    font-weight: bold;
    cursor: pointer;
    transition: transform 0.1s, background-color 0.2s;
}

.register-btn:active {
    transform: scale(0.95); /* 點擊時有縮小的回饋感 */
}

/* --- 手機版響應式設計 (RWD) --- */
@media (max-width: 768px) {
    .navbar {
        padding: 15px 20px;
    }
    .nav-links {
        display: none; 
    }
}
</style>
