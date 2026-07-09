# PDF Hash Changer

A web app that changes the hash of PDF files without altering their visual content. All processing happens in the browser, no files are ever uploaded to a server.

🔗 https://pdf-hash-changer.vercel.app

## Preview

![Screenshot](images/screenshot.png)

## What it does

Re-saving a PDF with [pdf-lib](https://pdf-lib.js.org/) rebuilds the file's internal structure, which changes its binary hash (e.g. to avoid duplicate detection) while keeping the visible content exactly the same. The app lets you generate one or several copies of each PDF, each with a different hash.

## Features

- Drag and drop PDF files, or select them manually
- Supports multiple files at once
- Configurable number of copies per file, or globally for all files
- Download files individually or all at once
- 100% client-side: your PDFs never leave your browser

## Technologies

- HTML5 + CSS3
- JavaScript (ES Modules, no frameworks)
- [Bootstrap 5](https://getbootstrap.com/) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- [pdf-lib](https://pdf-lib.js.org/) (via CDN)

## Installation

The project is available online at https://pdf-hash-changer.vercel.app, so no installation is required.
 
To run it locally:

```bash
git clone https://github.com/ivrugue/pdf-hash-changer.git
cd pdf-hash-changer/web

# with Node
npx serve .

# or with Python
python -m http.server
```

Then open ``http://localhost:3000`` (Node) or ``http://localhost:8000`` (Python) in your browser.