// 公共脚本：导航高亮、查询参数解析、简单渲染工具

function setActiveNav(key) {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach((item) => {
    if (item.dataset.key === key) {
      item.classList.add("active");
    }
  });
}

function getQuery() {
  const params = new URLSearchParams(window.location.search);
  const result = {};
  params.forEach((value, key) => {
    result[key] = value;
  });
  return result;
}

function requestJson(url, body) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  }).then((res) => res.json());
}

function createCell(text, className) {
  const td = document.createElement("td");
  if (className) td.className = className;
  td.textContent = text;
  return td;
}

// 退出账号：统一处理带 data-logout 的链接
document.addEventListener("click", (event) => {
  const target = event.target;
  if (target && target.matches("[data-logout]")) {
    event.preventDefault();
    requestJson("/api/unbalanced/logout.do", {}).then(() => {
      window.location.href = "/pc/";
    });
  }
  if (target && target.matches("[data-profile]")) {
    event.preventDefault();
    openProfileModal();
  }
});

let profileModal = null;
let profileUser = null;

function openProfileModal() {
  if (!profileModal) {
    profileModal = document.createElement("div");
    profileModal.className = "overlay";
    profileModal.innerHTML = `
      <div class="modal">
        <div class="modal-title">个人信息</div>
        <div class="form-grid">
          <div class="form-label">激活码</div>
          <input id="pm-userKey" class="form-input" readonly />

          <div class="form-label">账号</div>
          <input id="pm-username" class="form-input" readonly />

          <div class="form-label"><span class="login-required">*</span>密码</div>
          <div class="input-with-icon">
            <input id="pm-password" class="form-input" type="password" />
            <button class="icon-btn" type="button" id="pm-toggle">显示</button>
          </div>

          <div class="form-label">角色</div>
          <input id="pm-role" class="form-input" readonly />

          <div class="form-label">邮箱</div>
          <input id="pm-email" class="form-input" />

          <div class="form-label">今日登录次数</div>
          <input id="pm-loginCount" class="form-input" readonly />

          <div class="form-label">激活状态</div>
          <input id="pm-status" class="form-input" readonly />

          <div class="form-label">邮箱通知</div>
          <div class="form-radio">
            <label><input type="radio" name="pm-emailNotify" value="0" /> 关闭</label>
            <label><input type="radio" name="pm-emailNotify" value="1" /> 开启</label>
          </div>

          <div class="form-label">登录时间</div>
          <input id="pm-loginTime" class="form-input" readonly />

          <div class="form-label">创建时间</div>
          <input id="pm-createTime" class="form-input" readonly />
        </div>

        <div class="modal-actions">
          <button class="btn-outline" type="button" id="pm-cancel">取消</button>
          <button class="button" type="button" id="pm-save">修改</button>
        </div>
      </div>
    `;
    document.body.appendChild(profileModal);

    profileModal.querySelector("#pm-cancel").addEventListener("click", closeProfileModal);
    profileModal.querySelector("#pm-save").addEventListener("click", saveProfile);
    profileModal.querySelector("#pm-toggle").addEventListener("click", () => {
      const input = document.getElementById("pm-password");
      const toggle = document.getElementById("pm-toggle");
      if (input.type === "password") {
        input.type = "text";
        toggle.textContent = "隐藏";
      } else {
        input.type = "password";
        toggle.textContent = "显示";
      }
    });
  }

  profileModal.style.display = "flex";
  requestJson("/api/unbalanced/getuser.do", { userkey: "demo" }).then((data) => {
    profileUser = data.user || {};
    document.getElementById("pm-userKey").value = profileUser.user_key || "";
    document.getElementById("pm-username").value = profileUser.username || "";
    document.getElementById("pm-password").value = profileUser.password || "";
    document.getElementById("pm-role").value = profileUser.role || "普通账号";
    document.getElementById("pm-email").value = profileUser.email || "";
    document.getElementById("pm-loginCount").value = String(profileUser.loginCount || 0);
    document.getElementById("pm-status").value = profileUser.status || "已激活";
    document.getElementById("pm-loginTime").value = profileUser.login_time || "";
    document.getElementById("pm-createTime").value = profileUser.create_time || "";

    const notifyRadios = profileModal.querySelectorAll("input[name='pm-emailNotify']");
    notifyRadios.forEach((radio) => {
      radio.checked = radio.value === String(profileUser.emailNotify || "0");
    });
  });
}

function closeProfileModal() {
  if (profileModal) {
    profileModal.style.display = "none";
  }
}

function saveProfile() {
  const password = document.getElementById("pm-password").value.trim();
  const email = document.getElementById("pm-email").value.trim();
  const emailNotify = profileModal.querySelector("input[name='pm-emailNotify']:checked")?.value || "0";

  if (!password) {
    alert("密码不能为空");
    return;
  }

  requestJson("/api/unbalanced/updateUser.do", {
    password,
    email,
    emailNotify
  }).then((data) => {
    if (!data.ok) {
      alert(data.message || "修改失败");
      return;
    }

    if (data.passwordChanged) {
      alert("密码修改成功，请重新登录");
      window.location.href = "/pc/";
      return;
    }

    alert("修改成功");
    closeProfileModal();
  });
}
