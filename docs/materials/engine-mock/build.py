# Builds the mock into one HTML file. Run from this folder:
#   python3 build.py <the project folder of a madav-house-theme checkout> <the file to write>
import json, base64, re, sys
T=sys.argv[1]
icons=json.load(open('icons.json'))
def ic(name, cls=''):
    s=icons[name]; assert s, name
    return s.replace('class="', 'class="'+cls+' ',1) if cls else s
b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
face=lambda fam, f, w, st: '@font-face{font-family:"%s";src:url(data:font/woff2;base64,%s) format("woff2");font-weight:%s;font-style:%s;font-display:swap}' % (fam, b64(T+'/fonts/'+f), w, st)
F_SERIF=face('Source Serif 4','source-serif-4-roman.woff2','200 900','normal'); F_SERIF_I=face('Source Serif 4','source-serif-4-italic.woff2','200 900','italic')
F_DISP=face('Madav Display','fraunces-roman.woff2','340 640','normal'); F_DISP_I=face('Madav Display','fraunces-italic.woff2','340 640','italic'); F_TEXT=face('Madav Text','inter-var.woff2','100 900','normal')
WORD='data:image/png;base64,'+b64(T+'/assets/Logos/wordmark.png')

# ---- the theme's own objects, written as it writes them
def card(icon, title, body, says='', open_=True):
    return '<details class="at-box at-card fold"%s><summary class="at-card-head">%s<h3>%s</h3><span class="at-quiet at-card-says"%s></span>%s</summary><div class="at-card-b">%s</div></details>' % (' open' if open_ else '', ic(icon), title, ' id="%s"' % says if says else '', ic('ChevronRight','at-card-fold'), body)
def field(label, inner, for_=''): return '<div class="at-field"><label class="at-field-l"%s>%s</label>%s</div>' % (' for="%s"' % for_ if for_ else '', label, inner)
def picks(id_, opts, label): return '<div class="at-picks tiles" id="%s" role="group" aria-label="%s">%s</div>' % (id_, label, ''.join('<button type="button" class="at-pick at-press" data-v="%s"><span class="at-pick-t">%s</span></button>' % o for o in opts))
def pchips(id_, opts, label): return '<div class="at-row wrap" id="%s" role="group" aria-label="%s">%s</div>' % (id_, label, ''.join('<button type="button" class="at-press at-chip" data-v="%s">%s</button>' % o for o in opts))
def seg(id_, opts, label): return '<div class="at-seg" id="%s" role="group" aria-label="%s">%s</div>' % (id_, label, ''.join('<button type="button" class="at-seg-b" data-v="%s">%s</button>' % o for o in opts))
def toggle(id_, text): return '<span class="at-toggle"><button type="button" role="switch" aria-checked="false" aria-label="%s" class="at-switch" id="%s"></button><span class="at-toggle-t">%s</span></span>' % (text, id_, text)
def rng(id_, lo, hi, label, mx=100): return '<div class="at-range"><span class="at-range-end">%s</span><input type="range" id="%s" min="0" max="%d" step="1" aria-label="%s"><span class="at-range-end">%s</span></div>' % (lo, id_, mx, label, hi)
def btn(id_, text, cls='', icon=''): return '<button type="button" class="at-press at-btn%s" id="%s">%s%s</button>' % (' '+cls if cls else '', id_, ic(icon) if icon else '', text)
def tile(id_, text, says, icon): return '<button type="button" class="at-press at-btn" id="%s" title="%s" aria-label="%s">%s%s</button>' % (id_, says, says, ic(icon), text)
def note(text, id_=''): return '<p class="at-quiet"%s>%s</p>' % (' id="%s"' % id_ if id_ else '', text)
def inp(id_, ph, label): return '<input class="at-box at-input" id="%s" type="text" placeholder="%s" aria-label="%s" autocomplete="off">' % (id_, ph, label)
def area(id_, ph, label, rows=4): return '<textarea class="at-box at-input" id="%s" rows="%d" placeholder="%s" aria-label="%s"></textarea>' % (id_, rows, ph, label)
def drop(zone, inp_, tx, text, accept='image/*'): return '<label class="drop" id="%s"><input type="file" id="%s" accept="%s" hidden><span id="%s">%s</span></label>' % (zone, inp_, accept, tx, text)
def chips(id_, opts): return '<div class="at-row wrap" id="%s">%s</div>' % (id_, ''.join('<button type="button" class="at-press at-chip" data-v="%s">%s</button>' % o for o in opts))
def box(id_): return '<div class="at-row wrap" id="%s"></div>' % id_
def colour(n, word): return ('<div class="line"><button type="button" class="at-swatch at-press" id="sw%d" title="%s colour: open Colours" aria-label="%s colour: open Colours"><i></i></button><span class="at-field-l grow">%s colour</span><span class="codev" id="cv%d"></span></div><div class="bar hues"></div>' % (n, word, word, word, n)
    + '<input type="range" class="plain" id="h%d" min="0" max="359" step="1" aria-label="%s colour: its hue">' % (n, word))

