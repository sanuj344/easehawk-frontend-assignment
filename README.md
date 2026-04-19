# 🚀 Moxsend Frontend Assignment

A modern, clean, and responsive frontend UI built for the **Moxsend Email Generation Flow**.

This project simulates an AI-powered email generation tool with a focus on **UX simplicity**, **clarity**, and **real SaaS-like experience** using **mock data**.

---

## ✨ Features

### 📝 Input Section

* Textarea to describe product & audience
* "Generate Email" button
* Button disabled when input is empty

---

### 📧 Output Section

* Generated email content
* Multiple subject line suggestions
* Personalized opening lines
* Clean card-based layout

---

### ⏳ Loading & UX (Critical)

* Loading state with spinner/skeleton
* Disabled actions during processing
* Basic error handling
* Smooth transitions

---

### 🔁 Multiple Variations

* Displays 2–3 email variations
* Each variation in a separate card
* Clear visual hierarchy

---

### 🔧 Iteration Feature

* "Improve this email" functionality
* Shows **Before vs After** comparison
* Helps simulate iterative AI workflow

---

### 📂 CSV Upload UI

* Upload CSV file
* Preview uploaded data in table format
* Display generated outputs per row
* Uses mock data for simulation

---

## 🎨 UI & Design

* Light theme ☀️
* Clean and minimal SaaS-style design
* Fully responsive (mobile + desktop)
* Built with Tailwind CSS
* Focused on non-technical user usability

---

## 🛠️ Tech Stack

* **React (Vite)**
* **Tailwind CSS**
* **JavaScript (ES6+)**

---

## 📁 Project Structure

```bash
src/
 ├── components/      # Reusable UI components
 ├── features/        # Feature-based modules (email flow)
 ├── pages/           # Page-level components
 ├── hooks/           # Custom React hooks
 ├── utils/           # Utility functions
 ├── data/            # Mock data (hardcoded)
 └── App.jsx
```

---

## 📦 Data Handling

* Uses **hardcoded mock data**
* Simulates API calls using `setTimeout`
* No backend integration

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/awk-frontend-assignment.git
cd awk-frontend-assignment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## 🌐 Live Demo

👉 https://easehawk-frontend-assignment.vercel.app/

---

## 📌 Notes

* This project focuses on **frontend UX and structure**
* All data is mocked for demonstration purposes
* Designed to resemble a real-world SaaS product

---

## 🙌 Author

**Sanuj**

---

## 💡 Future Improvements

* Real API integration
* Authentication system
* Export emails functionality
* Better state management (Redux/Zustand)
* Advanced animations

---
