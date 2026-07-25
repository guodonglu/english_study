# English Learning H5 MVP Design

## Architecture

- React + Vite + TypeScript for the H5 client.
- Tailwind CSS v4 for utility styling and CSS variables.
- Lucide React for one consistent professional icon set.
- CloudBase Web SDK reads the public `english_lessons` NoSQL collection.
- LocalStorage persists lesson progress and dictation history until user authentication is added.
- Browser speech synthesis provides a usable audio fallback for words and sentences.

## Modules

- `src/data`: domain types and bundled lesson fallback.
- `src/lib`: CloudBase initialization, lesson repository, local progress repository, speech adapter.
- `src/components`: reusable shell, activity cards, audio controls, progress UI, and navigation.
- `src/views`: Today, Words, Article, and Dictation views.

## CloudBase boundary

- Environment: `tetsenv-d7g1s7lox7b24e463`.
- Collection: `english_lessons`, read-only permission.
- No user progress collection in MVP; local progress avoids an unauthenticated write path.

## Visual system

Editorial/magazine direction with warm paper white, ink blue, honey orange, coral, and sage. Fraunces is used for display text; DM Sans and Noto Sans SC support interface text. Layout is mobile-first with offset modules, chapter numbering, progress lines, and restrained staggered motion.
