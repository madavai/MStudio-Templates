# The colour mock

A small playable mock: upload a PowerPoint file and play with its colours (decision 52). It is a mock, not product code.
A person cannot edit a slide in it: words, places and text sizes stay, and the same file is given back in its new colours.

It stands on the baseline, `../engine-mock/`: the rule that finds, sorts and moves the colours is read from there, not copied.
What the baseline's code still asks for and a person does not need stands in a hidden box of the page.

- `build.py`: the page, and everything put into one HTML file: `python3 build.py <the project folder of a madav-house-theme checkout> <the file to write>`.
- `colours.js`: the ready colours, before and after, all slides or one, and one colour of the file given a new one.
- `colours.css`: how the page lies, on a wide screen and on a phone.
- `checks/play1.cjs`: presses all of it: `node checks/play1.cjs <the built file> <a folder with logo.png> <a .pptx> [more .pptx]`. It compares each saved file with the original: words, places, sizes and forms.

What it holds: ready colours shown on his own slide, two colours, mood, colour format (gradient look, depth, shades), colours from a logo or a picture, each colour in the file, readability, colour sets.
A look is paint: Glass and Neon also give a shape a line, or a thicker one, as they do in the baseline.
Known limits are the baseline's: charts and tables are not drawn on the page but stand in the saved file; a file that names no ground colour does not turn dark; photos keep their colours.
