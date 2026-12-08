# ENG Trainer — Modal Verbs

A responsive English grammar trainer for A2–B1 learners, built with Next.js App Router, TypeScript, Tailwind CSS 4 and Lucide. Everything runs locally in the browser; no API keys, AI service, database, or paid backend is required.

## Run

Requires Node.js 20.9 or later (Node 22+ recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production: `npm run build` followed by `npm start`.

## Features

- 420 unique exercises: 60 each for multiple choice, fill in the blank, tense transformation, correction, rewriting, translation, and situations.
- Mixed tests of 10, 20, 30 or 50 randomized questions and a dedicated mistake-review queue.
- Easy, Medium, Hard and present/past/future filters. Small filtered pools produce a shorter session; the exact length is shown before starting. No questions repeat within a session.
- Training feedback after each response; exam feedback and progress updates after completion. Submitted responses from an abandoned exam are included in practice statistics, but not completed-session history.
- English, Russian and French interface/instructions/explanations; French and Russian translation sources. Exercise sentences remain English.
- Grammar guide with comparison tables, question forms, and links to Cambridge grammar references.
- Light, dark and AMOLED themes; mobile navigation; keyboard-operable dialogs, focus trapping, reduced-motion support, visible focus indicators.
- Local accuracy, XP, day streak, answer streak, tense statistics, last 100 completed sessions, and mistake review. Correctly answering a missed item removes it from the review queue.

## Validation

```sh
npm test
npm run validate
npm run typecheck
npm run build
```

The validator checks stable unique IDs, unique tasks (including the requested transformation), all localized instructions/explanations, nonempty answers, auxiliary agreement, and exactly one supported answer per multiple-choice question. Tests cover the complete bank, contractions, case/spacing/punctuation, time-adverb placement, incorrect tense/agreement/meaning rejection, progress updates, corrupt browser storage, calendar streaks and randomization.

The database combines 20 reviewed everyday verb phrases with 18 modal structures plus 60 bilingual translations. Content and grammar explanations are in `src/lib/exercises.ts` and `src/components/theory.tsx`. Add exercise-specific equivalents to `answers`; the checker intentionally does not use fuzzy matching, which could accept incorrect grammar or reverse the meaning. Contractions and expanded forms are equivalent. Prompts explicitly name the required modal family when more than one construction could convey the same meaning.

## Storage

`eng-progress-v1` stores progress and `eng-prefs-v1` stores language/theme in localStorage. Progress is device/browser-specific and can be removed by clearing site data. There is no account sync. An in-progress session is held in memory; leaving/reloading warns the learner, and only submitted responses are saved. Blocked storage produces a visible warning and retains progress in memory for the visit.

## Vercel

Import this folder as a Git repository in Vercel. Select **Next.js**, use the repository root, and keep the default build command (`npm run build`). No environment variables are required. The committed lockfile makes dependency installation reproducible. This project has been prepared for deployment; it has not been published to a Vercel account.
