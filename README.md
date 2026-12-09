# Muhammad Shakeel - Portfolio

Single page portfolio built with React + Vite. Sections: Home, About, Skills, Projects, Contact, Footer.

## 1. Change your details

Open `src/data/portfolio.js` and edit:

- `github` and `linkedin` links (they show in the navbar, contact section and footer)
- `email`, `phone`, `location`
- `about` paragraphs, `skills` and `projects`
  (add `link:` for a live demo and `code:` for a GitHub link to show their buttons)

**Your picture:** copy it into the `public` folder (for example `public/profile.jpg`) and change
`photo: \`${BASE}profile.svg\`` to `photo: \`${BASE}profile.jpg\``.
It is used in the navbar circle, the Home section and the About section.

## 2. Run on your computer

```bash
npm install
npm run dev        # http://localhost:5173
```

### If Windows says "An Application Control policy has blocked this file"

Some Windows PCs (Smart App Control / company policy) block the native files of Rollup and esbuild.
This project already avoids them: `package.json` has an `overrides` section that uses the WebAssembly
versions of both tools, so no blocked `.node` / `.exe` files are installed. Just run `npm install` again
after deleting `node_modules` and `package-lock.json` if you installed before this change.

## 3. Put it live on GitHub Pages

1. Create a new repository on GitHub (for example `portfolio`), public.
2. Upload this project to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. On GitHub open the repository, **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" workflow runs on every push to `main`.
   When it is green, your site is live at `https://<your-username>.github.io/portfolio/`.

`vite.config.js` uses `base: './'`, so it works with any repository name.

## Notes

- The contact form opens the visitor's email app with the message filled in (GitHub Pages has no server).
  For a form that sends email directly you can connect a service such as Formspree or EmailJS.
- Animations respect the "reduce motion" setting of the visitor's device.
