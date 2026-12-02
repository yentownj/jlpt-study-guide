🌐 [English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Tiếng Việt](README.vi.md) · [ภาษาไทย](README.th.md) · [Bahasa Indonesia](README.id.md)

# JCode JLPT Lite — Open-Source Offline JLPT Practice & Past Papers Index

An open-source, offline-first **JLPT (N5–N1)** study web app — the free core edition of **[JCode JLPT](https://jlpt.toolyoyo.com)**.

- **Try Online (GitHub Pages):** [https://yentownj.github.io/jlpt-study-guide](https://yentownj.github.io/jlpt-study-guide)
- **Full Cloud Edition (117 Official Past Papers + Audio):** [https://jlpt.toolyoyo.com](https://jlpt.toolyoyo.com)

---

## ✨ What's Included in the Open-Source Offline Edition

1. **10 Full Open-Source Past Papers (2 Oldest per Level N5–N1, 1,007 Questions):**
   - `N5-2010-00`, `N5-2012-12`
   - `N4-2010-00`, `N4-2012-00`
   - `N3-2010-07`, `N3-2010-12`
   - `N2-2010-07`, `N2-2010-12`
   - `N1-2010-07`, `N1-2010-12`
   - Includes full structured questions, original exam page scans, and instant auto-grading offline. *(Listening audio and detailed explanations are hosted on `https://jlpt.toolyoyo.com`.)*
2. **JLPT Exam Countdown (N5–N1):** Timezone-aware countdown to the next July / December JLPT exam.
3. **250 Original Practice Questions (50 per level N5–N1):** Instant right/wrong grading and Daily 10 warm-up streak tracking. *(Detailed explanations are exclusive to `https://jlpt.toolyoyo.com`.)*
4. **Local Mistake Review:** Wrong answers are automatically saved in your browser (`localStorage`) for offline retry.
5. **AI Practice Generator (No Coding Needed):** Pick your JLPT level & topic, copy the 1-click prompt to ChatGPT / DeepSeek / Claude, and paste the reply back to practice interactively offline.
6. **117 Official Past Papers Index (2010–2026):** Searchable catalog linking directly to the remaining 107 newer papers, original listening audio, and explanations on [JCode JLPT](https://jlpt.toolyoyo.com).

---

## 📊 Open-Source Lite vs. JCode Cloud Edition

| Feature | Open-Source Offline (`jlpt-study-guide`) | Official Cloud (`https://jlpt.toolyoyo.com`) |
| :--- | :---: | :---: |
| «日本語学習帳» Warm-White UI & CN/EN Switch | ✅ | ✅ |
| JLPT N5–N1 Exam Countdown | ✅ | ✅ |
| 250 Original Daily 10 Questions (Instant Grading) | ✅ | ✅ |
| Detailed Question-by-Question Explanations | — | ✅ |
| Local Mistake Review (`localStorage`) | ✅ | ✅ |
| AI Custom Practice Generator (Prompt + Auto-Parse) | ✅ | — |
| **10 Oldest Past Papers (2 per level, 1,007 Qs + Scans)** | ✅ Playable Offline | ✅ + Audio & Explanations |
| **107 Newer Past Papers (2011–2026) Scans & Audio** | 🔗 Index Only | ✅ Free Scans & Audio |
| **Free Interactive Mock Exam (2 oldest per level, 10 total)** | ✅ Playable Offline | ✅ Free Auto-Grading + Audio |
| **Full Auto-Grading, Timed Mock & Cloud Sync** | — | ✅ Member Unlock |

---

## 🚀 Quick Start (Zero Coding Required)

### Option 1: Use Offline on Your Computer
1. Click **Code → Download ZIP** at the top right of this repository and unzip it.
2. Double-click **`index.html`** — it runs directly in any browser without installing Node.js, Python, or Docker.

### Option 2: Self-Host in 1 Click
- **Cloudflare Pages:** Connect this repo (or fork it) with build command *(none)* and output directory `/`.
- **Vercel:** [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyentownj%2Fjlpt-study-guide)

---

## 📚 Study Resources in This Repo

- [`data/open-exams.json`](data/open-exams.json) — 10 oldest JLPT past papers (2 per level N5–N1, 1,007 questions, no explanations).
- [`data/daily-bank.json`](data/daily-bank.json) — 250 open-source JLPT N5–N1 practice questions (question, options, and answer key).
- [`EXAMS.md`](EXAMS.md) — Direct index of all 117 JLPT N5–N1 past papers (2010–2026).
- [`study-tracker.csv`](study-tracker.csv) — Importable CSV tracker for Excel, Google Sheets, and Notion.
- [`ROADMAP.md`](ROADMAP.md) — 12-week JLPT study roadmap.

---

## ⚖️ Copyright Notice

This repository contains **only original practice questions, study tools, and metadata links**. Official JLPT past exam papers, page scans, and listening audio are copyrighted by the Japan Foundation and JEES and are not hosted in this repository.
