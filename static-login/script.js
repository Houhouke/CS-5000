// 前端登录逻辑：读取输入 -> 发送请求 -> 显示结果

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // 简单的前端校验：空值提示
  if (!username || !password) {
    alert("请先填写账号和密码");
    return;
  }

  // 发送登录请求到本地后端
  fetch("http://127.0.0.1:3000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  })
    .then((res) => res.json())
    .then((data) => {
      // 根据后端返回提示用户
      if (data.ok) {
        alert("登录成功");
      } else {
        alert(data.message || "登录失败");
      }
    })
    .catch(() => {
      alert("无法连接到后端，请确认后端已启动");
    });
});
