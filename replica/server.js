// 最简 Node.js 后端：同时提供静态页面和接口数据
// 目标：与抓包接口路径一致，便于前端直接调用

const http = require("http");
const fs = require("fs");
const path = require("path");

const HOST = "127.0.0.1";
const PORT = 5500;
const PUBLIC_DIR = path.join(__dirname, "public");

const SAMPLE_LIST = [
  {
    gsd: "川M",
    tqbh: 100006,
    hxkgsl: 7,
    azdd: "四川省资阳市雁江区迎接镇杨麻沟 1大河村6社1-100kVA",
    bz: "XT",
    yc: 0
  },
  {
    gsd: "滇A",
    tqbh: 100006,
    hxkgsl: 7,
    azdd: "云南省昆明市呈贡区万溪冲村4号变-500kVA",
    bz: "炫通",
    yc: 0
  },
  {
    gsd: "黔A",
    tqbh: 100001,
    hxkgsl: 8,
    azdd: "贵州省贵阳市花溪区泡木湾58号泡木湾-400kVA",
    bz: "XT",
    yc: 1
  },
  {
    gsd: "黔A",
    tqbh: 100002,
    hxkgsl: 9,
    azdd: "贵阳市花溪区麦坪镇麦坪村 麦坪石头站-400kVA",
    bz: "XT",
    yc: 0
  }
];

const DETAIL_ROWS = [
  { lLabel: "归属地", lValue: "川M", rLabel: "地区编号", rValue: "100006" },
  { lLabel: "在线状况", lValue: "在线", rLabel: "CCID", rValue: "898608501224D0262629" },
  { lLabel: "信道", lValue: "2", rLabel: "CT", rValue: "40" },
  { lLabel: "光伏逆流控制", lValue: "启动", rLabel: "变压器容量(kVA)", rValue: "100" },
  { lLabel: "负载率限值(%)", lValue: "10", rLabel: "换相间隔时间(min)", rValue: "5" },
  { lLabel: "报警时间", lValue: "2025-12-20 10:19:53", rLabel: "不平衡度限值(%)", rValue: "10" },
  { lLabel: "指令阈值", lValue: "10", rLabel: "最小换相电流(A)", rValue: "2" },
  { lLabel: "开关数量", lValue: "7", rLabel: "零线电流限值(A)", rValue: "5.48595" },
  { lLabel: "自适应", lValue: "启用", rLabel: "电压优先", rValue: "启用" },
  { lLabel: "运行模式", lValue: "手动", rLabel: "召测时间", rValue: "2026-04-14 04:07:06" },
  { lLabel: "创建时间", lValue: "2025-12-19 17:42:42", rLabel: "最后通讯时间", rValue: "2026-04-17 10:30:54" },
  { lLabel: "安装地点", lValue: "四川省资阳市雁江区迎接镇杨麻沟 1大河村6社", rLabel: "备注", rValue: "XT" }
];

const SWITCH_LIST = [
  { phase: "C相", time: "2026-04-17 10:29:23", status: "运行正常", current: "0.167A", va: "246.676V", vb: "244.673V", vc: "243.602V", flow: "系统供电", count: 1829 },
  { phase: "C相", time: "2026-04-17 10:29:30", status: "运行正常", current: "0.472A", va: "246.099V", vb: "245.058V", vc: "242.438V", flow: "系统供电", count: 2126 },
  { phase: "C相", time: "2026-04-17 10:29:40", status: "运行正常", current: "1.466A", va: "246.982V", vb: "245.172V", vc: "239.827V", flow: "系统供电", count: 2125 },
  { phase: "C相", time: "2026-04-17 10:29:50", status: "运行正常", current: "3.745A", va: "247.310V", vb: "244.114V", vc: "240.568V", flow: "系统供电", count: 1934 },
  { phase: "C相", time: "2026-04-17 10:29:58", status: "运行正常", current: "0.164A", va: "246.248V", vb: "244.418V", vc: "242.265V", flow: "系统供电", count: 1725 },
  { phase: "C相", time: "2026-04-17 10:30:08", status: "运行正常", current: "0.377A", va: "246.750V", vb: "245.555V", vc: "241.230V", flow: "系统供电", count: 1719 },
  { phase: "C相", time: "2026-04-17 10:30:18", status: "运行正常", current: "0.539A", va: "246.343V", vb: "246.047V", vc: "241.749V", flow: "系统供电", count: 2072 }
];

const USER_DATA = {
  user_key: "2e44b62da4d7408ab8622cc4c5a12c56",
  username: "xt",
  password: "xuantong123",
  role: "普通账号",
  email: "",
  loginCount: 3,
  status: "已激活",
  emailNotify: "1",
  login_time: "2026-04-17 10:30:26",
  create_time: "2024-11-04 10:22:43"
};

function sendJson(res, data) {
  const body = JSON.stringify(data);
  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(body);
}

function getContentType(ext) {
  switch (ext) {
    case ".html": return "text/html; charset=utf-8";
    case ".css": return "text/css; charset=utf-8";
    case ".js": return "application/javascript; charset=utf-8";
    default: return "application/octet-stream";
  }
}

function serveStatic(req, res) {
  let reqPath = decodeURIComponent(req.url.split("?")[0]);
  if (reqPath === "/") reqPath = "/pc/";
  if (reqPath.endsWith("/")) reqPath += "index.html";

  const filePath = path.join(PUBLIC_DIR, reqPath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    res.writeHead(200, { "Content-Type": getContentType(path.extname(filePath)) });
    res.end(data);
  });
}

