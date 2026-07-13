#!/usr/bin/env python3
"""Generate a Word document containing the full prompt history for the CHAPI Barber Shop project."""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = Document()

# ---- Page margins ----
for section in doc.sections:
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.right_margin = Inches(1)

# ---- Helper: set default font ----
style = doc.styles['Normal']
style.font.name = 'Calibri'
style.font.size = Pt(11)

# ---- Title ----
title = doc.add_heading('CHAPI Barber Shop', level=0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
subtitle = doc.add_heading('Full Prompt History', level=2)
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER

# ---- Important notice box ----
notice = doc.add_paragraph()
notice.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = notice.add_run('IMPORTANT — PLEASE READ')
run.bold = True
run.font.size = Pt(12)
run.font.color.rgb = RGBColor(0xC0, 0x00, 0x00)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run(
    'This conversation is a continuation of a previous session that ran out of context. '
    'The previous session was condensed into a summary. That summary preserved the MEANING '
    'of the earlier prompts, but NOT the exact verbatim words.'
)
run.italic = True
run.font.size = Pt(10)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run('Prompts 1-30 are PARAPHRASED reconstructions from the summary - NOT the exact original words.')
run.italic = True
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0xC0, 0x00, 0x00)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run('Prompts 31-35 are VERBATIM - exactly as you typed them in this session.')
run.italic = True
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0x00, 0x70, 0x00)

doc.add_paragraph()  # spacer

# ---- Section divider ----
h = doc.add_heading('PROMPTS 1-30 - Paraphrased (from previous session summary)', level=1)
note = doc.add_paragraph()
run = note.add_run('WARNING: These are NOT the exact original words. Only the meaning was preserved when the previous session was summarized.')
run.italic = True
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0xC0, 0x00, 0x00)

paraphrased = [
    ('1', '(Initial) Build a full-stack premium barber shop website with grey colors, 3D designs, editable backend, hidden admin.'),
    ('2', '(Multiple cron review messages) "First assess current project status, perform QA testing, add features."'),
    ('3', '"NO NO MAKE IT SCROLLABLE LIKE BEFORE... include both logos... make everything better looking."'),
    ('4', '"MAKE THE SECOND LOGO ON THE BACKGROUND OF THE HERO... remove scroll animations... redesign meet chapi... redesign pricing area as carousel... redesign achievements with 3D flip cards... remove gift area completely... redesign visit us area."'),
    ('5', '"screenshot every part on phone and laptop, find every design problem, write a prompt for each."'),
    ('6', '"analyze each image more more more in detail... give me the best way to completely upgrade it."'),
    ('7', '"divide implementation into 5 parts, do the first one in detail."'),
    ('8', '"Continue and include pricing area."'),
    ('9', '"fix the writings are not visible... change card design fully again." (About + Pricing)'),
    ('10', '"fix the card... they are not visible... overlapping." (Pricing carousel spacing)'),
    ('11', '"fix the card over here too... not visible... overlapping." (Testimonials)'),
    ('12', '"add some tiktok videos and other things if there is nothing add some things."'),
    ('13', '"when peoples upload pics here needs to be approved... completely upgrade transformations section."'),
    ('14', '"REMOVE REWARDS SECTION COMPLETELY AND COMPLETELY UPGRADE THE FIND US SECTION."'),
    ('15', '"NO OPEN ON GOOGLE MAPS BUTTON... remove black and white celebrity images... make sliding faster."'),
    ('16', '"WHEN YOU CLICK BOOK YOUR CUTS, CHOOSE AMHARIC OR ENGLISH... make everything in Amharic."'),
    ('17', '"NO AMHARIC AT ALL."'),
    ('18', '"REMOVE THE AMHARIC OPTION FULLY AND MAKE THE HERO SECTION SPECIAL 3D DESIGN."'),
    ('19', '"FIX THIS PROBLEM: hydration mismatch error."'),
    ('20', '"I DON\'T WANT ANY SHAPE AROUND THE LOGO IMAGE... make it very bigger... remove second logo... make 3D things visible."'),
    ('21', '"REMOVE ANY STAR 3D ANIMATIONS AND REPLACE WITH SCISSOR... add PWA install section with 3D phone."'),
    ('22', '"you need to be able to change every links embeded... remove the writing at the end which says CHAPI Barber Shop Always fun always happy."'),
    ('23', '"mobile rendering bug in FAQ area... horizontal lines, tearing, white blocks, duplication."'),
    ('24', '"the problem is still there but you can\'t see it... flickering in the faq area."'),
    ('25', '"Ok this is getting too bad... completely remove the FAQ and remake it without any problems."'),
    ('26', '"the problem is still there." (with screenshots showing ghosting/duplication)'),
    ('27', '"When you slide the phone into left in the right side white thing happens... remove FAQ completely and rewrite it."'),
    ('28', '"finish what you started."'),
    ('29', '"Remove anything about the app outside the 3d phone design... download button inside the phone."'),
    ('30', '(Latest, in summary) "Forget the current hero section completely. Replace it with a luxury cinematic experience..." - a very detailed spec for a Three.js / WebGL hero with 12+ depth layers, 3D barber tools, cinematic lighting, golden particles, smoke, the logo as a 3D metallic crest, glass morphism cards, magnetic hover buttons, mouse/gyroscope parallax, and a premium scroll indicator.'),
]

