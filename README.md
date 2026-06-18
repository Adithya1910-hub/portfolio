# Premium Developer Portfolio

A modern, highly responsive, and interactive developer portfolio website built using vanilla **HTML5**, **CSS3**, and **JavaScript**. Features smooth glassmorphic dark/light themes, ambient animations, typed effects, dynamic project filtering, and form validation.

## 📁 Project Structure

```text
├── index.html       # Main HTML structure with semantic sections
├── style.css        # Custom CSS variables, responsive design, and keyframe animations
├── script.js        # Interactivity, theme-toggles, and form validations
└── README.md        # Deployment and customization guide
```

---

## 🚀 Local Development

To run the project locally, you can open `index.html` directly in any browser, or run a local web server (recommended for optimal loading performance).

### Using VS Code Live Server
1. Install the **Live Server** extension.
2. Click **Go Live** at the bottom status bar.

### Using Python
Run the following in your terminal inside the project folder:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

### Using Node (npm)
If you have node installed, you can use `http-server`:
```bash
npx http-server
```

---

## 🛠️ Customization Guide

### 1. Personal Details & Bio
Open [index.html](file:///c:/Users/muttv/Downloads/demo/index.html) and search for:
- `Alex Morgan` -> Replace with your name.
- `Available for freelance & full-time roles` -> Update your availability status.
- Search for the `<section id="about">` block to customize your biography paragraphs and stats.

### 2. Updating Skills
Skills are grouped inside `<section id="skills">`:
- Edit the name and the inline percentage (e.g. `style="width: 95%"`).
- Modify the tech marquee items inside `<div class="marquee-track">` to list your additional tools.

### 3. Adding/Editing Projects
Projects are located in `<section id="projects">`:
- Each project card is wrapped in a `<div class="project-card" data-category="...">`.
- Categories can be: `frontend`, `backend`, or `fullstack`.
- Customize the gradient styling class on `.project-placeholder` (`p-gradient-1`, `p-gradient-2`, `p-gradient-3`) or replace the placeholder element with an `<img>` tag:
  ```html
  <img src="path/to/your-screenshot.png" alt="Project Screenshot" class="project-img">
  ```

### 4. Certifications
Credentials are listed in `<section id="certifications">`:
- Add or remove certification cards, customize the credential link, ID, and issue details.

---

## 🌐 Deploying to GitHub Pages

Since the codebase is standard HTML, CSS, and JS with absolute relative paths, it is ready to be hosted directly on **GitHub Pages** for free!

### Step 1: Initialize Git and Commit
Open your terminal inside this directory and run:
```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "feat: initial release of modern developer portfolio"
```

### Step 2: Push to GitHub
1. Create a new repository on your GitHub account (e.g. named `my-portfolio`). Do **not** initialize it with a README, license, or gitignore.
2. Link your local project to your GitHub repository and push:
```bash
# Add your repository's remote URL (replace username and repo-name)
git remote add origin https://github.com/your-username/repo-name.git

# Rename default branch to main
git branch -M main

# Push files
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository page on **GitHub.com**.
2. Click on the **Settings** tab.
3. Under the left sidebar, click on **Pages**.
4. In the **Build and deployment** section, select **Deploy from a branch** under Source.
5. Under **Branch**, select `main` and select `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes, and your site will be live at `https://your-username.github.io/repo-name/`.
