# Personal Project Hub

A minimal personal workspace built with Next.js for writing markdown documentation and sharing interactive prototypes.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Documents
- Create and edit markdown documents with live preview
- Files stored in `/docs` folder
- Shareable URLs

### Prototypes
- Create interactive React prototypes
- Each prototype gets its own route at `/prototypes/[name]`
- Full React component support
- Shareable URLs for demos

## Usage

### Creating a Document
1. Click "+ New Doc" on the home page
2. Enter a document name
3. Edit markdown content with live preview
4. Save and share the URL

### Creating a Prototype
1. Click "+ New Prototype" on the home page
2. Enter a prototype name (lowercase with hyphens)
3. Edit the generated `page.tsx` file in `/app/prototypes/[name]/`
4. View at `/prototypes/[name]`

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Markdown
- File-based storage (no database)
