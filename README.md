# Vennn Studio — Dashboard Starter

Dashboard UI starter for Vennn Studio, built with Next.js 14, React, TypeScript and Lucide icons.

## 1. Requirements
- Node.js 18.17+
- npm
- Git

## 2. Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## 3. Current scope
This first milestone is the responsive dashboard frontend:
- Sidebar navigation and workspace selector
- Dashboard KPI cards
- Performance overview chart
- Audience overview
- Top performing content table
- AI insights panel
- Mobile navigation

**Important:** All metrics and connected social account values are demo data. No Meta Graph API or Supabase integration is active yet. Do not present these values as real account analytics.

## 4. Add the official logo
Copy the official Vennn Studio logo to:
`public/brand/vennn-studio-logo.png`

Then replace the CSS/lettermark in `components/Dashboard.tsx` with an image component using:
`/brand/vennn-studio-logo.png`

## 5. GitHub
Create a repository named `vennn-studio`, then:
```bash
git init
git add .
git commit -m "Initial Vennn Studio dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vennn-studio.git
git push -u origin main
```

## 6. Vercel
Import the GitHub repository in Vercel. Framework should be detected as Next.js. No environment variables are required for this UI-only milestone.

## 7. Next milestone
Connect Supabase Auth and create workspace/brand tables with Row Level Security. Keep secrets server-side only.
