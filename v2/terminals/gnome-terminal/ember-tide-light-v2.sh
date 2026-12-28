#!/usr/bin/env bash
# Ember Tide Light V2 cho GNOME Terminal — áp vào profile mặc định. Sinh tự động từ palette.mjs.
set -euo pipefail
id=$(gsettings get org.gnome.Terminal.ProfilesList default | tr -d "'")
p="org.gnome.Terminal.Legacy.Profile:/org/gnome/terminal/legacy/profiles:/:$id/"
gsettings set "$p" use-theme-colors false
gsettings set "$p" background-color '#FAF7F1'
gsettings set "$p" foreground-color '#242A34'
gsettings set "$p" cursor-colors-set true
gsettings set "$p" cursor-background-color '#00689E'
gsettings set "$p" cursor-foreground-color '#FAF7F1'
gsettings set "$p" highlight-colors-set true
gsettings set "$p" highlight-background-color '#D6E6F7'
gsettings set "$p" highlight-foreground-color '#141922'
gsettings set "$p" palette "['#2A313E', '#B32245', '#3C6D14', '#865700', '#00649E', '#8442AD', '#006C6A', '#9C968C', '#6D7685', '#C53653', '#497C25', '#966516', '#1973AE', '#9351BD', '#177A78', '#B5AFA6']"
echo "✔ Đã áp Ember Tide Light V2 cho profile GNOME Terminal mặc định"
