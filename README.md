
---

# **README.md (Final Submission Ready)**

# **Student Directory Portal**

A responsive React-based Student Directory Portal built using Vite.
This project displays Active Students and Alumni using reusable components, conditional rendering, and nested lists. Each student is shown using a reusable **StudentCard** component that displays their details, skills, and active/inactive status. The project is deployed online and fully accessible.

---

## **📌 Links**

* **GitHub Repository:** `<your-github-link>`
* **Live Deployment:** `<your-live-link>`

---

## **📦 Component Structure**

### **1. App.jsx**

* Main component of the application.
* Contains arrays of student data for **Active Students** and **Alumni**.
* Renders layout sections:

  * Header
  * Directory Statistics
  * Active Students (using `map()`)
  * Alumni (using `map()`)
  * Footer
* Calculates:

  * Total students
  * Count of active vs alumni
  * Most common skill among all students

---

### **2. StudentCard.jsx (Reusable Component)**

* Accepts props:

  * **name**
  * **rollNumber**
  * **course**
  * **email**
  * **skills** (array)
  * **isActive** (boolean)
* Uses `map()` to render **skills as badges**.
* Uses conditional rendering to display:

  * **Active** (green badge)
  * **Inactive** (grey badge)
* Clean, styled layout for each student card.

---

### **3. Folder Structure**

```
student-directory/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── StudentCard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── README.md
└── vite.config.js
```

---

## **🧪 How to Run the Project Locally**

Follow these steps to run the project on your system:

### **1. Clone the Repository**

```bash
git clone <your-github-link>
```

### **2. Navigate into the Project Folder**

```bash
cd student-directory
```

### **3. Install Dependencies**

```bash
npm install
```

### **4. Start the Development Server**

```bash
npm run dev
```

### **5. Open in Browser**

Visit the URL shown in your terminal (usually):

```
http://localhost:5173
```

---

## **🚀 Build for Production**

```bash
npm run build
```

This generates a `dist/` folder which is deployed on Netlify or Vercel.

---

