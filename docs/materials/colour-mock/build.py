# Builds the colour mock into one HTML file. Run from this folder:
#   python3 build.py <the project folder of a madav-house-theme checkout> <the file to write>
# The colour engine is the baseline's own (../engine-mock), not a copy: this page shows only what plays with colour. What the baseline's
# code still asks for and a person does not need stands in a hidden box.
import os, re, runpy, sys, tempfile
theme, out = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]); here = os.path.dirname(os.path.abspath(__file__))
os.chdir(here + '/../engine-mock'); tmp = tempfile.mkdtemp(); sys.argv = ['build.py', theme, tmp + '/base.html']
B = runpy.run_path('build.py'); os.remove(tmp + '/base.html'); os.rmdir(tmp); os.chdir(here)
card, field, picks, seg, toggle, rng, btn, tile, note, inp, drop, colour = [B[k] for k in 'card field picks seg toggle rng btn tile note inp drop colour'.split()]

panel = ''.join([
 card('Folder', 'Ready colours', '<div id="ready"></div>'),
 card('Target', 'Your two colours', '<p class="at-quiet" id="locked" hidden></p><fieldset id="colfs">' + colour(1, 'First') + colour(2, 'Second')
   + field('Goes with your first colour', '<div class="at-swatches"><div id="combos" role="group" aria-label="Combinations"></div></div>') + '</fieldset>', 'y-colours'),
 card('Sun', 'Mood', field('Dark to light', rng('light', 'Dark', 'Light', 'Mood: dark to light'), 'light') + btn('twin', 'Show the light twin') + note('', 'moodtx')
   + field('Calm to vivid', '<div class="bar" id="vbar"></div>' + rng('vivid', 'Calm', 'Vivid', 'Mood: calm to vivid'), 'vivid'), 'y-mood'),
 card('Wrench', 'Colour format', field('Gradient look', picks('look', [('soft', 'Soft'), ('bold', 'Bold'), ('glass', 'Glass'), ('neon', 'Neon')], 'Gradient look'))
   + field('Depth', rng('depth', 'Flat', 'Deep', 'Depth'), 'depth') + field('Shades', rng('shade', 'Flat', 'Deep', 'Shades'), 'shade'), 'y-look'),
 card('FileImage', 'Colours from a logo or a picture', drop('drop', 'logo', 'droptx', 'Choose a picture, or drop one here')
   + '<div class="at-swatches"><div id="found" role="group" aria-label="Colours found in the picture"></div></div>' + field('A found colour becomes', seg('as', [('1', 'First colour'), ('2', 'Second colour')], 'A found colour becomes')) + note('Only its colours are read. It stays on your device.', 'foundtx')),
 card('SlidersHorizontal', 'Each colour in your file', note('Left half: in your file. Right half: now. Press one to say what it follows, or to lock it.') + '<div id="kroles" class="pane"></div><div id="kmove" class="pane" hidden></div>' + btn('kmore', 'Show the rest')),
 card('CircleCheck', 'Readability', '<div class="line" id="guard" role="status"></div>' + toggle('cb', 'See it as a colour-blind reader'), 'y-read'),
 card('Save', 'Your colour sets', '<div class="line">' + inp('setname', 'A name for this set', 'A name for this colour set') + btn('saveset', 'Save') + '</div><div class="at-row wrap" id="sets"></div>' + note('', 'setstx')),
])
mine = '''<main class="app-page" id="main"><div class="at-page-col wide">
<img class="at-wordmark" width="618" height="109" alt="Madav" draggable="false" src="%s">
<div class="at-page-top"><header class="at-page-head"><div class="at-head-words"><h1 class="page-title">Play with the <em>colours</em>.</h1><p class="page-sub">Upload a presentation. Its words and its layout stay; its colours are yours to change.</p><p class="at-quiet" id="dlsay" role="status"></p></div>
<div class="at-head-tail after">%s</div></header></div>
<div id="take">%s<p class="at-quiet" id="uptx" role="status"></p></div>
<section id="stage" class="at-box at-card after"><div class="kbig"><div id="kbefore" hidden></div><div id="kafter"></div></div><div class="line wrapline">%s%s</div><p class="at-quiet" id="whosay" role="status"></p></section>
<section class="slides after" id="slides"></section>
</div></main>
<aside class="props after" id="props" aria-label="Colours">
<div class="at-box at-card" id="keptbar"><p class="at-quiet" id="kbartx"></p><div class="at-row wrap" id="kworn" aria-label="Changed now"></div><p class="at-quiet" id="kleft" role="status"></p>%s</div>
%s</aside>''' % (B['WORD'], tile('dlPptx', 'PowerPoint', 'Download your presentation in its new colours', 'Images'),
  drop('updrop', 'upfile', 'updroptx', 'Choose a PowerPoint file, or drop one here', '.pptx,.potx'),
  seg('ba', [('before', 'Before'), ('after', 'After')], 'Before or after'), seg('who', [('all', 'All slides'), ('page', 'This slide')], 'What a colour changes'), btn('kall', 'Back to my file'), panel)

ids = re.findall(r' id="([^"]+)"', mine); assert len(ids) == len(set(ids)), 'an id stands twice'
rest = B['body']; svg = rest[:rest.index('<nav')]; rest = rest[len(svg):]
for i in ids: rest = rest.replace(' id="%s"' % i, '')                 # this page's own control stands in its place
css = open('colours.css').read(); js = B['js']; at = '// ---- start, and keep what was chosen'; assert js.count(at) == 1
say = ' The logo is not placed on your slides until you switch it on.'; assert js.count(say) == 1; js = js.replace(say, '')      # there is no such switch here
js = js.replace(at, open('colours.js').read() + at)
html = '<!DOCTYPE html>\n<html lang="en" data-theme="dark">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Colour mock</title>\n<meta name="claude:search" content="A working mock: upload a PowerPoint file and play with its colours. Ready colours, two colours, mood, gradient look, colours from a picture, readability. Words and layout stay, and the same file is given back recoloured.">\n<style>\n' \
  + '\n'.join([B[k] for k in ('F_SERIF', 'F_SERIF_I', 'F_DISP', 'F_DISP_I', 'F_TEXT')] + [B['theme'], B['cwcss'], B['own'], css]) + '\n</style>\n</head>\n<body>\n' + svg + mine + '\n<div id="rest" hidden>' + rest + '</div>\n' + B['cw'] + '\n<script>\n' + js + '\n</script>\n</body>\n</html>\n'
open(out, 'w').write(html); print('colour mock', len(html))
