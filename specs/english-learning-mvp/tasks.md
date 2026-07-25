# Implementation Plan

- [x] 1. Confirm CloudBase environment and create `english_lessons` read-only collection.
  - Seed one published lesson with 15 words and an 8-sentence article.
  - Requirement: 6
- [x] 2. Scaffold React/Vite/Tailwind application.
  - Requirement: 1
- [x] 3. Implement Today, Words, Article, and Dictation views with shared components.
  - Requirement: 1-4
- [x] 4. Add CloudBase lesson loading with bundled fallback and local progress persistence.
  - Requirement: 5-6
- [x] 5. Validate build, typecheck, local entry point, and CloudBase-specific code rules.
  - `agent-browser` CLI 0.31.1 is installed; browser-level interaction validation remains pending because Chrome for Testing cannot be downloaded and the system Chrome CDP launch closes immediately in the current environment.
  - Requirement: 1-6
