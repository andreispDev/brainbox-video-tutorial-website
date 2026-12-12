# Eligibook

**Eligibook is a free Civil Service Exam reviewer: weekly review topics and YouTube lessons, shelved by subject. No account needed.**

**Live site:** https://brainbox-reviewer.vercel.app

![Eligibook: Civil Service Exam review, shelved by subject](public/og-image.png)

Eligibook is a free online reviewer for the Civil Service Exam (Professional and
Sub-Professional). The name joins "eligible", what passing the exam makes you, with "book". Classes come from the BrainBox YouTube channel. Each week's topics are filed like a library catalog, so examinees
always know what to study, when, and where to find the material.

## Features

- **Subject shelves.** Topics are grouped into Verbal Ability, Analytical Ability, Clerical Ability, Numerical
  Ability and General Information. Similar spellings ("Analytical", "General Info") go on the right shelf automatically.
- **Topic cards.** Each card shows what to review, the week and day it's scheduled, and a link to the study material.
- **Search and filters.** Search by topic, subject or day, filter by week. Press `/` to jump to search.
- **Lessons.** Classes and live streams from the
  [BrainBox YouTube channel](https://www.youtube.com/@BrainboxYoutubeChannel/streams) appear on their own and play
  inside the app. Lessons are grouped by exam season (for example, the March 14, 2027 exam), each in its own grid.
  The newest lessons appear on the main page.
- **Recently opened.** Topics you open are remembered on your device so you can pick up where you left off.
- **Logo.** An open book with a passing check. The same drawing is the favicon (`public/favicon.svg`) and the
  header logo (`src/components/Logo.jsx`).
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

Pages use hash links: `#library`, `#library/<subject>`, `#lessons`, `#privacy`, `#terms` and `#admin`. Any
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

Eligibook is a study aid and is not affiliated with the Civil Service Commission. Always check official
announcements. Videos and linked materials belong to their creators and stay on their original platforms.

## License

[MIT](.LICENSE)
