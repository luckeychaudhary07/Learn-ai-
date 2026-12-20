#!/bin/bash
# clips.sh N : print the newest N Speko clips (oldest first), wherever this harness saved them
ls /root/.claude/projects/*/*/tool-results/mcp-Speko-blob-*.wav /tmp/claude-tool-results/*/mcp-Speko-blob-*.wav 2>/dev/null | awk -F'mcp-Speko-blob-' '{split($2,a,"-"); print a[1]" "$0}' | sort -n | tail -n "$1" | cut -d' ' -f2-
