# Chalkline: demo home builder website by GMAX Digital Solutions

Chalkline is a **made-up** home builder in Tampa. This is a portfolio demo of a website for
Florida home builders and remodelers, built so it can become a real company's site by editing
a few files.

> **All content is sample data.** Prices, projects, schedules, contact details and policies
> are invented, and the photos are from Unsplash. The footer says so, and search engines are
> kept out.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3020>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                     | Edit                      |
| --------------------------------------------- | ------------------------- |
| Name, address, license, prices, towns, menu   | `src/config/site.ts`      |
| Colors                                        | `src/config/palettes.ts`  |
| Photos                                        | `src/config/images.ts`    |
| Projects (each one gets its own page)         | `src/content/work.ts`     |
| The draggable schedule and its payment stages | `src/content/schedule.ts` |
| Wording of every other page                   | `src/content/*.ts`        |

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their company's name and city and switch colors.
It changes only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Harbor+Homes&city=Naples&palette=cypress
```

`palette` is `chalk`, `cypress`, `clay` or `iron`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP with
ScrollTrigger, Lenis smooth scroll, Zod, and Resend for optional email. Vitest and ESLint for
checks. There is no database.

| Command             | What it does                                                             |
| ------------------- | ------------------------------------------------------------------------ |
| `npm run dev`       | Runs the site while you edit                                             |
| `npm test`          | Checks color contrast, photos, project sums, payment stages and the form |
| `npm run typecheck` | Catches mistakes in the config and content files                         |
| `npm run lint`      | Code checks                                                              |
| `npm run build`     | Builds the live version                                                  |

## Credits

Photos: see [CREDITS.md](CREDITS.md). Hepta Slab and Hanken Grotesk are used under the SIL
Open Font License (`src/fonts/LICENSE.txt`).
