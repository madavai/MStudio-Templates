# The engine mock, as it was built

These are the parts of the playable mock the owner tries during the brainstorm. It is a mock, not product code: nothing here is built into the engine, and nothing of the plan depends on it.

- `core.js`: the colour rule and the drawing of every page.
- `ui.js`: the controls, the checks, the downloads.
- `pptx.js`: reading an uploaded PowerPoint file.
- `kept.js`: "the file stays the truth" (decisions 42 and 43): an uploaded PowerPoint file kept whole, its colours sorted into roles, moved by the sliders, and the same file given back.
- `beside.js`: what stands beside a kept file's slides (decision 44): pages of the engine added as further slides, slides left out, notes, words for pictures, advice, saving and coming back, and the web story, film, summary, posts and handout made from pictures of his slides.
- `restyle.js`: a kept file worn in another design (decisions 45 and 46): what each press writes into the XML of his slides in place, and the picture drawn from those same words. Nothing is moved, sized, grouped or put in another order; what is added is named `Engine ...`.
- `restyle-ui.js`: the same controls for a kept file, the small pictures of his own slide in each design, what could not be done, and the way back from each change.
- `studio.js`: a page as objects, each thing one of Madav Studio's editable kinds; from them the shapes and texts of the PowerPoint download (decision 37), and a template file of the Studio, which no button downloads (decision 36) and the check `checks/studio-file.cjs` asks for.
- `colour.txt`, `cwhtml.txt`, `cwjs.txt`, `css.txt`: the colour arithmetic, and the Colours window rebuilt to match Madav Studio's.
- `icons.json`: the Madav House theme's icons, as its own objects draw them.
- `both.js`: with Madav Studio, both ways: a deck that comes back, an old deck in a new dress, places to type, figures from a dashboard, versions.
- `build.py`: puts it all into one HTML file, with the theme's stylesheet, fonts and wordmark.

To build it: `python3 build.py <the project folder of a madav-house-theme checkout> <the file to write>`. The theme is `madavai/madav-house-theme`; the mock was built against its state of 31 December 2026.
The built file is kept as the owner's artifact, named in `docs/status.md`, not in this repository.

## The checks

`checks/` holds the scripts that press the mock's controls in a browser and write pictures to look at:
`node checks/play8.js <the built file> <a folder for the pictures>`. `open5.js` only opens the page in both faces; `play7.js` tries the designs; `play8.js` the fifth round's.
`play9.cjs` presses what the sixth round added, "Infographics that think", and counts text over text: `node checks/play9.cjs <the built file> <a folder for the pictures>`.
`play10.cjs` presses "One meaning, one colour": meanings, icon styles, divisions, a guest logo and approved pages: `node checks/play10.cjs <the built file> <a folder for the pictures>`.
`play11.cjs` presses "In front of people": a menu page, item by item, a code to scan, a handout and words for every picture: `node checks/play11.cjs <the built file> <a folder for the pictures> [a python with cv2, which reads the codes]`.
`play12.cjs` presses "With Madav Studio, both ways", with an old presentation and, where given, the Studio's page for the way back: `node checks/play12.cjs <the built file> <a folder for the pictures> <an old .pptx> [the Studio's .test/index.html] [more .pptx]`.
`play13.cjs` presses "Keep my file whole" and proves it: each file is saved recoloured and back again, and every part is compared byte for byte with colour values masked: `node checks/play13.cjs <the built file> <a folder for the pictures> <a .pptx> [more .pptx]`.
`play14.cjs` presses the twenty-nine capabilities of decision 44 on each kept file and proves the files it saves: his own slides differ in colour values, `show` and `descr` alone, every other change is one named, and with all taken off the original comes back: `node checks/play14.cjs <the built file> <a folder with logo.png> <a .pptx> [more .pptx]`. About a minute a file.
`play15.cjs` presses every change of design and of words on each kept file, alone, taken back alone, and all together, and holds each saved file against the original element by element, with a small XML reader of its own: `node checks/play15.cjs <the built file> <a folder with logo.png> <a .pptx> [more .pptx]`. About a minute and a half a file. It leaves his slides in each ready design as `<name>-d-<design>.pptx`.
`play14.cjs` holds the twenty-nine of decision 44; the changes of design and of words (decisions 45 and 46) are held by `play15.cjs`.
They need a small picture named `logo.png` in the folder for the pictures. `play6.js` was written before a file was kept whole: it waits for the words of "Rebuild as engine pages", now the second choice, and has not been run since. It also takes a third folder with the owner's example presentations, named `t01.pptx` to `t15.pptx`, which are not in this repository.
`studio-file.cjs` and `studio-open.cjs` prove that the pages can be edited in Madav Studio: each says at its head how it is run.
How the mock is changed and shown to the owner: `docs/reference/brainstorm-and-mock.md`.

