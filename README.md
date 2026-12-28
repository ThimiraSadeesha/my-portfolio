# Thimira Sadeesha — Developer Portfolio

The portfolio of a Forward Deployed Software Engineer.

## Features

- **Animation:** cursor trail, scroll-drawn timeline, moving skill rows and staggered reveals, all respecting reduced-motion settings.
- **Curated projects:** the list lives in [`src/data/projects.ts`](src/data/projects.ts).
- **Contact form:** Nodemailer, with validation and rate limiting.
- **Light and dark themes**, keyboard focus styles and reduced-motion support.

## Tech stack

Next.js 16 (Pages Router), React 19, TypeScript, Tailwind CSS 4, Motion, Nodemailer and Yup.

## Editing content

| To change | Edit |
|---|---|
| Role, experience, education, results | `src/data/profile.ts` |
| Skills and tech icons | `src/data/tech.ts` |
| Projects | `src/data/projects.ts` |
| Name, links, page description | `src/data/siteMetaData.mjs` |

## 🚀 Getting Started

To run this project locally, follow these steps:

### Prerequisites

You need [Node.js](https://nodejs.org/) 20.9 or newer installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ThimiraSadeesha/my-portfolio.git
   cd my-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.local.example` to `.env.local` and fill in the following keys. Never put real values in the example file. This is required for the contact form to function locally:
   ```env
   GMAIL_USER=your_gmail_address@gmail.com
   GMAIL_APP_PASSWORD=your_16_character_app_password
   ```
   *(Note: You must generate an App Password from your Google Account settings.)*

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Navigate to `http://localhost:3000` in your browser.

## 📦 Building for Production

This project is optimized for **Static Site Generation (SSG)**. To create an optimized production build, run:

```bash
npm run build
```

This command will:
1. Compile all files into static HTML/CSS/JS.
2. Automatically generate a `sitemap.xml` and `robots.txt` file setup for search engine crawling.

You can then test the production build locally with:
```bash
npm run start
```

## 📬 Contact

**Thimira Sadeesha**
- [GitHub](https://github.com/ThimiraSadeesha)
- [Medium](https://sadeesha.medium.com/)
- [LinkedIn](https://www.linkedin.com/in/thimirasadeesha/)
