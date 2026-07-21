# Swetha Enjapuri - Personal Portfolio

A premium, fast, and accessible personal portfolio website built with React, Vite, and Framer Motion. Designed for Software Engineers and Full Stack Developers.

## Features

- Premium "Apple x Vercel" aesthetic with glassmorphism and subtle animations
- Dark / Light mode toggle
- Mobile responsive
- Custom Desktop Cursor
- SEO Optimized
- Accessible
- Built for GitHub Pages Deployment

## Development Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run locally**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Build project**
   ```bash
   npm run build
   ```

## Configuration & Assets

Before deploying, please update the following placeholders:

1. **Profile Picture**
   Replace `/public/images/profile.jpg` with your actual profile picture (recommended size: 400x400px or larger, square format).

2. **Resume PDF**
   Replace `/public/resume/Swetha_Enjapuri_Resume.pdf` with your actual resume PDF file.

3. **Links & Information**
   Open `/src/data/profile.js` and update any missing links (GitHub, LinkedIn, LeetCode, CodeChef, Live Demos).

4. **Contact Form Configuration**
   The contact form is currently simulated. To make it functional on a static site, configure a service like Formspree, Web3Forms, or EmailJS in `/src/components/HireMeModal.jsx` and `/src/sections/Contact.jsx`.

## GitHub Pages Deployment

This project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) for automated deployment.

1. Push your code to a GitHub repository (`main` or `master` branch).
2. Go to your repository **Settings** -> **Pages**.
3. Under **Build and deployment** -> **Source**, select **GitHub Actions**.
4. The workflow will automatically build and deploy your site to GitHub Pages.

## Tech Stack

- React
- Vite
- Framer Motion
- Lucide React
- Vanilla CSS