STEPSETS=[('Product','Discover,Design,Build,Launch,Grow'),('Quality','Plan,Do,Check,Act'),('Sales','Lead,Qualify,Propose,Close'),('Supply chain','Source,Make,Store,Ship,Deliver'),('Finance','Plan,Budget,Spend,Report'),('Growth','Seed,Launch,Scale,Lead'),('Hiring','Apply,Interview,Offer,Welcome')]
p_pages = ''.join([
 card('Paperclip','Your own presentation', drop('updrop','upfile','updroptx','Choose a PowerPoint file, or drop one here','.pptx,.potx') + seg('upKeep',[('1','Keep my file whole'),('0','Rebuild as engine pages')],'What happens to your file') + note('It stays on your device. Its slides then take the colours and the design you press.','uptx') + '<div id="upbox" hidden>'+toggle('upOwn','My slides wear these colours')+'</div>' + btn('keptgo','Show my file')
   + '<div id="keptbox" class="pane" hidden><div class="kpair"><div><div id="kbefore"></div><span class="at-quiet">Before</span></div><div><div id="kafter"></div><span class="at-quiet">After</span></div></div><div class="line">' + btn('kcol','Move its colours','primary') + btn('kback','Back to my file\u2019s colours') + '</div><div id="kroles" class="pane"></div><div id="kmove" class="pane" hidden></div>' + btn('kmore','Show the rest') + note('The number: how often it is used. Press one to move or lock it.') + note('Drawn here by the engine: without 3D, charts, tables, animation. The PowerPoint tile gives your file with all of it. Photos and picture logos keep their colours.') + '</div>'),
 '<div id="keptlist" hidden>' + card('FileDiff','What changed', '<div id="klines" class="at-list small"></div>', 'y-kdiff') + '</div>',
 card('Images','Ready decks', field('For a subject', pchips('deckseg',[('start','Start and end'),('sales','Sales'),('metrics','Metrics'),('finance','Finance'),('supply','Supply chain'),('growth','Growth'),('all','Everything')],'Ready decks'))
   + field('For an occasion', pchips('kits',[('review','Quarterly review'),('launch','Product launch'),('conference','Conference'),('training','Training')],'Kits for an occasion'))
   + field('For whom', seg('whom',[('board','Board'),('customers','Customers'),('team','Team')],'For whom')) + field('How long', seg('len',[('short','Short'),('standard','Standard'),('full','Full')],'How long')) + note('','lentx')),
 card('Plus','Add a page', field('Find a page by what you want to show', inp('need','compare two offers','What you want to show'),'need') + box('needres') + note('','addtx') + '<div id="shelf" class="pane"></div>'),
 card('Activity','Health check', '<div id="health" class="pane"></div>', 'y-health'),
 card('ListTree','A menu page', btn('menuadd','Add a menu') + note('A tile for each section: present in any order.','menutx')),
 card('SquareMenu','On every page', seg('few',[('0','More detail'),('1','Few words')],'How much writing') + toggle('pageNo','Page numbers') + toggle('footer','A company line at the foot') + toggle('secCol','A colour for each section') + toggle('where','Where we are in the deck') + note('','everytx'), 'y-every', False),
 card('Laptop','Format', picks('fmt',[('wide','Wide'),('classic','Classic'),('square','Square'),('upright','Upright'),('paper','Paper')],'Format') + note('The cover is arranged anew for a square or an upright page. The other pages are fitted, not yet rearranged.','fmttx'), 'y-fmt', False),
 card('BookMarked','Your decks, and sharing', btn('savedeck','Save these pages as my deck') + box('mydecks') + btn('share','Share this family with my company') + box('shared') + note('In the mock a shared family stays on this device: nothing is sent.','decktx'), '', False),
])
p_proc = ''.join([
 card('ListTree','The kind of process', picks('lp',[('0','Items'),('6','Arrows'),('1','Stairs'),('2','Cycle'),('5','Funnel'),('3','Mountain'),('4','Road')],'The kind of process'), 'y-kind'),
 card('ScrollText','Your steps, named once', '<div class="at-row wrap" id="stepsets">' + ''.join('<button type="button" class="at-press at-chip" data-s="%s" title="%s">%s</button>' % (s, s.replace(',',', '), n) for n,s in STEPSETS) + '</div>'
   + field('Or your own steps, with commas between', '<div class="line">'+inp('steps','First, Second, Third','Your own steps')+btn('nosteps','Clear')+'</div>','steps')
   + note('The same steps show as a process, a timeline, a roadmap, a pyramid, a flywheel, a journey, lanes, next steps and steps with detail.'), 'y-steps'),
 card('ClipboardCheck','Status of each step', box('stat') + note('Press a step to turn it from to do, to doing, to done. Every page that shows the steps follows.')),
 card('SlidersHorizontal','Items and their colours', field('Number of items', pchips('count',[(str(k),str(k)) for k in range(2,13)],'Number of items') + note('From seven on, a page sets its items in rows, a grid or a wheel.')) + field('Each item\'s colour', seg('many',[('0','Along the gradient'),('1','Many colours')],'Each item\'s colour')), 'y-count'),
 card('Maximize2','Overview, then detail', toggle('zoomP','A page for each step') + toggle('zoomM','A page for each region') + note('The same picture, with one part lit. The arrows on the page do the same.'), 'y-zoom'),
])
p_col = ''.join([
 card('Target','Your two colours', '<div id="kpage" class="pane" hidden><p class="at-quiet" id="kpagetx" role="status"></p><div class="line">' + btn('kpall','All slides') + btn('kpoff','Like the rest') + '</div></div><p class="at-quiet" id="locked" hidden>The colours are locked by the company. Shape, look and layout stay free.</p><fieldset id="colfs">' + colour(1,'First') + colour(2,'Second') + field('Goes with your first colour','<div class="at-swatches"><div id="combos" role="group" aria-label="Combinations"></div></div>') + '</fieldset>', 'y-colours'),
 card('BookMarked','Colour by meaning', '<div id="kmeans" class="pane" hidden></div><div id="means" class="pane"></div>' + btn('meanex','Try it with three figures') + note('','meantx'), 'y-mean'),
 card('Sun','Mood', field('Dark to light', rng('light','Dark','Light','Mood: dark to light'),'light') + btn('twin','Show the light twin') + note('','moodtx') + field('Calm to vivid','<div class="bar" id="vbar"></div>'+rng('vivid','Calm','Vivid','Mood: calm to vivid'),'vivid'), 'y-mood'),
 card('CircleCheck','Readability', '<div class="line" id="guard" role="status"></div>' + toggle('cb','See it as a colour-blind reader'), 'y-read'),
])
p_start = ''.join([
 card('MessageCircle','A deck from anything', area('any','Sales plan for the north&#10;Lead&#10;Qualify&#10;Propose&#10;Close&#10;Revenue: 120&#10;Customers: 340','What your deck is about',7) + drop('anydrop','anyfile','anydroptx','Or choose a text or CSV file','.txt,.md,.csv') + '<div class="line">'+btn('anygo','Make my deck','primary')+btn('speak','Speak it','','Mic')+'</div>' + note('In the real engine a model reads what you give. In the mock simple rules do, and a web address cannot be opened.','anytx')),
 card('ListTree','Story shape', chips('story3',[('problem','Problem and answer'),('before','Before and after'),('acts','Three acts')]) + note('Your pages are put in the order that persuades.','story3tx') + '<div id="storyplan" class="pane" hidden></div>'),
 card('Activity','Living figures', btn('sheetchg','The sheet changed') + note('Your named figures would be linked to a spreadsheet. The mock has no sheet: press the button to see every page follow new numbers.','sheettx')),
 card('CalendarClock','A deck that makes itself', seg('sched',[('none','Never'),('week','Every Monday'),('month','Every month')],'How often') + btn('schednow','Make the next one now') + note('','schedtx'), '', False),
 card('Search','Find any slide you ever made', inp('ever','funnel','What you remember of the slide') + box('everres') + note('It looks through the ready decks and the decks you saved.','evertx'), '', False),
])
p_coach = ''.join([
 card('CircleCheck','Design coach', '<div id="score"></div><div id="coachlist" class="pane"></div>' + btn('mendall','Mend everything'), 'y-score'),
 card('Sparkles','Make a page better', btn('better','Show three stronger versions') + note('Of the page you chose with its pencil, or else of the first page that has layouts.','bettertx')),
 card('Pencil','Headlines that say something', toggle('heads','Titles that say the message') + note('Each title becomes its message, and the figures get a "so what" line. Simple rules write them here; a model would write better ones.','headstx')),
 card('Globe','Any language', seg('lang',[('en','English'),('es','Espa\u00f1ol'),('de','Deutsch'),('hi','\u0939\u093f\u0928\u094d\u0926\u0940')],'Language') + note('The mock translates the page headings only. A model would translate everything and fit each page anew.','langtx'), '', False),
 card('Mic','Speaker notes and a rehearsal', btn('notes','Write my notes') + '<div id="knotesb" hidden>' + toggle('knotes','Put them into my PowerPoint file') + '</div>' + note('','notestx'), '', False),
 card('MessagesSquare','Words for every picture', toggle('alt','Show them under each page') + '<div id="kdescrb" hidden>' + toggle('kdescr','Write them on my pictures') + '</div>' + note('For readers who cannot see it. Both downloads carry them, Madav Studio drops them. Simple rules write them; a model would write better ones.','alttx'), 'y-alt'),
 card('Images','One content, every form', btn('film','Play it as a film') + btn('poster','A one-page summary') + btn('social','Square posts for social media') + btn('handout','A handout') + note('The HTML download is the web story.','formtx'), '', False),
])
p_design = ''.join([
 card('Folder','Ready designs', '<div id="designs"></div>' + note('Each design is shown in your own colours. A design changes shape, look, frame, headings and format. Your colours and your pages stay.','designtx'), 'y-design'),
 card('Images','From the gallery', '<div id="gallery"></div>' + note('Examples of designs other people could share. Press one to remix it: it wears your colours at once.','gallerytx'), '', False),
 card('CalendarClock','Seasons and events', chips('packs',[('newyear','New year'),('spring','Spring'),('fair','Trade fair'),('yearend','Year\'s end')]) + note('A pack brings colours, a ground and a design for the occasion.','packstx'), '', False),
 card('Brain','Your taste', note('','tastetx'), '', False),
 card('Save','Your own designs', '<div class="line">'+inp('dname','A name for this design','A name for this design')+btn('dsave','Save')+'</div>' + box('mine') + note('Change anything below, then save it as a design of your own.')),
 card('Pencil','All pages, or one page', seg('scope',[('all','All pages'),('page','One page')],'What a change applies to') + note('','scopetx') + btn('clearover','Back to the family\'s design'), 'y-scope'),
 card('SquareSplitHorizontal','Frame and headings', field('Frame', picks('frame',[('panes','Panes'),('band','Band'),('frame','Frame'),('orbit','Orbit'),('clean','Clean')],'Frame')) + field('Headings', seg('headS',[('left','Left'),('centre','Centre'),('bar','Bar')],'Headings'))),
 card('SlidersHorizontal','Format, on every page', field('Shades', rng('shade','Flat','Deep','Shades'),'shade') + field('Corners', rng('corner','Square','Round','Corners'),'corner') + field('Padding', rng('pad','Tight','Airy','Padding'),'pad') + field('Lines', rng('line','Thin','Thick','Lines'),'line') + field('Text size', rng('type','Small','Large','Text size'),'type') + field('Words', seg('weight',[('0','Light'),('1','Regular'),('2','Strong')],'Words'))),
])
p_look = ''.join([
 card('Sparkles','Mood words', picks('moodw',[('calm','Calm'),('bold','Bold'),('tech','Tech'),('luxury','Luxury'),('playful','Playful')],'Mood words') + note('One word sets colours, look, shape, depth and ground at once.','moodwtx')),
 card('Puzzle','Shape family', picks('shape',[('ribbon','Ribbon'),('sharp','Sharp'),('round','Round'),('circle','Circle'),('hex','Hexagon'),('blob','Blob')],'Shape family'), 'y-shape'),
 card('Wrench','Gradient look', picks('look',[('soft','Soft'),('bold','Bold'),('glass','Glass'),('neon','Neon')],'Gradient look') + field('Depth', rng('depth','Flat','Deep','Depth'),'depth'), 'y-look'),
 card('Images','Icons', picks('icon',[('line','Line'),('solid','Solid'),('two','Two-tone')],'The style of every icon') + btn('iconon','Put icons on my items') + note('','icontx'), 'y-icon'),
 card('Globe','Living ground', picks('pat',[('none','None'),('waves','Waves'),('dots','Dots'),('circuit','Circuit'),('map','Map lines'),('aurora','Aurora')],'Living ground') + field('Pattern', rng('patS','Faint','Strong','Pattern'),'patS') + field('Flow', rng('flow','Here','There','Flow'),'flow') + note('','patstx'), 'y-pat', False),
 card('Camera','Style from a picture', drop('sdrop','sfile','sdroptx','Choose a photo, a poster or a product shot') + note('Colours, mood and look are taken from it. It stays on your device.','stx'), '', False),
 card('RotateCw','Motion', picks('motion',[('none','None'),('rise','Rise'),('fade','Fade'),('zoom','Zoom'),('draw','Draw')],'Motion') + btn('play','Play it') + note('','motiontx'), 'y-motion', False),
 card('ListTree','Item by item', toggle('build','Build up every page') + note('Or the list button under one page. HTML: press, or the arrow keys. PowerPoint and Madav Studio: a press each, none dimmed.','buildtx'), 'y-build'),
])
p_brand = ''.join([
 card('FileImage','Your logo', drop('drop','logo','droptx','Choose a logo, or drop one here') + seg('as',[('1','As first colour'),('2','As second colour')],'Use a found colour as') + '<div class="at-swatches"><div id="found" role="group" aria-label="Colours found in the logo"></div></div>' + note('The picture stays on your device: only its colours are read.','foundtx') + toggle('showLogo','The logo on the cover and the closing')),
 card('Plus','A guest logo', drop('gdrop','guest','gdroptx','Choose the customer\u2019s logo, or drop one here') + '<div id="gfoundf">' + field('The colour taken from it', '<div class="at-swatches"><div id="gfound" role="group" aria-label="Colours found in the guest logo"></div></div>') + '</div>' + note('','gtx') + btn('goff','Take it off'), 'y-guest'),
 card('GitBranch','Divisions', box('divs') + btn('divoff','Back to the company') + '<div class="line" id="divsaver">'+inp('divname','A name for this division','A name for this division')+btn('divsave','Save')+'</div>' + note('','divtx'), 'y-div'),
 card('ClipboardCheck','Approved pages', picks('apprs',[('about','About us'),('values','Values'),('legal','Legal line')],'Approved pages') + field('<span id="apprl"></span>', area('apprw','','The words of the approved page',7),'apprw') + '<p class="at-quiet" id="apprtx" role="status"></p>' + btn('apprback','Back to the sample words') + toggle('owner','I am the company\u2019s owner') + note('The first line is the heading. No sign-in stands behind the switch in the mock; changed words stay on this device.'), 'y-appr'),
 card('Settings','House rules', field('The logo on every page', seg('logoAt',[('none','None'),('tl','Top left'),('tr','Top right'),('br','Foot')],'The logo on every page')) + field('The font of the slides', seg('font',[('modern','Modern'),('classic','Classic'),('madav','Madav')],'The font of the slides')) + toggle('margin','Wide margins') + toggle('brandLock','Lock the colours for everybody')
   + note('A company sets these once. Its people then change pages, shape and look, never the rules.','rulestx'), 'y-rules'),
 card('BookMarked','Company library', box('libkept') + note('','libtx'), '', False),
 card('Save','Your colour sets', '<div class="line">'+inp('setname','A name for this set','A name for this colour set')+btn('saveset','Save')+'</div>' + box('sets') + note('','setstx'), '', False),
])
p_make = ''.join([
 card('Pencil','Story first', area('story','Your title&#10;First point&#10;Second point&#10;Third point','Your story, a line each',5) + '<div class="line">'+btn('lay','Lay it out')+btn('unlay','Clear')+'</div>' + box('fittx') + note('The first line becomes the title. Each further line becomes a point, a step and a milestone. Long words shrink, then wrap; a long list goes on to a next page.')),
 card('Search','Icons by a word', inp('words','idea, team, build, launch, grow','A word for each item') + note('A word for each item, with commas between.','wordstx'), '', False),
 card('Cpu','Named figures', inp('nums','Revenue: 120, Customers: 340, Growth: 56','Your figures, each with its name') + note('Give a figure its name once. Every page that shows it uses the same number.','namedtx') + '<div id="kfigs" class="pane" hidden></div>' + box('propose2')),
 card('FileText','A table becomes a picture', area('table','North, 40&#10;South, 65&#10;East, 90','Your table: a name and a number on each line',4) + '<div id="propose"></div>' + toggle('tso','Bars: largest first') + note('A simple rule proposes the picture, no model. The turning arrow on the page shows the other ten.')),
 card('FileDiff','Then and now', area('vs','Revenue, 95, 120&#10;Customers, 310, 340&#10;Returns, 24, 18','A name, the figure then, the figure now',4) + note('','vstx') + field('What the two are called', inp('vsl','2025, 2026','What the two sets are called'),'vsl')),
 card('Target','One big number', box('bigpick') + note('Press a figure: it gets a page of its own.')),
 card('MessageCircle','Point at it', pchips('pointers',[('growth','Growth'),('finance','Finance'),('table','Your table')],'Charts that take a callout') + note('Press any bar or point on these pages, then type your "so what".')),
 card('Smartphone','A code to scan', inp('link','example.com','Your web address') + toggle('linkAt','On the closing page too') + '<p class="at-quiet" id="linktx" role="status"></p>', 'y-link'),
 card('SquareSplitHorizontal','Layouts', field('The timeline drawn as', seg('lt',[('0','Line'),('1','Wave')],'The timeline drawn as')) + field('The figures drawn as', seg('lf',[('0','Rings'),('1','Bars')],'The figures drawn as')), '', False),
 card('Camera','A photo that wears the colours', drop('pdrop','photo','pdroptx','Choose a photo for the profile slide') + note('It is tinted in your two colours, so any picture matches.'), '', False),
 card('Puzzle','Your own slide, from blocks', chips('blocks',[('title','Title'),('ribbons','Items'),('ring','Ring'),('cards','Cards'),('figures','Figures'),('picture','Picture'),('words','Words')]) + note('Switch blocks on in the order you want them. Add "Your own slide" to the deck to see it. Up to four besides the title.'), '', False),
 card('Copy','A wall of variations', btn('wallb','Show twelve versions') + btn('keep','Keep this version') + box('kept') + note('','kepttx'), '', False),
 card('Search','Icon library', inp('icq','team','A word for the icon you need') + '<div id="icgrid"></div>' + note('Press an icon to give it to the next item. The mock holds 24 icons drawn for it.'), '', False),
 card('Images','Numbers as pictures', seg('pic',[('dots','Dots'),('people','People'),('coins','Coins'),('houses','Houses')],'Numbers as pictures') + note('For "Your table" shown as rows of figures. Its turning arrow also gives a line, shares, a radar, gauges, boxes by size, a funnel and a flow.'), '', False),
 card('FileImage','A picture in your colours', btn('drawpic','Draw one for the profile page') + note('Searching free photos and taking a background away need a service, so the mock cannot do them.'), '', False),
 card('Brain','From a sketch', note('A photo of a hand drawing, rebuilt from the family\'s blocks. This needs a model and does not work in the mock.'), '', False),
])
p_studio = ''.join([
 card('GitMerge','Back from the Studio', drop('backdrop','backfile','backdroptx','Bring back the PowerPoint file you changed','.pptx') + '<p class="at-quiet" id="backtx" role="status"></p><p class="at-quiet" id="backlost" hidden></p>' + btn('backoff','Take my changes out') + note('Real: words, places, sizes and colours come back, from Madav Studio or PowerPoint. Then recolour and restyle.'), 'y-back'),
 card('Copy','A new dress', drop('dressdrop','dressfile','dressdroptx','Choose a presentation you already have','.pptx,.potx') + field('Its new design', box('dresspick')) + '<p class="at-quiet" id="dresstx" role="status"></p>' + btn('dressee','Before and after') + note('Real: your words and figures. Simple rules choose the pages; a model would choose better.') + note('','dressnote'), 'y-dress'),
 card('Pencil','Places to type', toggle('places','Show the places to type') + note('Madav Studio\u2019s template file marks them: emptied, one says \u201cAdd a text\u201d and is not shown to others. A click alone only picks it. PowerPoint has plain texts.'), 'y-places'),
 card('Activity','Figures from a dashboard', field('Dashboard', seg('boards',[('Sales','Sales'),('People','People'),('Service','Service')],'Dashboard')) + field('Show it as', seg('showas',[('rings','Ring'),('bars','Bar'),('big','Big number')],'Show it as')) + box('boardfigs') + '<p class="at-quiet" id="livetx" role="status"></p>' + btn('newday','A new day') + note('A stand-in: dashboards and figures are made up. The real link needs Madav Studio.'), 'y-live'),
 card('Archive','Versions', '<div class="line">'+btn('verkeep','Keep this version')+btn('vernow','Compare with now')+'</div><p class="at-quiet" id="vertx" role="status"></p><div id="vers"></div>' + note('Real, on this device only, twelve at most. One is kept by itself before a design, a deck or a division. Logos and photos are not in it.','verstx'), 'y-vers'),
])
NAV=[('start','MessageCircle','Start'),('design','Folder','Designs'),('pages','Images','Pages'),('proc','ListTree','Process'),('col','Target','Colours'),('look','Sparkles','Look'),('brand','BookMarked','Brand'),('make','Pencil','Create'),('studio','GitMerge','Studio'),('coach','CircleCheck','Coach')]
body = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs id="defs"></defs></svg>
<nav class="at-box at-side" id="side" aria-label="Template engine">
<div class="at-side-head"><span class="at-wordmark-go"><img class="at-wordmark" width="618" height="109" alt="Madav" draggable="false" src="%s"></span></div>
<div class="at-side-body fixed">%s
<div class="at-row wrap keep"><span class="at-quiet">Keep</span>%s</div><p class="at-quiet keepsay" id="supsay"></p>
<div class="at-list" role="list">%s</div></div>
<div class="at-side-scroll"><div class="at-list small" role="list"><div class="at-lh section"><span>Your deck</span><span class="at-num" id="deckn"></span></div></div><div class="at-list small" role="list" id="deck"></div></div>
<div class="at-side-foot"><div class="at-list" role="list"><button type="button" role="listitem" class="at-li" id="face">%s<span class="at-li-t">Light face</span></button></div></div>
</nav>
<main class="app-page" id="main"><div class="at-page-col wide">
<div class="at-page-top"><header class="at-page-head"><div class="at-head-words"><h1 class="page-title">Template <em>engine</em>.</h1><p class="page-sub">Choose your pages, your process and your colours. Select, press, use.</p><p class="at-quiet" id="dlsay" role="status"></p></div>
<div class="at-head-tail"><span class="at-quiet">Presentation</span><div class="at-seg" id="pface" role="group" aria-label="The face of the presentation"><button type="button" class="at-seg-b" data-v="dark">Dark</button><button type="button" class="at-seg-b" data-v="light">Light</button></div>%s%s</div></header></div>
<section class="at-section"><div class="slides" id="slides"><p class="at-quiet" id="empty" hidden>No page is chosen. Open Pages and pick a ready deck, or add a page.</p></div></section>
</div></main>
<aside class="props" id="props" aria-label="Settings">
<div class="at-box at-card" id="keptbar" hidden><p class="at-quiet" id="kbartx"></p><div class="at-row wrap" id="kworn" aria-label="On your slides now"></div><p class="at-quiet" id="kleft" role="status"></p><div class="line">%s</div></div>
%s
<div class="at-box at-card"><div class="at-card-head">%s<h3>Worked out from your colours</h3></div><div class="strip" id="strip"></div></div>
</aside>
<div class="scrim" id="info" hidden><div class="win at-box" role="dialog" aria-modal="true" aria-labelledby="info-t"><div><h2 id="info-t"></h2><p class="page-sub" id="info-s"></p></div><div id="info-b" class="pane"></div><div class="foot"><button type="button" class="at-press at-btn primary" id="info-dl" hidden></button><button type="button" class="at-press at-btn" id="info-no">Close</button></div></div></div>
<div class="scrim" id="filmv" hidden><svg id="film-s" viewBox="0 0 960 540" role="img" aria-label="Your deck, playing"></svg><span class="at-chip" id="film-n"></span></div>
<div class="scrim" id="wall" hidden><div class="win at-box" role="dialog" aria-modal="true" aria-labelledby="wall-t" style="width:1080px"><div><h2 id="wall-t">Twelve versions</h2><p class="page-sub">Press one: the whole family is made like it, in your colours.</p></div><div id="wall-b"></div><div class="foot">%s</div></div></div>
''' % (WORD, btn('surprise','Surprise me','','RotateCw'), ''.join('<button type="button" class="at-press at-chip" id="%s">%s</button>' % x for x in [('kCol','Colours'),('kLook','Look'),('kShape','Shape'),('kLay','Layout')]),
       ''.join('<button type="button" role="listitem" class="at-li" id="t-%s">%s<span class="at-li-t">%s</span></button>' % (k, ic(i), n) for k,i,n in NAV), ic('Sun'),
       tile('dlHtml','HTML','Download as HTML','Globe'), tile('dlPptx','PowerPoint','Download as a presentation','Images'),
       btn('kall','Back to my file') + btn('kbarall','All slides') + btn('keptoff','Show the engine\u2019s pages'),
       ''.join('<div class="pane" id="p-%s"%s>%s</div>' % (k, '' if k=='pages' else ' hidden', v) for k,v in [('start',p_start),('coach',p_coach),('design',p_design),('pages',p_pages),('proc',p_proc),('col',p_col),('look',p_look),('brand',p_brand),('make',p_make),('studio',p_studio)]),
       ic('SlidersHorizontal'), btn('wall-no','Close'))

cw=open('cwhtml.txt').read()
for a,b in [('class="btn go" id="cw-ok" type="button" style="min-width:84px"','class="at-press at-btn primary" id="cw-ok" type="button"'),('class="btn" id="cw-no"','class="at-press at-btn" id="cw-no"'),('class="btn cw-drop"','class="icon-btn at-press cw-drop"'),
            ('<span class="seg" id="cw-model" role="group" aria-label="Colour model" style="min-width:120px"><button data-v="rgb">RGB</button><button data-v="hsl">HSL</button></span>','<span class="at-seg" id="cw-model" role="group" aria-label="Colour model"><button type="button" class="at-seg-b" data-v="rgb">RGB</button><button type="button" class="at-seg-b" data-v="hsl">HSL</button></span>'),
            ('<div class="win" role="dialog"','<div class="win at-box" role="dialog"'),('<p class="sub" id="cw-line">','<p class="page-sub" id="cw-line">')]:
    assert cw.count(a)==1, a; cw=cw.replace(a,b)
old=open('css.txt').read()
cwcss='\n'.join(l for l in old.split('\n') if re.match(r'\.(cw-|scrim|win\b|win |foot)', l))
own = ''':root{--tx:var(--text);--tx2:var(--text-2);--tx3:var(--text-3);--acc:var(--accent);--acc-tint:var(--accent-tint);--acc-down:var(--accent-down);--title:var(--font-title);--read:var(--font);--code:var(--font-code);--bad:var(--bad)}
[hidden]{display:none!important}
body{display:grid;grid-template-columns:var(--sidebar) minmax(0,1fr) var(--session-panel);gap:var(--sidebar-gap);padding:var(--sidebar-gap);box-sizing:border-box;height:100vh;overflow:hidden}
#side{min-height:0}
.app-page>.at-page-col.wide{max-width:none;padding:0 var(--space-2) var(--space-5)}
.props{min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:var(--space-2);padding-right:var(--space-half)}
.pane{display:flex;flex-direction:column;gap:var(--space-2)}
.slides{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:var(--grid-gap)}
figure.slide{margin:0;padding:var(--space-3);gap:var(--space-2)}
figure.slide>svg{display:block;width:100%;height:auto;border-radius:var(--radius-small)}
.slides.cb figure.slide>svg{filter:url(#cbf)}
.line{display:flex;align-items:center;gap:var(--space-2);min-width:0}.grow{flex:1;min-width:0}
.at-row.wrap{display:flex;flex-wrap:wrap;gap:var(--space-2);align-items:center}
.keep{padding:0 var(--space-3)}.keep .at-chip{height:var(--chip-height);padding:var(--chip-padding);font-size:var(--size-small)}
.bar{height:var(--bar);border-radius:calc(var(--bar) / 2)}.hues{background:var(--hues)}
input[type=range].plain{width:100%;margin:0;accent-color:var(--accent);cursor:pointer}
.strip{display:flex;border-radius:var(--radius-small);overflow:hidden;border:1px solid var(--line)}.strip span{flex:1 1 0;height:var(--list-row)}
.drop{display:flex;align-items:center;justify-content:center;min-height:calc(var(--control) * 2);padding:var(--space-3);border:1px dashed var(--line-strong);border-radius:var(--radius);color:var(--text-2);cursor:pointer;text-align:center}
.drop:hover,.drop.over{background:var(--accent-tint);color:var(--text)}
.chip-go{all:unset;cursor:pointer}.dab{display:inline-block;width:var(--space-5);height:var(--space-3);border-radius:var(--radius-small)}
#icon,#apprs{grid-template-columns:repeat(3,minmax(0,1fr))}#means .line{gap:var(--space-1)}#means .line:first-child{min-height:var(--icon-box)}.meanname{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#apprtx:empty{display:none}
figure.slide{position:relative}.over{position:absolute;left:var(--space-3);right:var(--space-3);top:var(--space-3);pointer-events:none}.spot{position:absolute;box-sizing:border-box;border:1px dashed currentColor;border-radius:2px;pointer-events:auto;cursor:help}.spot.on,.spot:hover{border:1px solid var(--accent);background:var(--accent-tint)}.tip{position:absolute;box-sizing:border-box;height:14px;padding:0 5px;border-radius:4px;background:var(--panel);color:var(--text);font:500 9.5px/14px var(--font-code);letter-spacing:-.02em;white-space:nowrap}.tip.live{background:var(--accent);color:#fff;width:28px;height:12px;padding:0;text-align:center;border-radius:6px;font:500 8.5px/12px var(--font)}
#vers{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)}#vers:empty,#backtx:empty,#dresstx:empty,#vertx:empty{display:none}.ver{min-width:0}.ver .dpick{width:100%}.ver .dpick>span{overflow:hidden;text-overflow:ellipsis}.ver .line{justify-content:flex-end;gap:0}
.pairs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--space-3);align-items:start}.pairs>div{min-width:0}.pairs svg{box-shadow:0 0 0 1px var(--line-strong)}.pairs .both{grid-column:1 / 3;display:flex;gap:var(--space-2);align-items:center}.pairs .diff svg{outline:2px solid var(--accent);outline-offset:1px}.pairs .none{display:grid;place-items:center;aspect-ratio:16 / 9;margin:0;border:1px dashed var(--line-strong);border-radius:var(--radius)}#info .win:has(.pairs){width:1080px}
.kpair{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2);font-size:var(--size-small)}.kpair>div{min-width:0}.kpair svg{display:block;width:100%;height:auto;border-radius:var(--radius-small);box-shadow:0 0 0 1px var(--line-strong)}#keptbox .line{flex-wrap:wrap}#keptbox .line .at-btn{flex:1 1 auto}#upKeep{grid-auto-flow:row;width:100%}#upKeep .at-seg-b{width:100%}.kbeh{margin:0;padding:var(--space-1) var(--space-3)}#kroles{gap:var(--space-1)}.krow{display:grid;grid-template-columns:92px minmax(0,1fr);gap:var(--space-2);align-items:start}.krow>.at-field-l{padding-top:var(--space-1)}.kset{display:flex;flex-wrap:wrap;gap:var(--space-1)}.kone{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;min-width:30px;border-radius:var(--radius-small)}.kone:focus-visible{outline:2px solid var(--accent)}#klines{max-height:340px;overflow-y:auto}#klines .at-li{height:auto;padding-block:var(--space-1);text-align:left}.ksays{display:block;white-space:normal;min-width:0;font-size:var(--size-small)}.ksays .at-quiet{display:block}.ksays b{font-weight:var(--weight-semibold)}details.idle>summary::after{content:"Not for your file";order:2;color:var(--text-3);font-size:var(--size-small);white-space:nowrap}details.idle[data-kept=beside]>summary::after{content:"A page beside"}.small1{display:block;width:100%}.small1 svg{display:block;width:100%;height:100%}#keptbar{flex:none}#keptbar .line{flex-wrap:wrap}#kworn .at-chip{max-width:100%}.figs figure[data-up] [data-fig]{cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px}#kfigs .line{align-items:stretch}.kfval{width:96px;flex:none}details.idle>summary .at-card-says{display:none}details.idle>summary .at-card-fold{order:3}.keepsay{margin:0;padding:0 var(--space-3)}#kpage .line{flex-wrap:wrap}.kposts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:var(--space-3)}
.icon-btn.down svg{transform:rotate(180deg)}
.codev{font-family:var(--font-code);font-size:var(--size-small);color:var(--text-2)}
fieldset{border:0;padding:0;margin:0;min-width:0;display:flex;flex-direction:column;gap:var(--space-2)}fieldset:disabled{opacity:var(--faded)}
#combos,#found,#gfound{display:flex;flex-wrap:wrap;gap:var(--space-2)}.at-swatch>i{display:block;width:100%;height:100%}
#propose .fitpick,#propose2 .fitpick{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2);align-items:start}.fitpick p{margin:0}#propose2{display:block}
#designs{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)}.dpick{padding:var(--space-1);display:flex;flex-direction:column;gap:var(--space-1);font-size:var(--size-small);color:var(--text-2);text-align:left}.dpick svg{display:block;width:100%;border-radius:var(--radius-small)}.dpick span{padding:0 var(--space-1) var(--space-1)}
#gallery{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)}#icgrid{display:flex;flex-wrap:wrap;gap:var(--space-1)}
#filmv{background:#000;flex-direction:column;gap:var(--space-3);cursor:pointer}#film-s{display:block;width:min(96vw,168vh);height:auto;border-radius:var(--radius)}
#info .win{width:720px}#info-b svg{display:block;width:100%;height:auto;border-radius:var(--radius)}
#score{display:flex;align-items:center;gap:var(--space-3)}#score svg{width:72px;height:72px;flex:none}
#wall-b{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:var(--grid-gap)}
.wallpick{padding:var(--space-2)}.wallpick svg{display:block;width:100%;border-radius:var(--radius-small)}
.win h2{font-family:var(--font-title);font-size:var(--size-heading);font-weight:var(--weight-semibold);line-height:var(--line-tight);margin:0}
.b-off{opacity:0;visibility:hidden}.b-dim{opacity:.4}.b-on{opacity:1}figure.slide g.mv{transition:opacity .25s}@media (prefers-reduced-motion:reduce){figure.slide g.mv{transition:none}}
.mv{transform-box:fill-box;transform-origin:center}
.play .mv{animation:var(--an,rise) .55s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i)*110ms + 150ms)}
.play .dr{stroke-dasharray:100;stroke-dashoffset:100;animation:draw 1.1s ease-out forwards}
@keyframes rise{from{opacity:0;transform:translateY(26px)}}@keyframes fade{from{opacity:0}}@keyframes zoom{from{opacity:0;transform:scale(.6)}}@keyframes draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.play .mv,.play .dr{animation:none;stroke-dashoffset:0}}
@media (max-width:1180px){body{grid-template-columns:var(--session-panel) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}#side{grid-column:1;grid-row:1;max-height:46vh}.props{grid-column:1;grid-row:2}#main{grid-column:2;grid-row:1 / 3}}
@media (max-width:760px){html,body{height:auto}body{display:flex;flex-direction:column;height:auto;overflow:visible}#side{max-height:none}.at-side-scroll{max-height:32vh}.props{order:2;overflow:visible}#main{order:3;height:auto;overflow:visible}figure.slide .at-card-head{flex-wrap:wrap}figure.slide .at-card-head h3{white-space:nowrap}figure.slide .at-card-tail{margin-left:auto}.scrim{align-items:flex-end;padding:0}.win{width:100%;max-height:94vh;border-radius:var(--radius) var(--radius) 0 0}.cw-main{grid-template-columns:minmax(0,1fr)}.cw-lt{border-right:0;border-bottom:1px solid var(--line)}.cw-sq{height:112px}}
'''
theme=open(T+'/components/bundle.css').read()
IC={k: icons[k] for k in ['X','Plus','RotateCw','ArrowUp','ArrowLeft','Pencil','Maximize2','ListTree','SquareSplitHorizontal']}
js='const $ = (id) => document.getElementById(id);\nconst clamp = (v, a, b) => Math.max(a, Math.min(b, v));\nconst IC = %s;\nconst FONTFACE = %s;\n' % (json.dumps(IC), json.dumps({'modern':F_TEXT,'classic':F_DISP,'madav':F_SERIF}))
ui=open('ui.js').read(); assert ui.count('FONTCSS')>=2; ui=ui.replace('FONTCSS','FONTFACE[state.font]')
cwjs=open('cwjs.txt').read(); q="if (e.key === 'Escape' && !$('out').hidden) $('out').hidden = true; return;"; assert cwjs.count(q)==1; cwjs=cwjs.replace(q,'return;')
twice=[n for n in re.findall(r'^(?:async )?function (\w+)',open('colour.txt').read()+open('core.js').read()+ui+open('pptx.js').read()+open('studio.js').read()+open('both.js').read()+open('kept.js').read()+open('beside.js').read()+open('restyle.js').read()+open('restyle-ui.js').read(),re.M)]
twice=sorted({n for n in twice if twice.count(n)>1}); assert not twice, 'two parts use one name, the later would replace the earlier: '+', '.join(twice)
js+=open('colour.txt').read()+open('core.js').read()+ui+open('pptx.js').read()+open('studio.js').read()+open('both.js').read()+open('kept.js').read()+open('beside.js').read()+open('restyle.js').read()+open('restyle-ui.js').read()+cwjs+'''
// ---- start, and keep what was chosen when the page is renewed
function start(kept0) {
  if (kept0) Object.keys(state).forEach((k) => { if (typeof kept0[k] === typeof state[k] && (!/^c\\d$/.test(k) || /^#[0-9a-f]{6}$/i.test(kept0[k]))) state[k] = kept0[k]; });
  if (/(^|,)u\\d/.test(state.pages)) { const s = { id: state.kf.id, name: state.kf.name, st: keptState(JSON.parse(JSON.stringify(state))) }; state.pages = INIT.pages; state.upOwn = 0; if (s.id) keptWait(s); }   // the page was renewed: his file has to be dropped in again
  fields();
  const mq = matchMedia('(max-width: 760px)'), phone = () => document.documentElement.toggleAttribute('data-phone', mq.matches); mq.addEventListener('change', phone); phone();
  build(); paint();
}
if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => state);
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || null);
'''
html='''<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Template engine mock</title>
<meta name="claude:search" content="A working mock of a presentation template engine in the Madav House theme, with a dark and a light face. A person chooses pages from thirty kinds, defines a process, names steps and figures once, and sets two colours and a mood; every page follows. It reads an uploaded PowerPoint file, and saves the deck as an HTML page or a presentation document.">
<style>
%s
%s
%s
%s
</style>
</head>
<body>
%s
%s
<script>
%s
</script>
</body>
</html>
''' % (''.join([F_SERIF,F_SERIF_I,F_DISP,F_DISP_I,F_TEXT]), theme, cwcss, own, body, cw, js)
open(sys.argv[2],'w').write(html); print('built', len(html))
