#!/bin/sh
# usage: sh render.sh <name>   -> builds _out-<name>.pptx and renders PNGs to _render-<name>/
N="${1:-check}"
W='C:\Users\Chris Kevin Seelan\Gls\Hackathons\NYPxAlibaba Hackathon\pptx-build'
PPTX_OUT="C:/Users/Chris Kevin Seelan/Gls/Hackathons/NYPxAlibaba Hackathon/pptx-build/_out-$N.pptx" node build.js || exit 1
rm -rf "_render-$N"
powershell -NoProfile -Command "\$p=New-Object -ComObject PowerPoint.Application; \$d=\$p.Presentations.Open('$W\\_out-$N.pptx',\$true,\$false,\$false); \$d.Export('$W\\_render-$N','PNG',1280,720); \$d.Close(); \$p.Quit()" >/dev/null 2>&1
echo "rendered: $(ls _render-$N 2>/dev/null | wc -l) slides -> _render-$N/"
