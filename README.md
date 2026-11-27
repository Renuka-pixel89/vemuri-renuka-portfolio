# Renuka Vemuri – Portfolio

React + TypeScript + Tailwind CSS + Framer Motion + Lucide.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```

## Edit your content
- `src/data/profile.ts`: contact details, internship dates, education, LeetCode URL
- `src/data/content.ts`: skills, projects (set `repo` / `demo` URLs), workflow, certificates
- Add a certificate: put the PDF + PNG preview in `public/certificates/` and add one object to `certificates`.
- Resume: replace `public/resume/Renuka_Vemuri_Resume.pdf`.

Deploy to Vercel/Netlify (SPA rewrites for the custom 404 are included).
