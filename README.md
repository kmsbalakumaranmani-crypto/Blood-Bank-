# LifeFlow - Professional Blood Bank Management Dashboard

A modern, high-fidelity, responsive single-page dashboard application built to manage blood inventory, donor registries, and critical hospital dispatch requests. Developed as a placement-ready portfolio project following professional web development guidelines.

## 🚀 Live Demo & Repository
* **GitHub Repository Link**: `[Your Pushed GitHub Repo Link Here]`
* **Vercel Live URL**: `[Your Vercel Deployment Link Here]`

---

## 📚 Course Details
* **Course Code**: 23IT721
* **Course Title**: Full Stack Development Laboratory
* **Assignment**: Assignment 1 - Professional Dashboard Webpage Using Basic HTML Tags and Elements with GitHub and Vercel Deployment
* **Designed By**: `[Your Name]`
* **Register Number**: `[Your Register Number]`

---

## 🩸 Core Features & Assignment Requirements
This dashboard complies fully with the 11 key requirements detailed in the course assignment:

1. **Header**: Contains a custom vector Logo, Application Title (**LifeFlow**), Tagline, and an interactive **Student Profile Widget** that synchronizes student details dynamically.
2. **Navigation Bar**: Clean interactive links (`Home`, `Dashboard`, `Services`, `Reports`, `About`, `Contact`, `Logout`) with active item highlights.
3. **Welcome Section**: A custom landing banner presenting the project summary, alongside floating cards explaining the platform's **Vision** and **Mission**.
4. **Dashboard Statistics**: Interactive cards monitoring critical metrics: Total Users, Active Users, Revenue, Transactions, Notifications (Critical alerts pulsing), and Pending Tasks. These numbers animate (count-up from 0) on load.
5. **Features Section**: A comprehensive overview of system features using custom-styled unordered list `<ul>` and list items `<li>`.
6. **Services Section**: An ordered list `<ol>` representing the blood bank workflow from donor check-in to recipient transfusion.
7. **Latest Updates**: High-priority notices displayed in a styled horizontal ticker using the `<marquee>` tag (pauses on hover).
8. **Registration Form**: An eligibility-checked registry form requesting Name, Email, Phone, Password, Gender, Date of Birth, and Address. It validates fields and calculates age eligibility (blocks registration under 18 or over 65).
9. **Application Modules Table**: A search-filterable database table illustrating Module IDs, Names, and Descriptions.
10. **Contact Information**: Easy communication options including direct emails, telephone helplines, addresses, and hover-active social media links (GitHub, LinkedIn, Twitter/X).
11. **Footer**: Dynamic copyrights, author credits, and synchronized student details.

---

## 🛠️ Tech Stack & Concepts Used
* **HTML5**: Semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`, `<figure>`, `<table>`, `<form>`).
* **CSS3 (Vanilla)**: Glassmorphism, CSS Grid, Flexbox, custom-styled scrollbars, keyframe animations, and 100% responsive design variables.
* **JavaScript (ES6)**: Real-time UI-to-LocalStorage sync, stats counter animations, dynamic form validations, table filtration, and mock toast notifications.

---

## 📂 Project Structure
```text
BLOOD BANK MANAGING/
│
├── index.html       # Main webpage structure (all 11 assignment sections)
├── style.css        # Premium custom stylesheet, animations, and typography
├── app.js           # Interactive controller (validation, count-ups, filtering)
└── README.md        # This project documentation
```

---

## 📤 Version Control Setup (Git & GitHub)

To upload this project to your GitHub account:

1. **Initialize Git Repository**:
   Open your terminal in the project directory and run:
   ```bash
   git init
   ```

2. **Add Files to Staging**:
   Stage all files for commit:
   ```bash
   git add .
   ```

3. **Commit Changes**:
   Commit the files with a descriptive message:
   ```bash
   git commit -m "feat: implement LifeFlow Blood Bank dashboard webpage"
   ```

4. **Create a GitHub Repository**:
   * Go to [github.com](https://github.com) and log in.
   * Click **New** to create a repository.
   * Name it (e.g., `blood-bank-dashboard`) and keep it **Public**. Do *not* initialize with a README (since we already have one).
   * Copy the repository URL (e.g., `https://github.com/username/blood-bank-dashboard.git`).

5. **Link and Push**:
   Replace the URL below with your actual repository URL:
   ```bash
   git branch -M main
   git remote add origin https://github.com/username/blood-bank-dashboard.git
   git push -u origin main
   ```

---

## ☁️ Deployment on Vercel

To host this project live on Vercel:

### Option A: Using GitHub Integration (Recommended)
1. Go to [vercel.com](https://vercel.com) and log in (or sign up using your GitHub account).
2. Click **Add New...** and select **Project**.
3. Import your newly created repository (`blood-bank-dashboard`).
4. Keep the default settings (Vercel automatically detects it as a Static HTML project).
5. Click **Deploy**. Your dashboard will be live in less than 30 seconds!

### Option B: Using Vercel CLI (Command Line)
If you prefer deploying directly from your terminal:
1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in to Vercel:
   ```bash
   vercel login
   ```
3. Run the deployment command inside the project directory:
   ```bash
   vercel
   ```
4. Follow the prompts (use default choices for all settings). Once the build is ready, run the production release command:
   ```bash
   vercel --prod
   ```
