# problem

The language selector changes the shared site controls and homepage, but Danish-only menus, mode titles, instructions and explanations remain inside most games. Learners who need Ukrainian or English support cannot fully understand how to play or why an answer is right or wrong.

# proposed outcome

Make Danish, Ukrainian and English support languages available for all 25 currently published games, including catalogue titles, game menus, modes, instructions, roles, hint and feedback text, results, review, accessibility labels, FAQ and shared animated grammar explanations. Release as one coordinated production change, not partial batches.

# affected users and systems

Danish-as-a-second-language learners, teachers and independent learners; homepage and drawer; all existing 25 game routes, shared locale selector, game-local support catalogs, shared animated help and theme-generated labels. Browser-local progress and answer history must persist.

# constraints

Exercises assess the same Danish material, answer keys, graded choices, original Danish audio, session state and storage. Existing EN cues that are intrinsic to an assessment (e.g. idiom matching) remain unchanged; non-assessed help is localized. Existing game routes, canonical SEO metadata, responsive pixel aesthetic and Danish no-JavaScript content remain intact. Missing/cached localization assets must fail honestly to Danish without crashes. No new languages, games, blog content, donation functionality or external model/service dependency in this release.

# success criteria

All 25 game runtimes declare complete EN/UK support only with actual loaded catalogs. Switching flags mid-exercise, including while feedback is locked or a timer runs, preserves assessed material, order, grading, progress, timer and scores. The homepage, shared drawer and each game title follow the selected support language, and the flag selector stays visible on mobile and desktop. Browser checks cover modes/themes/viewports, exact corpus/SQLite parity, stale assets, shared explanations and existing regression suites. Final exact CI, independent review, staging verification and production verification must all pass before declaring the release complete.

# open questions

Future locale expansion (e.g. Polish) requires a separately approved scope and professional linguistic review. This release's linguistic review is AI-assisted and independently checked against source; do not claim native-human review or translate new learner-imported free text without explicit design. Further professional human review is separately planned and funding-dependent.
