# 📊 Fed Watch Dashboard

A modern, responsive React dashboard that consumes and normalizes a mock Federal Reserve economic data feed, applies business rules, and presents actionable insights for retail investors.

## 📸 Dashboard Preview

![Dashboard](./screenshots/dashboard.png)

The application is built using **React**, **Vite**, and **Tailwind CSS**, with a focus on clean architecture, performance optimization, and reusable components.

---

## 🚀 Features

### Data Normalization

- Handles multiple timestamp formats
  - ISO Date Strings
  - Unix Timestamps
  - RFC Date Strings
  - Custom Date Formats
- Parses mixed value formats
  - `$1.2B`
  - `950M`
  - `420000`
  - `2.4%`
  - Numeric values

### Business Logic

- Highlights **Inflation** entries that increased by **more than 5%** compared to the previous inflation record.
- Displays a **Good News / Bad News** indicator based on predefined business rules.
- Calculates percentage increase for inflation data.

### Search

- Live search by **Source**
- Case-insensitive
- Supports partial matches

### Live Feed

- Automatically refreshes data every **2 seconds**
- Simulates a continuously updating economic feed

### Performance

- Data normalization before rendering
- `React.memo` for row rendering optimization
- `useMemo` for filtered datasets
- Stable React keys
- Component-based architecture

### UI

- Modern dark theme
- Responsive layout
- Highlighted business signals
- Source badges
- Clean tabular interface

---

## 🛠 Tech Stack

- React 19
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- React Hooks

---

## 📁 Project Structure

```text
src/
│
├── components/
│   ├── Dashboard.jsx
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── Table.jsx
│   ├── TableRow.jsx
│   └── Toggle.jsx
│
├── data/
│   └── sample-data.json
│
├── utils/
│   ├── normalizeData.js
│   ├── parseTimestamp.js
│   ├── parseValue.js
│   └── inflation.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/<your-username>/fed-watch-dashboard.git
```

Navigate into the project

```bash
cd fed-watch-dashboard
```

Install dependencies

```bash
npm install
```

---

## ▶️ Run the Project

Start the development server

```bash
npm run dev
```

Open your browser and navigate to

```
http://localhost:5173
```

---

## 📦 Build for Production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

---

## 📋 Assignment Requirements Covered

| Requirement                       | Status |
| --------------------------------- | :----: |
| Normalize dirty JSON data         |   ✅   |
| Handle mixed timestamp formats    |   ✅   |
| Handle mixed value formats        |   ✅   |
| Live Source Search                |   ✅   |
| Case-insensitive search           |   ✅   |
| Partial search support            |   ✅   |
| Highlight Inflation >5%           |   ✅   |
| Business Logic (Good/Bad News)    |   ✅   |
| Live feed refresh every 2 seconds |   ✅   |
| Dark professional UI              |   ✅   |
| Component-based architecture      |   ✅   |
| Utility functions                 |   ✅   |
| Performance optimizations         |   ✅   |

---

## 💡 Business Rules

### Inflation

- Increase > 5% → 🔴 **Bad News**
- Otherwise → 🟢 **Good News**

### GDP

- 🟢 Good News

### Employment

- 🟢 Good News

### Interest Rates

- 🔴 Bad News

---

## 📈 Performance Optimizations

- Data normalization performed before rendering.
- Memoized row rendering using `React.memo`.
- Efficient filtering using `useMemo`.
- Stable component hierarchy.
- Clean separation of UI and business logic.

---

## 📸 Preview

Fed Watch Dashboard

- Live economic feed
- Search by source
- Inflation alerts
- Business indicators
- Dark financial dashboard UI

---

## 👨‍💻 Author

**Ranvijay Singh**

Frontend Developer

- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

---

## 📄 License

This project was developed as part of a frontend technical assessment and is intended for demonstration purposes.
