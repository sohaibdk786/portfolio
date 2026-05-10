# Developer Portfolio — Next.js

A clean, dark-themed personal portfolio built with Next.js 16, TypeScript, and Tailwind CSS v4. Designed to look like a code editor with VS Code-style file tabs and MacBook traffic-light dots. Built to target Embedded AI, Robotics, and Hardware engineering roles — but the structure works for any developer.

---

## Features

- VS Code-style navigation tabs (`home.tsx`, `about.md`, `projects.json`, `contact.txt`)
- MacBook traffic-light dots (red/yellow/green) — each opens a clickable modal with a custom quote
- Scroll-aware active tab detection using IntersectionObserver
- Downloadable CV button (`/public/cv.pdf`)
- Working contact form via [Web3Forms](https://web3forms.com) — free, no backend needed
- Fully responsive (mobile drawer nav included)
- Single-page home with sections: Hero, About, Education, Skills, Experience, Selected Work, Contact
- Separate `/work` page for all projects
- All content in one file: `lib/data.ts`

---

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router
- TypeScript
- Tailwind CSS v4
- [Web3Forms](https://web3forms.com) — contact form
- [Geist](https://vercel.com/font) — font (via `next/font`)

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Customisation

**All content lives in one place:**

```
lib/data.ts        ← projects, skills, experience
app/page.tsx       ← hero, about bio, education cards, contact info
components/DotModal.tsx  ← red/yellow/green dot modal text and quotes
public/cv.pdf      ← your CV (replace this file)
public/            ← your photo (referenced in app/page.tsx)
```

**To use this as your own:**

1. Replace the content in `lib/data.ts` with your projects, skills, and experience
2. Update personal text in `app/page.tsx` (name, bio, contact details)
3. Replace `public/cv.pdf` with your own CV
4. Replace the profile photo in `public/` and update the `src` in `app/page.tsx`
5. Update quotes in `components/DotModal.tsx` if you want
6. Add your Web3Forms key to `.env.local` (see below)

---

## Environment Variables

Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here
```

Get a free key at [web3forms.com](https://web3forms.com). Without this the contact form won't submit.

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          ← metadata, root layout
│   ├── page.tsx            ← home page (all sections)
│   ├── globals.css
│   └── work/
│       └── page.tsx        ← all projects page
├── components/
│   ├── Nav.tsx             ← tab nav + dots + mobile drawer
│   ├── DotModal.tsx        ← traffic-light dot modals
│   ├── ContactForm.tsx     ← Web3Forms contact form
│   ├── ProjectCard.tsx     ← shared project card
│   └── SectionLabel.tsx    ← // SECTION label component
├── lib/
│   └── data.ts             ← all content (projects, skills, experience)
└── public/
    ├── cv.pdf
    └── [your-photo].png
```

---

## Deploy on Vercel

1. Push to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel's Environment Variables settings
4. Deploy — Vercel handles the rest automatically

Every push to the main branch after that will trigger a rebuild.

---

## License

MIT — free to use, adapt, and build on.
