# HR Workflow Builder 🧩

An interactive visual workflow builder designed for HR processes.  
Users can create, connect, and simulate workflows using drag-and-drop nodes like Start, Task, Decision, Approval, Automation, and End.

🔗 Live Demo: https://hr-workflow-sigma.vercel.app

---

## ✨ Features

- Drag & drop node-based workflow creation
- Multiple node types:
  - Start
  - Task
  - Decision (with branching)
  - Approval
  - Automation
  - End
- Connect nodes visually
- Workflow execution simulation (Run button)
- Console logs to trace execution flow
- Save & Load workflow structure (JSON-based)
- Interactive UI using React Flow

---

## 🛠 Tech Stack

- React.js
- Vite
- React Flow
- JavaScript (ES6+)
- HTML5 + CSS3

---

## 🧠 How It Works

1. Add nodes from the sidebar
2. Connect nodes using edges
3. Click "Run" to simulate workflow
4. Decision nodes branch based on logic (true/false)
5. Execution flow is logged in the browser console
## ⚠️ Note

This project intentionally uses mock APIs as per the case study requirement. 
Backend persistence and authentication were not implemented since they were explicitly out of scope.
---

## 📦 Installation

```bash
git clone https://github.com/Soumya763/hr-workflow.git
cd hr-workflow
npm install
npm run dev

