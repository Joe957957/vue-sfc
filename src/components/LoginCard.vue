<script setup>
import { ref } from 'vue'

const showPassword = ref(false)
</script>

<template>
  <main class="login-container">
      <div class="login-card">
          <h2>登入您的帳號</h2>
          <form action="/fake-login-endpoint" method="POST" class="login-form">
              
              <div class="input-group">
                  <label for="username">電子郵件</label>
                  <input type="email" id="username" name="username" placeholder="請輸入 Email" required>
              </div>
              
              <div class="input-group">
                  <label for="password">密碼</label>
                  <input :type="showPassword ? 'text' : 'password'" id="password" name="password" placeholder="請輸入密碼" required>
                  
                  <div class="checkbox-group">
                      <input type="checkbox" id="togglePassword" v-model="showPassword">
                      <label for="togglePassword">顯示密碼</label>
                  </div>
              </div>
              
              <button type="submit" class="submit-btn">登入</button>
          </form>
      </div>
  </main>
</template>

<style scoped>
/* --- 登入表單區塊 (Flexbox 排版) --- */
.login-container {
    display: flex;
    justify-content: center; 
    align-items: center; 
    min-height: 85vh; 
}

.login-card {
    background-color: white;
    padding: 45px 35px;
    border-radius: 20px; /* 大圓角，增加遊戲感 */
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); /* 更柔和且大範圍的陰影 */
    width: 100%;
    max-width: 380px; 
}

.login-card h2 {
    text-align: center;
    margin-top: 0;
    margin-bottom: 30px;
    color: #222;
    font-size: 24px;
    letter-spacing: 0.5px;
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: 22px;
}

.input-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.input-group label {
    font-size: 14px;
    font-weight: bold;
    color: #444;
}

.input-group input[type="email"],
.input-group input[type="password"],
.input-group input[type="text"] {
    padding: 14px;
    border: 2px solid #e0e0e0; /* 較粗的邊框 */
    border-radius: 10px; /* 輸入框也配合大圓角 */
    font-size: 16px;
    transition: border-color 0.3s ease;
    outline: none;
    box-sizing: border-box;
}

/* 當點擊輸入框時，邊框會變藍色 */
.input-group input[type="email"]:focus,
.input-group input[type="password"]:focus,
.input-group input[type="text"]:focus {
    border-color: #1890ff; 
}

.checkbox-group {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
}

.checkbox-group label {
    font-size: 13px;
    font-weight: normal;
    color: #666;
    cursor: pointer;
}

.submit-btn {
    background-color: #1890ff;
    color: white;
    border: none;
    padding: 16px;
    border-radius: 10px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 15px;
    box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3); /* 按鈕自帶發光陰影 */
    transition: background-color 0.2s, transform 0.1s;
}

.submit-btn:hover {
    background-color: #0076e6;
}

.submit-btn:active {
    transform: scale(0.98); /* 點擊回饋 */
}

/* --- 手機版響應式設計 (RWD) --- */
@media (max-width: 768px) {
    .login-card {
        padding: 35px 25px;
        margin: 0 20px;
        border-radius: 16px;
    }
}
</style>
