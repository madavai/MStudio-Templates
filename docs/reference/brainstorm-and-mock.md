# The brainstorm and its mock

How the owner and the session that talks with him work while he is brainstorming, and how the playable mock is changed. Open it before you answer him or touch the mock.

## What it is for

The owner is finding out what the template engine should do. He thinks by trying things: an idea is only real to him when he can press it.
So there is a mock, one HTML page kept as his artifact, that holds every idea so far. It is a mock: nothing in it is product code, and the plan does not depend on it.

## How the owner works

- He asks for ideas, then asks to see each one in the mock. Give the ideas in plain words, grouped, the strongest first, and say which need a model or a service.
- He wants a page he can press, never a picture. Everything is "select, press, use": he chooses, he never builds from scratch.
- No blueprint is made until he says "start creating" (decision 22). Until then the blueprint and the plan hold notes, and nothing in them is agreed (decision 23).
- His own words go into `docs/decisions.md`, a line each. An idea of the agent's goes onto `docs/pages/more-ideas.md`, as a note, in its round.
- He often sends several messages while the agent is working. Answer each one, in the order they came.

## How the mock is changed, step by step

The session that talks with the owner changes the mock itself, a coordinator too: the mock is not product code, so it needs no step, no brief and no worker.

1. Its parts stand in `docs/materials/engine-mock/`. `README.md` there says what each part is.
2. Add the repository `madavai/madav-house-theme`, to read: the build takes the theme's stylesheet, fonts and wordmark from it. Adding a repository switches the locks off: run `node tools/setup.mjs` then, and `node tools/gate.mjs --ci` before you finish.
3. Change the parts. `core.js` is the colour rule and the drawing of every page; `ui.js` is the controls; `pptx.js` reads an uploaded file; `kept.js` keeps one whole and moves its colours; `beside.js` holds what stands beside its slides; `restyle.js` and `restyle-ui.js` give its slides another design; `studio.js` turns a page into editable objects, for the PowerPoint download and for the Studio's template file; `build.py` holds the page's frame and its cards.
4. Build: `python3 build.py <the project folder of the theme> <the file to write>`, from that folder.
5. Try it in a browser with the scripts in `checks/`: each presses the controls, writes pictures and prints what it found. Look at the pictures before you say anything works.
6. Send the built file to the owner's artifact, slug `56b0a2f2-e0f3-4263-b86e-73dba733584e`, as `index.html`. Its capability `downloads` is declared.
7. Then the papers: his words and the ideas written down, `node tools/report.mjs`, the gate, a commit, a push, and the status page sent to its artifact, slug `b4f3fb7d-a2c2-4480-a4a8-15127d8512fc`.

## The proof of editing in Madav Studio

Decision 26 says every page can be edited in Madav Studio. Two checks of the mock prove it for the pages as they are, and are run again when the mock's drawing changes.

1. Add the repository `DTCKit/dtckit`, to read, and build its page: `python3 -m engine build --test` there writes `.test/index.html`.
2. `node checks/studio-file.cjs <the built mock> <a folder>` asks the mock's own rule (`studio.js`) for every page as template files, and prints what it could not carry.
   The form is the one the Studio publishes: `docs/data-contract.md`, "Templates", and `docs/canvas-contract.md` there.
3. `node checks/studio-open.cjs <.test/index.html> <a template file or the .pptx the mock saved> <pages.json> <a folder>` brings a file in as a person does, counts the things to choose on each slide and changes three.
   For a `.pptx`, `pages.json` holds the count of shapes on each slide: the mock keeps it as `window.lastDeck` after the download.
4. Look at the pictures it writes beside the mock's. What was found and what is left: `docs/pages/studio-editing.md`.

