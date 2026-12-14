# ReView

**reView keeps free replays of every BrainBox Civil Service Exam class in one library, sorted by subject and exam. No account needed.**

**Live site:** https://brainbox-reviewer.vercel.app

![reView: rewatch every BrainBox Civil Service Exam class](public/og-image.png)

BrainBox Tutorial and Review Center streams free classes for the Civil Service Exam (Professional and
Sub-Professional) on its [YouTube channel](https://www.youtube.com/@BrainboxYoutubeChannel/streams). reView is a
library of those classes: learning material, not a course. Classes appear on their own, filed by subject and by the
exam they prepare for, and play inside the app.

## Features

- **Home.** A search-first hero ("Missed a class? Hit replay."), the newest class as a player, subject cards, newest
  classes, how it works, About and FAQs.
- **Classes.** Every BrainBox stream, grouped by exam season (upcoming first), with search and subject filters.
- **Player.** Classes and topics open in a native dialog with the video, Previous and Next, and the rest of the
  list beside it like a course outline.
- **Topics.** A note per class: what it covered, the week and day, and the video. Filter by subject, exam, week and
  date; group by exam, month or week; grid or list.
- **One component set.** Buttons, fields, selects, chips, cards and badges share one style (`src/index.css`,
  `src/components/ui.jsx`), following Chrome's modern web guidance: native `<dialog>`, `<details name>` accordions,
  `<search>` forms, 48px controls, `:user-invalid`, `content-visibility` for long lists.
- **Logo.** "reView" in Bricolage Grotesque ExtraBold, converted to outlines, with the V drawn as a play button:
  a maroon V with a play symbol cut out of its base. `public/favicon.svg` is a heavier small-size cut of the V.
- **Self-hosted fonts.** Bricolage Grotesque (headings) and Instrument Sans (text) via Fontsource. No Google Fonts.
- **No accounts, no cookies, no tracking.** See the in-app [privacy policy](https://brainbox-reviewer.vercel.app/#privacy).

## Tech stack

- [React](https://react.dev) 19 + [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) 4
- [Framer Motion](https://motion.dev) for the hero tilt
- [Supabase](https://supabase.com) for the database
- YouTube's privacy-enhanced embed player (`youtube-nocookie.com`) and public oEmbed endpoint (no API key)
- Hosted on [Vercel](https://vercel.com)

## Project structure

```text
api/channel.js       reads the BrainBox YouTube channel feed
public/              favicon, app icon and share preview image
src/
├── components/      pages, cards, the player dialog and shared UI (ui.jsx)
├── lib/             helpers: subjects, exam seasons, YouTube links, link checks
├── services/        Supabase reads, admin sign-in and posting
├── App.jsx          routes and page layout
├── index.css        colors and global styles
└── supabase.js      Supabase client
supabase/            SQL to set up and protect the database
vite.config.js       build config, site address, robots.txt, sitemap.xml and 404.html
```

Pages use hash links: `#library`, `#library/<subject>`, `#lessons`, `#about`, `#faq`, `#privacy`, `#terms` and `#admin`. Any
other address shows the 404 page.

## Adding content

Visitors can only read and watch. Posting is for the admin account:

- **Channel streams** from the BrainBox YouTube channel appear by themselves. Nothing to post.
- **Everything else** (review topics, older or outside videos) is posted by hand at
  [`/#admin`](https://brainbox-reviewer.vercel.app/#admin). The page isn't linked anywhere on the site. The admin signs
  in, posts a topic or a YouTube link, and can delete posts. Videos must be **Public** or **Unlisted** on YouTube.

### Exam seasons

A lesson belongs to the first exam on or after the day it was streamed. Exam dates live in
[`src/lib/seasons.js`](src/lib/seasons.js): add the next one when the CSC announces it. Videos posted after the last
date are grouped as "Next exam" until then. The admin can also pick the exam for a hand-posted video.

### Setting up the admin account

1. In Supabase, go to **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**.
2. Go to **Authentication > Users > Add user > Create new user**, enter the admin's email and a strong password, and
   tick **Auto Confirm User**.
3. In **SQL Editor**, run [`supabase/read-only.sql`](supabase/read-only.sql), then
   [`supabase/admin.sql`](supabase/admin.sql) with `admin@example.com` replaced by the admin's email.

The database itself enforces this: only accounts in the `admins` table can add, edit or delete, so hiding the page
isn't what keeps visitors out.

## Contributing

Issues and pull requests are welcome.

## Disclaimer

reView is a study aid and is not affiliated with the Civil Service Commission. Always check official
announcements. Videos and linked materials belong to their creators and stay on their original platforms.

## License

[MIT](.LICENSE)
