# The engine mock, as it was built

These are the parts of the playable mock the owner tries during the brainstorm. It is a mock, not product code: nothing here is built into the engine, and nothing of the plan depends on it.

- `core.js`: the colour rule and the drawing of every page.
- `ui.js`: the controls, the checks, the downloads.
- `pptx.js`: reading an uploaded PowerPoint file.
- `colour.txt`, `cwhtml.txt`, `cwjs.txt`, `css.txt`: the colour arithmetic, and the Colours window rebuilt to match Madav Studio's.
- `icons.json`: the Madav House theme's icons, as its own objects draw them.
- `build.py`: puts it all into one HTML file, with the theme's stylesheet, fonts and wordmark.

To build it: `python3 build.py <the project folder of a madav-house-theme checkout> <the file to write>`. The theme is `madavai/madav-house-theme`; the mock was built against its state of 31 December 2026.
The built file is kept as the owner's artifact, named in `docs/status.md`, not in this repository.
