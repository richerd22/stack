# The Stack - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    STACK_REPORT=src/content STACK_OUT=. STRICT=1 python3 src/build.py
    STACK_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
