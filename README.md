# Ammar Abdulrahman Portfolio

Next.js portfolio for Front-End Engineer Ammar Abdulrahman.

## Stack

- **Next.js** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS v4**
- **Framer Motion**
- **i18next** (EN / AR)

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Performance notes

- App Router with static prerendering for `/`
- `next/font` for Outfit, DM Sans, Poppins, Noto Kufi Arabic
- Optimized package imports for `react-icons` and `framer-motion`
- Theme/language boot script avoids FOUC
- Resume served as a static file from `/public/files`
