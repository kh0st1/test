#!/usr/bin/env python3
# Builds assets/alicloud-architecture.svg for the Gotong project.
# Official Alibaba Cloud service icons are inlined as <symbol> from assets/alicloud-icons/.
import os, re, html

ROOT = r'C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon'
ICONS = os.path.join(ROOT, 'assets', 'alicloud-icons')
OUT = os.path.join(ROOT, 'assets', 'alicloud-architecture.svg')

# ---------- palette ----------
ORANGE   = '#FF6A00'
BLUE     = '#1677FF'
BLUE_LN  = '#6AA9FF'
GREEN    = '#00A862'
GREEN_LN = '#5FCFA0'
INK      = '#1F2329'
SUB      = '#5B6673'
MUTE     = '#8A94A3'
DASH     = '#C3CAD4'
NONALI   = '#6E7684'
FONT     = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif"

parts = []
def add(s): parts.append(s)

# ---------- icon symbols ----------
def symbol(sid, filename):
    p = os.path.join(ICONS, filename)
    src = open(p, 'r', encoding='utf-8').read()
    m = re.search(r'<svg\b[^>]*>(.*)</svg>', src, re.S)
    inner = m.group(1)
    inner = re.sub(r'\sp-id="[^"]*"', '', inner)
    vb = re.search(r'viewBox="([^"]+)"', src).group(1)
    return f'<symbol id="{sid}" viewBox="{vb}">{inner}</symbol>'

SYMS = [
    ('ic-logo',    'alibaba-cloud-logo.svg'),
    ('ic-region',  'region.svg'),
    ('ic-vpc',     'vpc.svg'),
    ('ic-iot',     'iot-platform.svg'),
    ('ic-fc',      'function-compute.svg'),
    ('ic-pg',      'postgresql.svg'),
    ('ic-oss',     'oss.svg'),
    ('ic-ml',      'machine-learning.svg'),
    ('ic-ecs',     'ecs.svg'),
    ('ic-ram',     'ram.svg'),
    ('ic-sls',     'sls.svg'),
    ('ic-agw',     'api-gateway.svg'),
    ('ic-user',    'user.svg'),
    ('ic-cms',     'cloud-monitor.svg'),
]

# KMS: no icon exists in the official 2022 pack -> drawn by hand in matching style.
KMS_DRAWN = (
 '<symbol id="ic-kms" viewBox="0 0 1024 1024">'
 '<path fill="#FF6A00" d="M668 170c-130 0-236 106-236 236 0 26 4 51 12 74L170 756v98h98v-72h72v-72h72v-72h58l58-58'
 'c23 8 48 12 74 12 130 0 236-106 236-236S798 170 668 170z m0 128a56 56 0 1 1 0 112 56 56 0 0 1 0-112z'
 ' M668 234c-95 0-172 77-172 172 0 24 5 47 14 68l12 28-212 212h-42v-42l212-212-28-12c-21-9-44-14-68-14z" opacity="0"/>'
 '<path fill="#FF6A00" d="M646 128c-143 0-259 116-259 259 0 25 4 50 11 73L128 714v182h182v-80h80v-80h80v-72h62l63-63'
 'c23 7 48 11 73 11 143 0 259-116 259-259S789 128 646 128z m0 72c103 0 187 84 187 187s-84 187-187 187c-25 0-49-5-71-14'
 'l-24-10-70 70h-67v80h-80v80h-80v66H200v-80l236-236-10-24c-9-22-14-46-14-71 0-103 84-187 187-187z"/>'
 '<circle cx="700" cy="332" r="52" fill="#FF6A00"/>'
 '</symbol>'
)

# ---------- text helpers ----------
def esc(t): return html.escape(t, quote=False)

def txt(x, y, s, size=10, fill=SUB, weight='400', anchor='start', ls='0'):
    add(f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" '
        f'fill="{fill}" text-anchor="{anchor}" letter-spacing="{ls}">{esc(s)}</text>')

