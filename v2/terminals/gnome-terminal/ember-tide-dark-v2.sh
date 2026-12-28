#!/usr/bin/env bash
# Ember Tide V2 cho GNOME Terminal — áp vào profile mặc định. Sinh tự động từ palette.mjs.
set -euo pipefail
id=$(gsettings get org.gnome.Terminal.ProfilesList default | tr -d "'")
p="org.gnome.Terminal.Legacy.Profile:/org/gnome/terminal/legacy/profiles:/:$id/"
gsettings set "$p" use-theme-colors false
gsettings set "$p" background-color '#171D28'
gsettings set "$p" foreground-color '#DCE3EE'
gsettings set "$p" cursor-colors-set true
gsettings set "$p" cursor-background-color '#5BCEFF'
gsettings set "$p" cursor-foreground-color '#171D28'
gsettings set "$p" highlight-colors-set true
gsettings set "$p" highlight-background-color '#2A4263'
gsettings set "$p" highlight-foreground-color '#F0F4FA'
gsettings set "$p" palette "['#465166', '#FF96B5', '#91C474', '#D6B15D', '#67BEF6', '#D79FFF', '#63C5BB', '#C5D0E0', '#748197', '#FFB1CA', '#A8D390', '#E3C47E', '#87CFFE', '#E4B6FF', '#85D6CC', '#F0F4FA']"
echo "✔ Đã áp Ember Tide V2 cho profile GNOME Terminal mặc định"
