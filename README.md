# RANA AI website prototype

Next.js (App Router) and TypeScript build of the Stitch designs in `design/`.

- `/` is the homepage
- `/for` is the Industries page

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things are

- `src/app/globals.css`: Signal design tokens and the call preview animation
- `src/content`: page copy, sample calls and outbound links
- `src/components/layout`: shared header and footer
- `src/components/call-preview`: the sample call shared by both pages

There is no backend. Sign in, demo, trial and industry detail links go to ranaai.in.
