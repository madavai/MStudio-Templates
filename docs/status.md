# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
It says what is happening now. A rule that lasts stands in `docs/reference/` or `docs/decisions.md`, and is only named here.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/PM16KEBJTbA8nmwcVypCdq

## In one line

The owner is brainstorming what the engine should do. Nothing is agreed and nothing of the product is built. A playable mock shows every idea so far.
Editing in Madav Studio is proven for the mock's pages, and the mock's PowerPoint download is the editable file the Studio takes (decision 37).
The mock is trimmed to sixty-four capabilities, at his word (decision 48); he looks through it once more.
He now goes through every capability of the mock by number, to say what is needed (decision 39).
He now trims the mock to what is wanted; then the final blueprint is drafted (decision 47).
The first point is in the mock: an uploaded PowerPoint file is kept whole, and its colours and its design can be changed (decisions 42 to 46).
 A coordinator took over from the session that set the project up on 1 January 2027.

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
- The list of every capability of the mock, and how to check each (decision 39): pull requests 6 and 7.
- An uploaded PowerPoint file in the mock: kept whole, recoloured and redesigned, with the eight that change words or add to a slide (decisions 40 to 46), and its checks `play13.cjs` to `play15.cjs`: pull request 8, reviewed.
- The mock trimmed from eighty-nine capabilities to sixty-four, out of its code (decision 48): pull request 9, reviewed.

## Running

None.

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

- Design changes on a kept file: tables, charts and bullets are not drawn in the mock. A style taken from a picture moves colours only.
- Icons in his file are left alone. Motion written into his file was never played in PowerPoint.
- A kept file with pages added: his slides have no way back to the menu in PowerPoint, and after a reload the mock asks for the file again.
- A kept file: pictures, embedded sheets, colours written by name, grey shadows and a tint's own strength are not moved. Turning a light deck dark can leave a table in a ready style, or a locked dark heading, hard to read; the page counts them. A file that names no ground colour stays white.
- A kept file's slides are shown by the mock's own drawing, 60 at most, charts and tables as named boxes. Not tried: PowerPoint itself, a deck of the owner's.
- The way back from Madav Studio reads the PowerPoint file the Studio saves: not tables, charts or animation; in another layout some changes find no place. No way back by a template file was found.
- In Madav Studio a place to type (`ph: 1`) keeps its bracket words until they are emptied by hand.
- Madav Studio drops the menu page's jumps from the PowerPoint file; it keeps the build-up. The mock says so.
- The small scan code on the closing page was not read once, with the longest address, from the PowerPoint file as LibreOffice draws it. No real phone was tried.
- With 12 items, icons, status marks and every house rule on at once, some pages of the mock hold more than 80 things (up to 109 were measured before a mending; not measured again). The Studio then leaves things out.
- An own logo given as SVG makes its page a picture in the PowerPoint file.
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
- New direction: the engine is two options, upload and restyle, or a prompt (decision 50). The mock is still trimmed one by one, on his word: the list below goes on.
- The second trim of the mock, one by one (decision 49). Nothing is removed before he says "completed"; then the final blueprint is drafted.
  - To remove, whole tabs (decision 51): Designs, Process, Look, Brand; and Surprise me with its Keep row.
  - To remove in Pages: Ready decks, Add a page, A menu page, On every page, Format, and all else that edits a deck. What stays: Your own presentation, What changed, and the tab Colours.
  - To remove in Create: 59 Icons by a word, 71 Icon library, 72 Numbers as pictures, 73 A picture in your colours. Asked: does the whole tab go?
  - Asked: he wrote "5. Studio" with no word beside it, and "6." empty. Your decks and sharing, in Pages, was not named: it is no colour, so it goes.
  - To understand first: none named yet.
- To try: in the mock, the tile PowerPoint saves an editable file (decision 37). Bring it into Madav Studio: New, New presentation, Bring your own template, A slide file. Open it in PowerPoint too: that was not tried here.
- What the proof found, to read: the page "Can a page of the engine be edited in Madav Studio?".
- Your next idea, or what you think of the last round in the mock: https://claude.ai/artifact/Bht7X2CLs2r92BXudF6Y4V
- "Start creating", when the brainstorm has arrived: then the blueprint is drafted from the final version for you to approve (decision 23).
- Still open from before: how many company colours a person can set, two or up to five; an open page or a sign-in for customers, and where the engine runs; the font on the slides.
- Which of the ideas go into the plan, and which steps belong to the first version. All of it is notes until then.
- The repository is public. It is changed in the repository's Settings, by you alone.

## Questions waiting for their step

(none)
