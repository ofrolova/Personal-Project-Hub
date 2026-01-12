

# How This Workspace Works

This workspace is designed to be a simple, fast place for writing documents and building small prototypes—all in one system. It lets you keep notes, PRDs, and ideas in Markdown while also creating interactive React prototypes you can open through shareable URLs.

This guide explains how everything fits together.

---

## Documents

Documents are plain Markdown files stored in the `/docs` folder.
Use them for:

* Notes
* PRDs
* Drafts
* Ideas
* Tutorials
* Any written content you want to keep

When you open a document, the screen is split into two areas:

### **Edit Panel**

Where you type Markdown.

### **Preview Panel**

Shows the rendered version in real time.

This makes it easy to write and instantly see how things will look.

---

## Creating a New Document

1. Go to the **Documents** section on the home dashboard.
2. Click **+ New Doc**.
3. Give your file a name (e.g., `my-idea`, `todo-list`, `project-plan`).
4. Start writing.
5. Click **Save** when you’re done.

Your new doc will appear in the list and can be opened anytime.

---

## Prototypes

Prototypes live inside the `/app/prototypes/[name]` folder.
Each prototype is a **full React component**—not a snippet and not markdown.

Use prototypes for:

* UI exploration
* Interactive demos
* Quick proof-of-concepts
* Small tools
* Experiments

When created, each prototype becomes a unique route:

```
/prototypes/example-name
```

You can open it directly or share the URL with someone else.

---

## Creating a New Prototype

1. Go to the **Prototypes** section.
2. Click **+ New Prototype**.
3. Enter a name.
4. A new folder is created automatically.
5. Add your React code in the generated file.
6. Visit the link to see it live.

Because it’s built on Next.js, the prototype auto-reloads whenever you save.

---

## Home Dashboard

The dashboard includes two main cards:

### **Documents**

Your list of Markdown files + a button to create new ones.

### **Prototypes**

Your list of interactive demos + a button to add more.

It’s the quickest way to navigate between writing and building.

---

## Why This Workspace Exists

Product work usually means switching between:

* Writing ideas
* Drafting specs
* Testing UI concepts
* Sharing demos

Traditional tools split these across too many apps.
This workspace keeps everything in one minimal, focused place so you can:

* Think
* Write
* Prototype
* Share

…without leaving your environment.


