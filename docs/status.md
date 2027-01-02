# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
It says what is happening now. A rule that lasts stands in `docs/reference/` or `docs/decisions.md`, and is only named here.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/PM16KEBJTbA8nmwcVypCdq

## In one line

The owner is brainstorming what the engine should do. Nothing is agreed and nothing of the product is built. A playable mock shows every idea so far.
Editing in Madav Studio is proven for the mock's pages, and the mock's PowerPoint download is the editable file the Studio takes (decision 37).
A sixth round of 22 ideas is in the mock for him to try (decision 38).
He now goes through every capability of the mock by number, to say what is needed (decision 39).
He keeps every capability and improves the mock point by point from his feedback (decision 41); the first point, an uploaded PowerPoint file kept whole, is being brainstormed and not built (decision 42). A coordinator took over from the session that set the project up on 1 January 2027.

## Which build

The first version. Set up on 2027-01-01. The blueprint and the plan hold notes of the brainstorm only (decision 22 and decision 23): no step is agreed and none is Ready.

## Who coordinates

`session_01AxkzwZddfSSSLr8gDkFfL9`, the coordinator of the first version, since 1 January 2027. It took over from `session_01AxkzwaSso3Sp1GjRj23BsH`, the direct session that set the project up, which has stopped (decision 33).
No build is started. Until the owner says "start creating" and then "start building", the coordinator works with him on the brainstorm, and changes the mock itself: the mock is not product code.
Read first: `docs/reference/brainstorm-and-mock.md`.

## Merged

- The set-up of the project, the notes of the brainstorm and the handover: pull request 1, merged into `main` on 1 January 2027 on the owner's word (decision 32). Nothing of the product is in it.
- The proof that the mock's pages can be edited in Madav Studio (decision 34): pull request 3, reviewed, merged on 1 January 2027.
- The two download tiles, and the PowerPoint download as an editable file that Madav Studio takes as a slide file (decisions 36 and 37): pull request 4.
- The sixth round of 22 ideas, on the ideas page and all in the mock (decision 38), with its checks `play9.cjs` to `play12.cjs`: pull request 5.

## Running

No worker of the plan. The coordinator puts "the file stays the truth" into the mock (decision 43), on the branch `claude/too-complicated`, draft pull request 8.
An uploaded PowerPoint file is kept as it is, its colours are sorted into roles, the sliders recolour them, and the PowerPoint tile gives the same file back with only its colours changed.
It is in the mock and its artifact since 1 January 2027, checked by `play13.cjs` on six files and by the coordinator's own comparison of three: only colour values differ, the animation is identical, and "Back to my file's colours" gives the original back. Not reviewed or merged yet.

Next, on the same branch (decision 44): the twenty-nine capabilities that can work on an uploaded slide are made to work for it, in two parts.

1. Colour only (eleven): 1, 7, 39, 40, 41, 42, 47, 50, 52, 54, 56. Several come with the kept file's build.
2. Beside the slide (eighteen): 5, 6, 14, 24, 25, 26, 29, 30, 55, 75, 79, 80, 84, 85, 86, 87, 88, 89.

The numbers are those of `docs/pages/mock-capabilities.md`. Both parts are in the mock and its artifact since 2 January 2027, checked by `play14.cjs` and by the coordinator's own comparison of six files. Not reviewed or merged yet.

In the mock and its artifact since 2 January 2027 (decisions 45 and 46), checked by `play15.cjs` and by the coordinator's own comparison of 70 redesigned files; not reviewed or merged yet: design changes written into the kept file in place, each to be taken back.
The look (soft, bold, glass, neon, depth), the shape of its boxes, format on every page, fonts, a living ground, motion where a slide has none, a ready design and mood words as the sum of these, and each for one slide alone.
With them (decision 46): the eight that change his words or add to his slide (11, 12, 13, 27, 51, 60, 82, 83), each to be taken back.

## The short list of the handover

Handed over by `session_01AxkzwaSso3Sp1GjRj23BsH`. What this page held before: `docs/history/handover-first-version-2027-01-01.md`.

- On 1 January 2027, after the PowerPoint download, he asked for more ideas ("More ideas"): a sixth round of 22 stands on `docs/pages/more-ideas.md`, as notes.
- Where the owner stands: he asks for ideas, has each one put into the mock, and tries it. The last round put in twenty-two ideas and one press for a light or a dark presentation (decision 30 and decision 31). He has not answered yet what he thinks of them.
- The agent's advice, not answered yet: before more ideas, prove that a page can be edited in Madav Studio, by writing a real template file from the mock and opening it in a local copy of the Studio, changing nothing there.
- Every idea stands on the page `docs/pages/more-ideas.md`, in five rounds. His own words stand in `docs/decisions.md`, 1 to 31.
- The mock: https://claude.ai/artifact/Bht7X2CLs2r92BXudF6Y4V . An older one on a design board is superseded and not deleted: https://claude.ai/artifact/9NgYqWDwArJ4LthRn7pJLb
- What a new session does not have: the owner's fifteen example presentations (he uploaded them to the old session; ask him for them only when they are needed), and the checkouts of Madav Studio and of the House theme (add each, to read).
- Adding either repository switches the locks off: run `node tools/setup.mjs` then, and `node tools/gate.mjs --ci` before finishing.
- The new coordinator's arrival found nothing missing: no worker runs, no pull request is open, and the mock and the status page are as on `main`.

