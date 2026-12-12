# Boxset

**Boxset puts every BrainBox Civil Service Exam class in one place, sorted by exam season and subject. Free to watch, no account needed.**

**Live site:** https://brainbox-reviewer.vercel.app

![Boxset: every BrainBox Civil Service Exam class in one place](public/og-image.png)

BrainBox Tutorial and Review Center streams free classes for the Civil Service Exam (Professional and
Sub-Professional) on its [YouTube channel](https://www.youtube.com/@BrainboxYoutubeChannel/streams). Boxset is a box
set of those classes: they appear here on their own, grouped by the exam they prepare for, and play inside the app.

## Features

- **Classes.** New BrainBox streams show up by themselves, grouped by exam season (the upcoming exam first), each
  season in its own grid. Every video plays inside the app, with Previous and Next to watch a whole set in order.
- **Home page.** The latest class up front, more recent classes, a 3D bookshelf of subjects, About and FAQs.
- **Topics.** A topic card per class: what was covered, the week and day, and the video. Grouped by exam, month or
  week, in a grid or list, with filters for exam, week, date posted and sort order.
- **Subject shelves.** Verbal, Analytical, Clerical and Numerical Ability, and General Information. Similar spellings
  ("Analytical", "General Info") go on the right shelf automatically.
- **Logo.** A box set of class volumes with a play button. The same drawing is the favicon (`public/favicon.svg`) and
  the header logo (`src/components/Logo.jsx`).
- **Dewey the owl.** A study buddy with tips. Tap him for another one.
- **No accounts, no cookies, no tracking.** See the in-app [privacy policy](https://brainbox-reviewer.vercel.app/#privacy).

## Tech stack

- [React](https://react.dev) 19 + [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) 4
- [Framer Motion](https://motion.dev) for animation
- [Supabase](https://supabase.com) for the database
- YouTube's privacy-enhanced embed player (`youtube-nocookie.com`) and public oEmbed endpoint (no API key)
- Hosted on [Vercel](https://vercel.com)

## Project structure

```text
api/channel.js       reads the BrainBox YouTube channel feed
public/              favicon, app icon and share preview image
src/
├── components/      pages, cards, popups and the Dewey mascot
├── lib/             helpers: subjects, YouTube links, link checks, motion presets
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

Boxset is a study aid and is not affiliated with the Civil Service Commission. Always check official
announcements. Videos and linked materials belong to their creators and stay on their original platforms.

## License

[MIT](.LICENSE)
