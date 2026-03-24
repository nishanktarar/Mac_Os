# 🍎 MacOS UI Clone (React + Vite)

A modern **MacOS-inspired desktop UI** built using **React** and **Vite**.
This project simulates real OS behavior like window management, dock interactions, and app launching.

---

## 🚀 Features

* 🖥️ **Draggable & Resizable Windows** (using `react-rnd`)
* 🔴 **Close Window**
* 🟡 **Minimize Window (restore from dock)**
* 🟢 **Maximize / Restore Window**
* 🧠 Smart state management for each window
* 📂 Multiple apps:

  * GitHub Projects Viewer
  * Notes App
  * Terminal (CLI)
  * Spotify Embed
* 🧭 Dock with clickable apps (like macOS)
* 🌐 External app links (Gmail, Calendar, LinkedIn)

---

## 🛠️ Tech Stack

* ⚛️ React
* ⚡ Vite
* 🎨 SCSS
* 📦 react-rnd

---

## 📦 Installation & Setup

1. **Clone the repository**

```bash
git clone <your-repo-link>
cd <project-folder>
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the project**

```bash
npm run dev
```

4. Open in browser:

```
http://localhost:5173
```

---

## 🧠 How It Works

* Each window has its own state:

  * `open`
  * `minimized`
  * `maximized`
* Central state is managed in `App.jsx`
* `MacWindow.jsx` acts as a reusable window wrapper
* Dock controls window visibility and restore behavior

---

## 🎯 Key Learnings

* Managing complex UI state in React
* Building reusable components
* Simulating OS-level interactions in frontend
* Handling drag, resize, and dynamic layouts

---

##

## 👨‍💻 Author

**Nishank Tarar**

* LinkedIn: https://in.linkedin.com/in/nishanktarar