### Decided for the owner since the last handover

There was no handover before this one: these are the choices taken for him since the project was set up.

- The mock's parts and its checks are kept in `docs/materials/engine-mock/`, so that a new session can change the mock. He was told, not asked.
- A draft of the blueprint's first chapters and a plan of 39 steps were written before he said he was still brainstorming. They stay as notes, on his word (decision 23). The chapters are behind his later words: the final blueprint is drafted anew from the decisions.
- Step 37, step 38 and step 39 were written from his words without a question.
- In the mock, "You are here" became the status "Doing" of a step.
- The light face of a dark presentation is set clearer than a mirror of the dark one.
- The mock reads the first twelve slides of an uploaded file.
- The presentation file the mock downloads holds each page as a picture.

### Faults found since the last handover

- Design changes on a kept file: on a cover the title goes left while its subtitle stays centred. Tables, charts and bullets are not drawn in the mock. A style taken from a picture moves colours only.
- Any language knows 22 titles. Icons in his file are left alone. Motion written into his file was never played in PowerPoint.
- A kept file with pages added: his slides have no way back to the menu in PowerPoint, and after a reload the mock asks for the file again. Picture words come from the slide's words, not from what the picture shows.
- A kept file: pictures, embedded sheets, colours written by name, grey shadows and a tint's own strength are not moved. Turning a light deck dark can leave a table in a ready style, or a locked dark heading, hard to read; the page counts them. A file that names no ground colour stays white.
- A kept file's slides are shown by the mock's own drawing, 60 at most, charts and tables as named boxes. Not tried: PowerPoint itself, a deck of the owner's.
- The way back from Madav Studio reads the PowerPoint file the Studio saves: not tables, charts or animation; in another layout some changes find no place. No way back by a template file was found.
- In Madav Studio a place to type (`ph: 1`) keeps its bracket words until they are emptied by hand. The figures from a dashboard are made up in the mock.
- Madav Studio drops the menu page's jumps and the words for pictures from the PowerPoint file; it keeps the build-up. The mock says so.
- The small scan code on the closing page was not read once, with the longest address, from the PowerPoint file as LibreOffice draws it. No real phone was tried.
- With 12 items, icons, status marks and every house rule on at once, some pages of the mock hold more than 80 things (up to 109 were measured before a mending; not measured again). The Studio then leaves things out.
- An own logo given as SVG makes its page a picture in the PowerPoint file. A dark guest logo on a dark cover gets no light ground.
- Editing in Madav Studio is proven for the mock's 33 pages as they stand (decision 34, `docs/pages/studio-editing.md`). Not carried yet: the mock's fonts, the ground of dots, true curves; words filled with a gradient come in one colour.
- A ground pattern's lines are written as one thing, so that no page passes the Studio's 80 things (76 at most in the settings tried).
- Not tried: the file in PowerPoint itself (LibreOffice shows small spaced-out labels cut), and in Madav Studio as it runs for the owner with his sign-in.
- The ground of dots is left out of the PowerPoint file: a pattern fill covers the whole slide in the Studio. A page with a photo is saved as a picture.
- Not tried: the mock's downloads inside the Claude app, where each save is confirmed, and its microphone.
- The reader of uploaded files does not carry over shadows, glows, 3D, charts, tables, animation, drawings of the slide master, or a font the device lacks.
- Only the cover is arranged anew for a square or an upright page; the other pages are fitted.
- Where an idea needs a model or a service, simple rules stand in. Each such place says so in the mock, and the list stands in `docs/reference/brainstorm-and-mock.md`.
- The repository is public, and the template's page says to choose Private.

## Waiting for the owner

- To try: upload a file, then Designs, "Ready designs": his own slide is shown in each design, and one press puts it on all his slides (decision 45).
- To try: upload a PowerPoint file under Pages, "Your own presentation"; it is kept whole. Press "Move its colours", then the tile PowerPoint gives your file back with only its colours changed (decision 43).
- Your next points of feedback: you named this one "the first".
- Your word on each capability of the mock, by its number: the page "Everything the mock can do" (89 capabilities and 40 kinds of page). Each row says what it does and how to check it in the mock. Keep, drop, or ask. Nothing is taken out before you say how far (decision 39).
- To try: the sixth round in the mock, 22 ideas. Where each is pressed stands on the page "More ideas for the engine", its last part.
- To try: in the mock, the tile PowerPoint saves an editable file (decision 37). Bring it into Madav Studio: New, New presentation, Bring your own template, A slide file. Open it in PowerPoint too: that was not tried here.
- What the proof found, to read: the page "Can a page of the engine be edited in Madav Studio?".
- Your next idea, or what you think of the last round in the mock: https://claude.ai/artifact/Bht7X2CLs2r92BXudF6Y4V
- "Start creating", when the brainstorm has arrived: then the blueprint is drafted from the final version for you to approve (decision 23).
- Still open from before: how many company colours a person can set, two or up to five; an open page or a sign-in for customers, and where the engine runs; the font on the slides.
- Which of the ideas go into the plan, and which steps belong to the first version. All of it is notes until then.
- The repository is public. It is changed in the repository's Settings, by you alone.

## Questions waiting for their step

(none)