function collectBody(req, callback) {
  let raw = "";
  req.on("data", (chunk) => { raw += chunk; });
  req.on("end", () => {
    let body = {};
    try {
      body = JSON.parse(raw || "{}");
    } catch (err) {
      body = {};
    }
    callback(body);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    sendJson(res, { ok: true });
    return;
  }

  if (req.url.startsWith("/api/unbalanced/")) {
    collectBody(req, (body) => {
      switch (req.url) {
        case "/api/unbalanced/login.do": {
          const ok = body.username === USER_DATA.username && body.password === USER_DATA.password;
          if (ok) {
            sendJson(res, { style: 0, user: { username: USER_DATA.username, user_key: USER_DATA.user_key } });
          } else {
            sendJson(res, { style: 1, message: "账号或密码错误" });
          }
          break;
        }
        case "/api/unbalanced/logout.do": {
          sendJson(res, { ok: true });
          break;
        }
        case "/api/unbalanced/updateUser.do": {
          const passwordChanged = !!(body.password && body.password !== USER_DATA.password);
          if (body.password) {
            USER_DATA.password = body.password;
          }
          if (typeof body.email === "string") {
            USER_DATA.email = body.email;
          }
          if (body.emailNotify === "0" || body.emailNotify === "1") {
            USER_DATA.emailNotify = body.emailNotify;
          }
          sendJson(res, { ok: true, passwordChanged });
          break;
        }
        case "/api/unbalanced/getCityAreaAll.do": {
          sendJson(res, { list: ["河北省", "四川省", "云南省", "贵州省"] });
          break;
        }
        case "/api/unbalanced/getgsdlist.do": {
          sendJson(res, { tqlist: SAMPLE_LIST, tqlistcount: SAMPLE_LIST.length });
          break;
        }
        case "/api/unbalanced/getTqListByAddress.do": {
          const keyword = (body.azdd || "").trim();
          const list = SAMPLE_LIST.filter((item) => item.azdd.includes(keyword));
          sendJson(res, { tqlist: list, tqlistcount: list.length });
          break;
        }
        case "/api/unbalanced/getYcGsdList.do": {
          const list = SAMPLE_LIST.filter((item) => item.yc === 1);
          sendJson(res, { tqlist: list, tqlistcount: list.length });
          break;
        }
        case "/api/unbalanced/getdetaild.do": {
          sendJson(res, {
            title: "川M-100006:四川省资阳市雁江区迎接镇杨麻沟 1大河村6社 - 100kVA",
            rows: DETAIL_ROWS
          });
          break;
        }
        case "/api/unbalanced/getmajor.do": {
          sendJson(res, { ok: true });
          break;
        }
        case "/api/unbalanced/gethxqdata.do": {
          sendJson(res, { list: SWITCH_LIST });
          break;
        }
        case "/api/unbalanced/gethxqDlqs.do": {
          sendJson(res, { ok: true });
          break;
        }
        case "/api/unbalanced/getnowi.do": {
          const labels = [
            "00:15", "01:00", "01:45", "02:30", "03:15", "04:00",
            "04:45", "05:30", "06:15", "07:00", "07:45", "08:30",
            "09:15", "10:00", "10:45"
          ];
          sendJson(res, {
            labels,
            Ia: [8, 6, 5, 5, 6, 9, 7, 6, 8, 25, 10, 6, 8, 7, 12],
            Ib: [4, 3, 3, 3, 4, 5, 4, 3, 5, 8, 5, 4, 4, 3, 5],
            Ic: [6, 5, 6, 5, 6, 7, 6, 6, 7, 12, 8, 9, 10, 6, 8],
            In: [3, 2, 2, 2, 3, 3, 2, 2, 3, 6, 4, 3, 4, 3, 5],
            Ua: [245, 245, 245, 245, 246, 246, 245, 245, 245, 245, 245, 245, 245, 245, 245],
            Ub: [245, 245, 244, 244, 244, 244, 244, 244, 244, 244, 244, 244, 244, 244, 244],
            Uc: [245, 245, 245, 245, 245, 245, 245, 245, 245, 245, 245, 245, 245, 245, 245],
            PFa: [0.91, 0.92, 0.92, 0.93, 0.93, 0.94, 0.93, 0.92, 0.92, 0.95, 0.94, 0.93, 0.93, 0.92, 0.94],
            PFb: [0.88, 0.89, 0.89, 0.9, 0.9, 0.91, 0.9, 0.89, 0.89, 0.92, 0.91, 0.9, 0.9, 0.89, 0.91],
            PFc: [0.9, 0.9, 0.91, 0.91, 0.92, 0.92, 0.92, 0.91, 0.91, 0.93, 0.92, 0.92, 0.92, 0.91, 0.93],
            beta: [50.5, 51.0, 50.8, 50.9, 51.2, 51.4, 51.1, 50.7, 50.9, 50.6, 50.8, 50.9, 51.0, 50.7, 51.1],
            lambda: [0.1, 0.12, 0.11, 0.1, 0.09, 0.08, 0.09, 0.1, 0.11, 0.1, 0.09, 0.1, 0.1, 0.11, 0.09]
          });
          break;
        }
        case "/api/unbalanced/getevent.do": {
          sendJson(res, { acount: 0, hxeventList: [] });
          break;
        }
        case "/api/unbalanced/getDlNotify.do": {
          sendJson(res, { acount: 0, List: [], status: 0 });
          break;
        }
        case "/api/unbalanced/getuser.do": {
          sendJson(res, { user: USER_DATA });
          break;
        }
        default: {
          sendJson(res, { ok: false, message: "Unknown API" });
          break;
        }
      }
    });
    return;
  }

  serveStatic(req, res);
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
