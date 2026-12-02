🌐 [English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Tiếng Việt](README.vi.md) · [ภาษาไทย](README.th.md) · [Bahasa Indonesia](README.id.md)

# JCode JLPT Lite — 开源离线日语热身刷题与真题索引

**[JCode JLPT 官方真题库](https://jlpt.toolyoyo.com)** 的开源离线免费版：保留同款「日本語学習帳」暖白界面，内置 250 道原创高频题、每日 10 题打卡、本地错题重练与自定义 JSON 导题，无需服务器即可离线使用。

- **在线体验（GitHub Pages）：** [https://yentownj.github.io/jlpt-study-guide](https://yentownj.github.io/jlpt-study-guide)
- **官方完整版（117 套历年真题 + 原声听力）：** [https://jlpt.toolyoyo.com](https://jlpt.toolyoyo.com)

---

## ✨ 开源离线版包含的免费功能

1. **10 套开源完整真题（N5–N1 每级 2 套日期最旧真题，共 1,007 题）：**
   - `N5-2010-00`、`N5-2012-12`
   - `N4-2010-00`、`N4-2012-00`
   - `N3-2010-07`、`N3-2010-12`
   - `N2-2010-07`、`N2-2010-12`
   - `N1-2010-07`、`N1-2010-12`
   - 支持离线直接做题、对照原卷扫描图与即时判分。*（原声听力与逐题详细解析请前往 `https://jlpt.toolyoyo.com`。）*
2. **JLPT 考试倒计时（N5–N1）：** 自动识别本地时区，精确倒数下一次 7 月 / 12 月考试。
3. **250 道原创练习题（N5–N1 每级 50 题）：** 支持「每日 10 题」热身打卡与即时判分。*（逐题详细解析仅在 `https://jlpt.toolyoyo.com` 官方版提供。）*
4. **本地错题重练：** 做错的题目自动存入浏览器本地（支持断网离线使用），随时集中重刷并标记已掌握。
5. **AI 专属练习生成器（零基础可用）：** 选好级别和题型后一键复制指令发给 DeepSeek / 豆包 / ChatGPT，把回复粘贴回来即可自动识别并生成互动练习题。
6. **117 套历年真题目录索引（2010–2026）：** 支持按级别、年代、关键词检索，一键跳转 [JCode 官方云端版](https://jlpt.toolyoyo.com) 查看其余 107 套更新年份真题与原声听力。

---

## 📊 开源离线版 vs 官方云端版对比

| 功能 | 开源离线版 (`jlpt-study-guide`) | 官方云端版 (`https://jlpt.toolyoyo.com`) |
| :--- | :---: | :---: |
| 「日本語学習帳」暖白 UI + 中英双语切换 | ✅ | ✅ |
| JLPT N5–N1 考试倒计时 | ✅ | ✅ |
| 250 道原创每日 10 题 + 即时判分 | ✅ | ✅ |
| 原创逐题详细解析 | — | ✅ |
| 本地错题本与重练 | ✅ | ✅ |
| AI 专属练习生成器（复制指令 + 自动解析开刷） | ✅ | — |
| **每级 2 套最旧真题（共 10 套 · 1,007 题 + 原卷图）** | ✅ 离线直接做题与判分 | ✅ + 听力与详细解析 |
| **其余 107 套历年真题原卷图片 + 原声听力（2011–2026）** | 🔗 仅索引跳转 | ✅ 永久免费查看与收听 |
| **每级 2 套最旧免费交互模考（共 10 套）** | ✅ 离线直接做题与判分 | ✅ 免费自动判分 + 听力 + 解析 |
| **全套自动判分、逐题解析与多端模考** | — | ✅ 会员解锁 |

---

## 🚀 零基础 10 秒上手

### 方式一：下载后直接离线使用（适合所有日语学习者）
1. 点击本页面右上角绿色 **`Code` → `Download ZIP`** 下载压缩包并解压。
2. 直接双击打开 **`index.html`**，无需安装任何软件，断网也能在浏览器刷题。

### 方式二：一键部署属于自己的在线版
- **Cloudflare Pages：** Fork 本仓库后接入 Cloudflare Pages，构建命令留空，输出目录填 `/` 即可。
- **Vercel 一键部署：** [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyentownj%2Fjlpt-study-guide)

---

## 📚 仓库内附带学习资料

- [`data/open-exams.json`](data/open-exams.json) — 每级 2 套最旧真题数据（共 10 套，1,007 题，不含解析）。
- [`data/daily-bank.json`](data/daily-bank.json) — 250 道原创 N5–N1 练习题（题干、选项与标准答案）。
- [`EXAMS.md`](EXAMS.md) — 117 套 2010–2026 历年真题直达目录。
- [`study-tracker.csv`](study-tracker.csv) — 可导入 Excel / Google Sheets / Notion 的刷题打卡表。
- [`ROADMAP.md`](ROADMAP.md) — 12 周 JLPT 备考路线图。

---

## ⚖️ 版权说明

本开源仓库仅包含**原创高频练习题、纯前端工具与真题元数据索引**。JLPT 官方历年真题原卷与听力音频版权归日本国际交流基金与 JEES 所有，不托管于本仓库。