def lines(x, y, rows, size=9.5, fill=SUB, lh=13, anchor='start'):
    for i, r in enumerate(rows):
        txt(x, y + i*lh, r, size=size, fill=fill, anchor=anchor)

def use(sid, x, y, w, h):
    return (f'<use href="#{sid}" xlink:href="#{sid}" x="{x:.1f}" y="{y:.1f}" '
            f'width="{w}" height="{h}"/>')

def icon(sid, cx, cy, size):
    add(use(sid, cx-size/2, cy-size/2, size, size))

# ---------- boundary boxes with a coloured tab ----------
def boundary(x, y, w, h, label, colour, sym=None, dashed=False, rx=4, sw=1.6, tabw=None, fs=11.5):
    da = ' stroke-dasharray="7 5"' if dashed else ''
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="none" '
        f'stroke="{colour}" stroke-width="{sw}"{da}/>')
    tw = tabw if tabw else (len(label)*6.6 + (26 if sym else 12))
    th = 23
    add(f'<path d="M{x} {y+th} L{x} {y+rx} Q{x} {y} {x+rx} {y} L{x+tw} {y} L{x+tw} {y+th} Z" fill="{colour}"/>')
    if sym:
        add(f'<g><rect x="{x+6}" y="{y+4.5}" width="15" height="15" rx="2.5" fill="#FFFFFF"/>'
            + use(sym, x+7.3, y+5.8, 12.4, 12.4) + '</g>')
        txt(x+26, y+16, label, size=fs, fill='#FFFFFF', weight='600', ls='0.2')
    else:
        txt(x+8, y+16, label, size=fs, fill='#FFFFFF', weight='600', ls='0.2')

def zone(x, y, w, h, label, note=None, colour=DASH, lab_fill=MUTE):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="none" '
        f'stroke="{colour}" stroke-width="1.1" stroke-dasharray="4 4"/>')
    txt(x+10, y+17, label.upper(), size=8.6, fill=lab_fill, weight='600', ls='0.7')
    if note:
        txt(x+10, y+30, note, size=8.6, fill=lab_fill, ls='0.2')

def plainbox(x, y, w, h, stroke=INK, fill='#FFFFFF', dashed=False, sw=1.4, rx=4):
    da = ' stroke-dasharray="6 4"' if dashed else ''
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" '
        f'stroke="{stroke}" stroke-width="{sw}"{da}/>')

# ---------- arrows ----------
def arrow(pts, head='end', colour=INK, sw=1.4, dashed=False, dots=()):
    d = ' '.join(('M' if i == 0 else 'L') + f'{p[0]} {p[1]}' for i, p in enumerate(pts))
    da = ' stroke-dasharray="4 4"' if dashed else ''
    mk = ''
    if head in ('end', 'both'):   mk += ' marker-end="url(#ah)"'
    if head in ('start', 'both'): mk += ' marker-start="url(#ahs)"'
    add(f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{sw}" '
        f'stroke-linejoin="round" stroke-linecap="butt"{da}{mk}/>')
    for p in dots:
        add(f'<circle cx="{p[0]}" cy="{p[1]}" r="3" fill="{colour}"/>')

def alabel(x, y, rows, size=8.6, anchor='middle', fill=SUB, lh=11.5, pad=4):
    wmax = max(len(r) for r in rows) * size * 0.52 + pad*2
    hh = len(rows)*lh + 3
    if anchor == 'middle': bx = x - wmax/2
    elif anchor == 'end':  bx = x - wmax
    else:                  bx = x
    add(f'<rect x="{bx:.1f}" y="{y-9:.1f}" width="{wmax:.1f}" height="{hh:.1f}" fill="#FFFFFF" opacity="0.95"/>')
    for i, r in enumerate(rows):
        txt(x if anchor != 'start' else x+pad, y + i*lh, r, size=size, fill=fill, anchor=anchor)