What holds for the engine from it: the Studio's slide is 10 inches wide, a slide takes 80 things and a template 30 slides, so the lines of a ground pattern are written as one thing.
The mock has two downloads, as small icon tiles: HTML and PowerPoint (decision 36). The PowerPoint file is the editable one (decision 37): every shape and text is a thing of its own, and Madav Studio takes it under Bring your own template, A slide file. The HTML is the web story; the Studio reads an HTML file as words only.
A page that holds what no shape can say (a photo, a picture cut to a form, an uploaded slide's own drawing) is saved as a picture, and the mock says how many. The ground of dots is left out, and the mock says so.

## Where simple rules stand in

These need a model or a service, which a mock has not. Each says so on the page, and each is named to the owner when it is shown.

- A deck from anything, speaking a story, headlines, speaker notes and the rehearsal: rules and ready sentences.
- Living figures and the deck that makes itself: no sheet is linked; a button makes new numbers up.
- Any language: the page headings only.
- The regions map: tiles, not true outlines, which need map data under a free licence.
- Photos: a drawn picture only. Icons: the 24 drawn for the mock.
- Sharing, saved decks, designs and colour sets: kept on the device. A colour lock has no sign-in behind it.
- Numbers pick their picture: a plain rule reads the names and the sum (times a line, shares a ring, the rest bars, largest first). No model judges what the numbers mean.
- The page for each step or region: the large words are places to fill, and only a region's rank and share are worked out.
- "Grew most" is the largest rise in percent. The rule does not know whether a rise is good.
- Words that fit: measured in the browser's own font. In PowerPoint another font can run a little wider.
- Colour by meaning: a name is matched letter for letter, capitals apart. "Sales" and "Revenue" are two names. The names without a meaning turn quiet on those pages.
- Divisions: three made-up examples. His own are kept on the device, and no company stands behind them.
- A guest logo: its most used colour, moved a little lighter or darker so that it is seen. It is gone when the page is opened anew.
- Approved pages: sample words, kept on the device when changed. Anybody can press "I am the company's owner": no sign-in stands behind it.
- The handout: its notes are the speaker notes, by rule. It is made in the light face, as a page to print.
- Words for every picture: a rule writes them from the page's kind and its words. Both downloads carry them; Madav Studio drops them when it takes the file in.
- A menu's tiles are the kinds of page in the deck (Explain, Steps, Numbers), not chapters of his own. HTML and PowerPoint keep the jumps; Madav Studio drops them.
- Item by item: in PowerPoint and Madav Studio the items come one a press, but those before are not dimmed.
- A code to scan: real, up to 62 letters. Whether the address exists is not checked.
- Back from the Studio: real for words, places, sizes, colours and added shapes of a PowerPoint file. The rule finds each engine page by its shapes, from the file's own note or what this device saved last. Tables, charts and animation are not read. A change finds no place where another layout has no such thing, and the page counts those.
- A page that is not the engine's: recoloured by rule, its shapes stay. Madav Studio's template file is not taken back: the Studio writes none of a changed deck.
- A new dress: simple rules choose the page, a model would choose better. A page counts only when every word and figure is on it; else the words stand on a plain page. Pictures and animation are left out, a chart becomes its figures, 24 slides at most.
- Places to type: what to write and how long is a rule's guess. In Madav Studio's template file each is marked `ph: 1`: a click only picks the text; emptied, it says "Add a text" and is not shown. PowerPoint has no such place on a plain slide.
- A file kept whole: real. The PowerPoint tile gives his own file back, and only what he pressed differs in its XML. Nothing is rebuilt. A card that cannot change his slides says "A page beside" and makes one, or "Not for your file".
- Its colours' roles: sorted by a rule, from how light and how grey a colour is, how often and how large it stands, and what it stands on. He moves or locks one where the rule is wrong.
- Its slides on the screen: the mock's own drawing, 60 at most, without inner shadows, 3D, charts, tables and animation. The file keeps all of it.
- Its readability: worked out from where the shapes stand, without turned shapes. Ready table styles and words on a picture cannot be mended by a colour value: the page counts them.
- Not moved in it: pictures, embedded sheets, colours written by a name (black, white), shadows in grey, animation, notes. A tint of a theme colour follows its theme colour; the tint itself stays.
- Its design: real, written in place. Look, shape, format, font, ground, frame and headings change fills, lines, effects, the form of rectangles, sizes, weight, side and face of words. Each is off until pressed and is taken back alone; one press gives the original byte for byte.
- What its design leaves: pictures, tables, charts, forms other than rectangles, boxes at the slide's edge or joined to another, thin lines. What the layout and the master draw takes the look with all slides, never with one alone.
- Its words in a new design: where a fill would take their contrast, the fill is made softer or the word's colour is changed. Words on a picture are not judged. A size is not raised where the words would leave their box. Measured in the browser's fonts.
- Its fonts: Calibri, Georgia, and Cambria standing in for Madav's own, because few computers have that one.
- Its icons: not told apart from other drawings, so they stay.
- Its motion: real, and written only on slides that have none of their own. Things that lie on each other come together; more than twelve are put in groups. Checked in LibreOffice's reading and by form, not played in PowerPoint.
- Its sections, for the section colour and the marker: the file's own, or a rule: a slide that is a title alone begins one.
- Its story shape: a rule from the titles, shown before it is applied. Only the list of slides is written anew. A file with sections keeps its order.
- Its figures with a name: changed wherever the same figure stands letter for letter, not in charts. No sheet is linked: the mock makes the next numbers up.
- Its headlines: by rule, from its table, its figures or the count of its points. One that has no room is not written. Its language: titles of a list of 22, the others stay and are named.
- One slide of it alone: real. A colour the theme names is written on that slide by its value. What the slide takes from its layout or theme without naming it stays the whole file's, and the page says so.
- Added pages in it: real. They become further slides in the same file, on one of its layouts, with its master's drawings off. A signed file, one in the strict form, or one whose slide list cannot be read letter for letter takes none: the page says so.
- Its menu: a tile for each of his slides, twelve at most, then for each run of slides. Nothing is put on his slides, so in PowerPoint they have no way back to it.
- Short and standard on it: a rule keeps the first, the last, and the slides with a table, a chart or figures. The others are marked hidden.
- Advice on it: rules count words, small letters, fonts, titles and contrast. Contrast is judged as its readability is.
- Its notes: a rule writes them from the slide's words. Into the file on a press, as notes pages; a slide with its own notes keeps them.
- Words for its pictures: the rule knows the slide's words, not what a picture shows, and writes which picture on which slide. Into the file on a press, where a picture has none.
- Saving it: its colours, roles, names, hidden slides and added pages are kept on the device, the file itself is not. After a reload it has to be dropped in again.
- It comes back changed: known by its name or by most of its words; roles, locks and names go over by colour. Pages the engine had added are then slides of the file like all others.
- Its web story, film, summary, posts and handout: pictures of the mock's own drawing, without inner shadows, 3D, charts, tables and animation.
- Figures from a dashboard: three made-up dashboards, and "A new day" makes the numbers up. The mark "live" is on the screen only.
- Versions: real, twelve at most, on the device. Logos, photos and the "before" pictures are not in them.
- From a sketch: not there at all.

## What must never happen

- Nothing in Madav Studio (the repository `DTCKit/dtckit`) is changed (decision 2). It is added to read, and read by what a person can do with it and by its published file form.
- The owner's fifteen example presentations show his taste only (decision 8). They carry another company's name: they are never put into the repository, and nothing of them is copied.
- The mock never pretends. What does not work says so on the page, and the agent says so in the chat.
- The mock is not product code. When the build starts, the engine is built anew in the project's parts, in TypeScript.

## Which files hold it

- `docs/materials/engine-mock/`: the mock's parts, its build and its checks.
- `docs/pages/more-ideas.md`: every idea, in its round.
- `docs/decisions.md`: the owner's own words.
- `docs/blueprint.md` and `docs/plan/`: notes of the brainstorm, not agreed.
