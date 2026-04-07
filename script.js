// 選取網頁上的密碼輸入框和核取方塊
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

// 監聽核取方塊的「狀態改變」事件
togglePassword.addEventListener('change', function () {
    if (this.checked) {
        // 如果打勾，顯示明文
        passwordInput.type = 'text'; 
    } else {
        // 如果取消打勾，隱藏為星號
        passwordInput.type = 'password'; 
    }
});