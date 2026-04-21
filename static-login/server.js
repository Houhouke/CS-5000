// 一个最简单的 Node.js 后端，不依赖任何第三方库。
// 功能：接收登录请求，判断账号密码是否匹配。

const http = require("http");

const HOST = "127.0.0.1";
const PORT = 3000;

// 允许的账号密码（按需求写死）
const VALID_USERNAME = "xt";
const VALID_PASSWORD = "xuantong123";

// 统一返回 JSON 的小工具
function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    // 允许跨域：让本地 HTML 页面也能请求
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  // 处理浏览器的预检请求（OPTIONS）
  if (req.method === "OPTIONS") {
    sendJson(res, 200, { ok: true });
    return;
  }

  // 只处理 /login 的 POST 请求
  if (req.method === "POST" && req.url === "/login") {
    let raw = "";

    // 接收请求体
    req.on("data", (chunk) => {
      raw += chunk;
    });

    // 请求体接收完毕
    req.on("end", () => {
      let body = {};
      try {
        body = JSON.parse(raw || "{}");
      } catch (err) {
        sendJson(res, 400, { ok: false, message: "JSON 格式错误" });
        return;
      }

      const { username, password } = body;

      // 简单判断账号密码
      if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        sendJson(res, 200, { ok: true, message: "登录成功" });
      } else {
        sendJson(res, 200, { ok: false, message: "账号或密码错误" });
      }
    });

    return;
  }

  // 其他路径统一返回 404
  sendJson(res, 404, { ok: false, message: "Not Found" });
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