for num, text in paraphrased:
    p = doc.add_paragraph()
    run = p.add_run(f'{num}. ')
    run.bold = True
    run.font.size = Pt(11)
    run = p.add_run(text)
    run.font.size = Pt(11)

# ---- Page break before verbatim section ----
doc.add_page_break()

h = doc.add_heading('PROMPTS 31-35 - VERBATIM (this current session)', level=1)
note = doc.add_paragraph()
run = note.add_run('These are your EXACT original words, exactly as you typed them. Nothing changed.')
run.italic = True
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0x00, 0x70, 0x00)

verbatim = [
    ('31', 'There is something lm view our work button so remove it there is scissor thing in the hero section view our work button'),
    ('32', 'I need the last result. You just got back to the first result idk what happened figure out what happened and when you did something you just got back to the very first result or something close to that so I need the last result'),
    ('33', 'This is not just for the hero but the entire website. I need the last result. You just got back to the first result idk what happened figure out what happened and when you did something you just got back to the very first result or something close to that so I need the last result'),
    ('34', 'I don\'t went rebuild because a lot things are lost must find and fix it i think things are hidden because this not just logo, pwa, sections only it is on the all website each section changes are lost it is at the very first now please PLEASE 🥺🙏 please find what made that and tell me if you can get everything back at place no rebuildings'),
    ('35', 'Please I went you to go over every prompts i gave you write every prompt here every without any words missing from start to finish divide each prompts with number. If you can\'t write everything at once here figure out a way to get it to me'),
]

for num, text in verbatim:
    p = doc.add_paragraph()
    run = p.add_run(f'{num}. ')
    run.bold = True
    run.font.size = Pt(11)
    run = p.add_run(text)
    run.font.size = Pt(11)

# ---- Final note ----
doc.add_paragraph()
p = doc.add_paragraph()
run = p.add_run('Why prompts 1-30 are not verbatim: ')
run.bold = True
run.font.size = Pt(10)
run = p.add_run(
    'When a conversation gets too long, the system condenses the old part into a summary to make room. '
    'That summary keeps the meaning but throws away the exact words. The original word-for-word text of '
    'prompts 1-30 no longer exists in any recoverable form. Only prompts 31-35 (from this live session) '
    'could be preserved word-for-word.'
)
run.italic = True
run.font.size = Pt(10)

# ---- Save ----
output_path = '/home/z/my-project/public/chapi-prompts-history.docx'
doc.save(output_path)
print(f'Saved: {output_path}')
