# Customizing this site for a builder

Work down this list. Save a file and the running site updates by itself.

## 1. The company (`src/config/site.ts`)

Name, address, phone, license number, insurer, towns and menu links. Starting prices are typed
once here and appear in every sentence that mentions them.

**Existing booking link:** paste it into `visitUrl`. Every "Plan a site visit" button then goes
there.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `chalk`, `cypress`, `clay` or `iron`. For the client's own brand,
copy a block, rename it and change the values. Then run `npm test`: it fails if any text would
be hard to read.

## 3. Logo and typefaces

The logo is the company's name in text. To use an image, replace `<CompanyName />` in
`src/components/layout/header.tsx`, `menu.tsx` and `footer.tsx`. The browser tab icon is
`src/app/icon.svg`.

For another typeface, put a `.woff2` file in `src/fonts` and point to it in
`src/app/layout.tsx`.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, and describe the picture in `alt`. If the
important part gets cropped, adjust `focus`. Use photos at least 2000 pixels wide.

## 5. Projects (`src/content/work.ts`)

Copy a block to add a project. It gets its own page, a place on the work page and a link from
the project before it. The first one in the list is the one shown on the home page.

- `said` and `took` are the weeks promised and the weeks it really took.
- `changes` is what the owners agreed along the way. Totals are added up for you, and
  `npm test` checks that the days explain the difference in weeks.
- `views` is optional. Give it two or more photos and people can switch between them.

If the client won't share real dates, this design loses its strongest idea. Talk about it early.

## 6. The schedule (`src/content/schedule.ts`)

Three kinds of job, each with its stages, start weeks and payments. `npm test` checks that the
payments add up to 100%.

## 7. Words (`src/content`)

One file per page. Put real names and faces in `about.ts` when you have them. The About page
tells the story of the chalk line, so rewrite it if the company has a story of its own.

## Before a real builder goes live

- [ ] Replace every sample: phone number, email, address, prices, projects and dates.
- [ ] Fill in `license` and `insurer`. Florida contractors must show their license number in
      advertising (Florida Statutes 489.119), which includes a website.
- [ ] **Replace every project photo with the client's own work.** The Unsplash photos show other
      people's houses. See [CREDITS.md](CREDITS.md).
- [ ] The client confirms every promise on the site: fixed prices, the Friday note, wall photos,
      the 1, 5 and 10 year cover, response times and payment stages. These can be held against
      them.
- [ ] A lawyer reviews `src/content/privacy.ts`, the warranty wording and the payment stages.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a
      test request.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes
      the panel and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