# ======================================================================
W, H = 1760, 1050
add(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
    f'width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
add('<defs>')
for sid, fn in SYMS:
    add(symbol(sid, fn))
add(KMS_DRAWN)
add(f'<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
    f'orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="{INK}"/></marker>')
add(f'<marker id="ahs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
    f'orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="{INK}"/></marker>')
add('</defs>')
add(f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>')

# ---------- title ----------
txt(30, 40, 'Gotong — system architecture', size=21, fill=INK, weight='700', ls='-0.2')
txt(30, 62, 'Alibaba Cloud, Singapore (ap-southeast-1).  All data synthetic.  '
            'Scoring is arithmetic; Qwen handles language only.', size=11, fill=SUB)

add('<g transform="translate(0,44)">')

# =============== LEFT: outside the cloud ===============
# IN THE FLAT
plainbox(20, 96, 266, 230, stroke=INK, sw=1.5)
txt(34, 118, 'IN THE FLAT', size=10.5, fill=INK, weight='700', ls='0.8')
txt(34, 131, 'battery · no internet · nothing to install', size=8.6, fill=MUTE)

def sensor_node(x, y, w, h, title, sub1, sub2):
    plainbox(x, y, w, h, stroke=MUTE, sw=1.1, rx=3)
    gx, gy = x+22, y+h/2
    add(f'<rect x="{gx-11}" y="{gy-13}" width="9" height="26" rx="1.5" fill="none" '
        f'stroke="{ORANGE}" stroke-width="2"/>')
    add(f'<rect x="{gx+2}" y="{gy-9}" width="9" height="18" rx="1.5" fill="{ORANGE}"/>')
    add(f'<path d="M{gx+14} {gy-6} q5 6 0 12" fill="none" stroke="{ORANGE}" stroke-width="1.6"/>')
    txt(x+44, y+22, title, size=10, fill=INK, weight='600')
    txt(x+44, y+35, sub1, size=8.6, fill=SUB)
    txt(x+44, y+47, sub2, size=8.6, fill=SUB)

sensor_node(34, 142, 238, 76, 'Node A — front door', 'Hall sensor + AHT20 · CR2032', 'transmit-only, no clock')
sensor_node(34, 230, 238, 76, 'Node B — toilet door', 'Hall sensor · CR2032', 'transmit-only, no clock')

# 433 MHz hop
arrow([(153, 326), (153, 368)])
alabel(162, 340, ['433 MHz \u00b7 \u226410 mW e.r.p.', 'transmit-only',
                  'each message sent 3\u00d7'], anchor='start', size=8.6, lh=12)

# IN THE BLOCK
plainbox(20, 370, 266, 140, stroke=INK, sw=1.5)
txt(34, 392, 'IN THE BLOCK', size=10.5, fill=INK, weight='700', ls='0.8')
txt(34, 405, 'one per 50\u2013100 flats · mains powered', size=8.6, fill=MUTE)
plainbox(34, 414, 238, 82, stroke=MUTE, sw=1.1, rx=3)
gx, gy = 60, 455
add(f'<rect x="{gx-14}" y="{gy-11}" width="28" height="22" rx="2" fill="none" stroke="{ORANGE}" stroke-width="2"/>')
add(f'<path d="M{gx-7} {gy+11} v6 M{gx+7} {gy+11} v6" stroke="{ORANGE}" stroke-width="2"/>')
add(f'<path d="M{gx} {gy-11} v-10 M{gx-9} {gy-22} q9 -9 18 0" fill="none" stroke="{ORANGE}" stroke-width="1.8"/>')
txt(86, 437, 'Block gateway', size=10, fill=INK, weight='600')
txt(86, 450, 'CC1101 receiver + MCU (firmware,', size=8.6, fill=SUB)
txt(86, 462, 'not a server) · de-duplicates ·', size=8.6, fill=SUB)
txt(86, 474, 'timestamps · 7-day flash buffer', size=8.6, fill=SUB)
txt(86, 486, 'heartbeat every 5 min', size=8.6, fill=SUB)

# =============== CLOUD BOUNDARIES ===============
boundary(340, 56, 1080, 832, 'Alibaba Cloud', ORANGE, sym='ic-logo', sw=1.8, fs=12.5)
boundary(362, 110, 1036, 750, 'Region \u2014 Singapore (ap-southeast-1)', BLUE,
         sym='ic-region', dashed=True, sw=1.5)
boundary(384, 166, 992, 534, 'VPC \u2014 gotong-prod', GREEN, sym='ic-vpc', sw=1.5)

# ---------- Lane A ----------
zone(400, 196, 260, 150, 'Device ingest', 'writes events \u2014 judges nothing')
icon('ic-iot', 430, 266, 32)
lines(456, 262, ['IoT Platform', 'device certificates \u00b7 MQTT', 'broker \u00b7 last-will'])
icon('ic-fc', 430, 318, 30)
lines(456, 318, ['fn-ingest \u2014 Function Compute', 'one immutable row per event'])
arrow([(430, 283), (430, 301)])

zone(400, 370, 260, 310, 'Scheduled scoring', 'Function Compute, on timers')
lines(412, 640, ['A three-week decline does not need a', 'ninety-second decision loop.'], size=8.4, fill=MUTE)
icon('ic-fc', 430, 452, 30)
lines(456, 437, ['fn-tripwire', 'every 15 min \u2014 flat over 35\u00b0C,',
                 'node gone silent, door count', 'collapsed to zero'])
icon('ic-fc', 430, 572, 30)
lines(456, 557, ['fn-score', 'nightly 03:30 SGT \u2014 rebuild',
                 'each senior\u2019s own baseline,', 'rank the whole cohort'])

# ---------- Lane B ----------
zone(700, 196, 290, 274, 'Data')
icon('ic-pg', 845, 268, 52)
lines(845, 312, ['ApsaraDB RDS for PostgreSQL',
                 'event log in a TimescaleDB hypertable',
                 'cases \u00b7 referrals \u00b7 consent \u00b7 due_actions'], anchor='middle')
icon('ic-oss', 845, 390, 46)
lines(845, 426, ['Object Storage Service (OSS)',
                 'voice notes \u00b7 generated referral documents'], anchor='middle')

zone(700, 494, 290, 186, 'Language')
icon('ic-ml', 845, 572, 50)
lines(845, 618, ['Model Studio \u2014 Qwen',
                 'ASR \u00b7 five-outcome classification',
                 'need-extraction from a refusal \u00b7 referral drafting',
                 'never scores. never sends.'], anchor='middle')
txt(845, 670, 'drafts \u2014 a named human releases', size=8.6, fill=MUTE, anchor='middle')

# ---------- Lane C ----------
zone(1040, 196, 260, 130, 'Inbound messaging', 'webhook from Meta')
icon('ic-fc', 1105, 252, 30)
lines(1105, 288, ['fn-whatsapp-in', 'voice note \u2192 OSS \u2192 Qwen'], anchor='middle')
icon('ic-agw', 1235, 252, 30)
lines(1235, 288, ['API Gateway', 'TLS \u00b7 signature \u00b7 rate limit'], anchor='middle')
arrow([(1218, 252), (1124, 252)])

zone(1040, 350, 260, 130, 'Agentic loop', 'Function Compute, every 5 min')
icon('ic-fc', 1170, 412, 30)
lines(1170, 446, ['fn-agent \u2014 reads due_actions',
                  'sends inside the contact budget',
                  'chases 4h / 12h / 7d'], anchor='middle')

zone(1040, 504, 260, 176, 'Always-on', 'the only always-on component')
icon('ic-ecs', 1170, 570, 46)
lines(1170, 608, ['Elastic Compute Service (ECS)',
                  'coordinator dashboard + API',
                  'family app API',
                  'signed expiring acknowledge links'], anchor='middle')

# ---------- account-level band ----------
zone(384, 720, 916, 116, 'Account-level services \u2014 not VPC-scoped',
     'applies to every component above', colour=BLUE_LN, lab_fill=BLUE)
accts = [('ic-kms', 'Key Management Service', 'WhatsApp tokens \u00b7 Model Studio keys', 'DB password \u00b7 link-signing key'),
         ('ic-ram', 'Resource Access Management', 'one role per function', 'fn-ingest writes events, nothing else'),
         ('ic-sls', 'Log Service (SLS)', 'append-only transition log', 'operational alerts \u2014 kept separate'),
         ('ic-cms', 'CloudMonitor', 'gateway down \u00b7 function erroring', 'never a care alert')]
for i, (sid, t, s1, s2) in enumerate(accts):
    cx = 384 + 916*(i+0.5)/4
    icon(sid, cx, 776, 30)
    lines(cx, 802, [t, s1, s2], anchor='middle', lh=12)
arrow([(842, 700), (842, 718)], dashed=True, sw=1.2)

# =============== RIGHT: outside the cloud ===============
# the senior
plainbox(1460, 196, 270, 76, stroke=MUTE, sw=1.2)
icon('ic-user', 1492, 234, 30)
txt(1518, 224, 'The senior', size=10.5, fill=INK, weight='600')
txt(1518, 238, 'WhatsApp, in her own language,', size=8.6, fill=SUB)
txt(1518, 250, 'from her centre\u2019s account', size=8.6, fill=SUB)
txt(1518, 263, 'installs NOTHING', size=8.6, fill=ORANGE, weight='600')

# WhatsApp (NOT Alibaba Cloud)
plainbox(1460, 330, 270, 134, stroke=NONALI, sw=1.6, dashed=True)
add(f'<rect x="1584" y="330" width="146" height="20" rx="3" fill="{NONALI}"/>')
txt(1592, 344, 'NOT ALIBABA CLOUD', size=9, fill='#FFFFFF', weight='700', ls='0.6')
add(f'<path d="M1492 382 a20 20 0 1 0 -7 15 l-5 12 13 -4 a20 20 0 0 0 -1 -23 z" fill="none" '
    f'stroke="{NONALI}" stroke-width="2" stroke-linejoin="round"/>')
txt(1520, 378, 'WhatsApp Business', size=10.5, fill=INK, weight='600')
txt(1520, 391, 'Cloud API', size=10.5, fill=INK, weight='600')
txt(1520, 405, 'Meta \u2014 the one component in this', size=8.6, fill=SUB)
txt(1520, 417, 'design that is not Alibaba Cloud', size=8.6, fill=SUB)
txt(1472, 437, 'Longest lead time of anything here.', size=8.6, fill=SUB)
txt(1472, 449, 'She already has it; nothing to learn.', size=8.6, fill=SUB)
arrow([(1505, 272), (1505, 328)], head='both')

# human endpoints on the API
def endpoint(y, h, title, rows):
    plainbox(1460, y, 270, h, stroke=MUTE, sw=1.2)
    icon('ic-user', 1492, y + 30, 28)
    txt(1518, y + 22, title, size=10.5, fill=INK, weight='600')
    for i, r in enumerate(rows):
        txt(1518, y + 36 + i*12, r, size=8.6, fill=SUB)

endpoint(500, 72, 'Coordinator', ['web dashboard \u2014 a ranked queue',
                                  'with the reasons, not a number',
                                  'releases every referral by hand'])
endpoint(588, 66, 'Her family', ['mobile app \u2014 the real download',
                                 'Tier 2 channel \u00b7 \u201cI\u2019m away\u201d control'])
endpoint(668, 78, 'Receiving organisations', ['a signed, expiring link \u2014 NO account,',
                                              'nothing to install. They are not the',
                                              'customer; a referral behind a password',
                                              'is a referral that sits unread.'])

# =============== ARROWS ===============
# gateway -> IoT Platform
arrow([(286, 440), (324, 440), (324, 266), (409, 266)])
add(f'<text x="308" y="356" font-family="{FONT}" font-size="8.8" fill="{SUB}" '
    f'transform="rotate(-90 308 356)" text-anchor="middle">'
    f'MQTT over TLS \u00b7 QoS 1 \u00b7 WiFi or Ethernet</text>')

# fn-ingest -> RDS
arrow([(658, 318), (680, 318), (680, 268), (817, 268)])
# scheduled functions -> RDS (shared trunk)
arrow([(658, 452), (670, 452)], head='none')
arrow([(658, 572), (670, 572)], head='none')
arrow([(670, 572), (670, 292), (817, 292)], dots=[(670, 452), (670, 572)])

# Lane C -> data bus (x=1030) ; -> Model Studio bus (x=1016)
arrow([(1088, 258), (1030, 258)], head='none')
arrow([(1147, 406), (1030, 406)], head='none')
arrow([(1030, 258), (1030, 406)], head='none', dots=[(1030, 258), (1030, 406)])
arrow([(1030, 282), (875, 282)])
arrow([(1030, 400), (871, 400)])

arrow([(1088, 268), (1016, 268)], head='none')
arrow([(1147, 418), (1016, 418)], head='none')
arrow([(1016, 268), (1016, 572), (872, 572)], head='end', dots=[(1016, 268), (1016, 418)])

# ECS -> data (bus x=1002)
arrow([(1147, 570), (1002, 570)], head='none')
arrow([(1002, 570), (1002, 254), (873, 254)], head='both')
arrow([(1002, 372), (870, 372)], head='both', dots=[(1002, 372)])

# WhatsApp <-> cloud
arrow([(1460, 360), (1340, 360), (1340, 252), (1254, 252)])
alabel(1400, 294, ['inbound webhook \u2014', 'text or voice note'], anchor='middle', size=8.4)
arrow([(1187, 412), (1460, 412)])
alabel(1312, 390, ['send \u2014 openly automated,', 'from her centre\u2019s account'], anchor='middle', size=8.4)

# humans -> ECS
arrow([(1460, 536), (1380, 536), (1380, 556), (1196, 556)])
arrow([(1460, 620), (1340, 620), (1340, 572), (1196, 572)])
arrow([(1460, 716), (1356, 716), (1356, 588), (1196, 588)])

add('</g>')

# =============== LEGEND ===============
LY = 952
txt(30, LY, 'Reading this diagram', size=11, fill=INK, weight='700')
leg = [
    (ORANGE, 'solid', 'Alibaba Cloud account boundary'),
    (BLUE,   'dash',  'Region \u2014 ap-southeast-1 (Singapore). Model Studio inference endpoint to be confirmed as the Singapore one.'),
    (GREEN,  'solid', 'VPC. Services drawn below the VPC are account-level and not VPC-scoped.'),
    (DASH,   'dash',  'Functional grouping, not a network boundary.'),
    (NONALI, 'dash',  'Not an Alibaba Cloud service.'),
]
for i, (c, st, t) in enumerate(leg):
    y = LY + 18 + i*15
    da = ' stroke-dasharray="4 3"' if st == 'dash' else ''
    add(f'<line x1="30" y1="{y-3}" x2="58" y2="{y-3}" stroke="{c}" stroke-width="2"{da}/>')
    txt(66, y, t, size=9, fill=SUB)

txt(900, LY, 'Icons', size=11, fill=INK, weight='700')
lines(900, LY + 18, [
    'Service icons are the official Alibaba Cloud vector icons published by the Alibaba Cloud Design Center on iconfont.cn (2022 orange set, #FF6A00).',
    'Three glyphs are drawn by hand because the official set has no icon for them: the sensor nodes, the block gateway, and Key Management Service.',
    'Model Studio postdates the 2022 icon set, so the official Machine Learning icon stands in for it. The WhatsApp mark is a generic speech bubble,',
    'not Meta\u2019s logo. Alibaba Cloud icons are Alibaba\u2019s trademarks, used here to identify its services in an architecture diagram.',
], size=9, lh=15)

add('</svg>')

os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write('\n'.join(parts))
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
