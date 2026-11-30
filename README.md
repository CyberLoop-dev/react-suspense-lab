<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:a78bfa&height=180&section=header&text=React%20Suspense%20Lab&fontSize=34&fontColor=ffffff" width="100%" alt="React Suspense Lab banner"></p>
<p align="center"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&pause=1000&color=a78bfa&center=true&vCenter=true&width=680&lines=See%20lazy%20modules%20and%20fallback%20UI%20in%20action" alt="Animated project tagline"></p>
<p align="center"><img src="assets/mark.svg" width="100" alt="React Suspense Lab custom mark"></p>
<p align="center"><img src="https://img.shields.io/github/license/CyberLoop-dev/react-suspense-lab?style=flat-square" alt="License"><img src="https://img.shields.io/github/languages/top/CyberLoop-dev/react-suspense-lab?style=flat-square" alt="Language"><img src="https://img.shields.io/github/stars/CyberLoop-dev/react-suspense-lab?style=flat-square" alt="Stars"><img src="https://img.shields.io/github/last-commit/CyberLoop-dev/react-suspense-lab?style=flat-square" alt="Last commit"></p>

## 🧭 Overview
A small React and TypeScript learning project showing how a lazily imported component can suspend rendering while its module is loading. The fallback is visible for a short demonstration delay.

## ✨ Features
- ⚛️ Load a component through a dynamic import only after a button click.
- ⏳ Display a Suspense fallback while the lazy promise is pending.
- 🧩 Replace the fallback with the loaded component when it resolves.
- 🧠 Read a short explanation of the loading sequence.
- 📦 Build the project with Vite and TypeScript.

## 🎬 Demo
No hosted demo is published. Run the project locally using the steps below; all processing stays on your device.

## 🚀 Quick Start
Requires Node.js 18 or newer.
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally [http://127.0.0.1:5173](http://127.0.0.1:5173)).

## 🧰 Tech Stack
- React 18 and TypeScript
- Vite development server and build
- CSS; no application backend

## 🗂️ Folder Structure
```text
react-suspense-lab/
├── assets/mark.svg
├── src/
│   ├── App.tsx
│   ├── LazyPanel.tsx
│   ├── main.tsx
│   └── styles.css
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## 🗺️ Roadmap
- [ ] Add two independent lazy modules with separate boundaries.
- [ ] Compare nested and shared Suspense fallbacks.
- [ ] Add an error boundary for rejected imports.

## 🤝 Contributing
Issues and pull requests are welcome. Keep changes small, document behavior, and add tests for new logic where practical.

## 📄 License
Released under the [MIT License](LICENSE).

<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:a78bfa,100:111827&height=100&section=footer" width="100%" alt="Footer wave"></p>
