# BrainBox Reviewer

**A free Civil Service Exam reviewer: weekly review topics and YouTube lessons, shelved by subject. No account needed.**

**Live site:** https://brainbox-reviewer.vercel.app

![BrainBox Reviewer: Civil Service Exam review, shelved by subject](public/og-image.png)

BrainBox Reviewer is an online companion to the BrainBox Tutorial and Review Center's Civil Service Exam
(Professional and Sub-Professional) reviewer. Each week's topics are filed like a library catalog, so examinees
always know what to study, when, and where to find the material.

## Features

- **Subject shelves.** Topics are grouped into Verbal Ability, Analytical Ability, Clerical Ability, Numerical
  Ability and General Information. Similar spellings ("Analytical", "General Info") go on the right shelf automatically.
- **Topic cards.** Each card shows what to review, the week and day it's scheduled, and a link to the study material.
- **Search and filters.** Search by topic, subject or day, filter by week. Press `/` to jump to search.
- **Lessons.** Paste a YouTube link to add a lesson. The title and thumbnail fill in on their own, and the video plays
  inside the app. The newest lessons appear on the main page.
- **Recently opened.** Topics you open are remembered on your device so you can pick up where you left off.
- **Worksheets.** Jot down quizzes, drills and practice tests while you study.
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
public/              favicon, app icon and share preview image
src/
├── components/      pages, cards, forms, popups and the Dewey mascot
├── lib/             helpers: subjects, YouTube links, form guards, motion presets
├── services/        Supabase reads and writes for topics and videos
├── App.jsx          routes and page layout
├── index.css        colors and global styles
└── supabase.js      Supabase client
supabase/            SQL to set up and protect the database
vite.config.js       build config, site address, robots.txt, sitemap.xml and 404.html
```

Pages use hash links: `#library`, `#library/<subject>`, `#lessons`, `#worksheets`, `#privacy` and `#terms`. Any
other address shows the 404 page.

## Adding content

- **Topic:** open **Library**, select **Add topic**, pick a subject and write one review item per line.
- **Lesson video:** open **Lessons**, select **Add video** and paste the YouTube link. Set the video to **Public** or
  **Unlisted** on YouTube. Private videos can't be played on other sites.

Both forms have spam protection: a hidden field that only bots fill in, a minimum time before sending, and a short
wait between submissions.

## Contributing

Issues and pull requests are welcome.

## Disclaimer

BrainBox Reviewer is a study aid and is not affiliated with the Civil Service Commission. Always check official
announcements. Videos and linked materials belong to their creators and stay on their original platforms.

## License

[MIT](.LICENSE)
