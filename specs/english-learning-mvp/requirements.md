# English Learning H5 MVP Requirements

## Scope

Build a mobile-first English learning H5 app for Chinese junior-high students. The MVP focuses on one daily lesson containing 15 moderately challenging words, contextual reading, audio playback, sentence shadowing, translation, and shuffled dictation.

## User stories and acceptance criteria

1. When the learner opens the app, the app shall show today's lesson, progress, estimated time, and a clear next action.
2. When the learner opens the word section, the app shall show all 15 words with pronunciation, meaning, example sentence, and audio playback.
3. When the learner opens the article section, the app shall show the English article, sentence-level translation, full translation, sentence audio, and a shadowing action.
4. When the learner starts dictation, the app shall present the 15 words in a shuffled order and accept typed answers with hints and retry feedback.
5. When the learner completes an activity, the app shall persist progress locally and restore it on the next visit.
6. When CloudBase content is reachable, the app shall load the published lesson from the `english_lessons` collection; otherwise it shall use the bundled lesson as a resilient fallback.

## Non-goals for MVP

- Account registration and login
- Automatic pronunciation scoring
- Content authoring CMS
- Social ranking, payments, and multi-course subscriptions
