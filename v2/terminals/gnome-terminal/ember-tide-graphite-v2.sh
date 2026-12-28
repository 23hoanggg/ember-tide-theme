#!/usr/bin/env bash
# Ember Tide Graphite V2 cho GNOME Terminal — áp vào profile mặc định. Sinh tự động từ palette.mjs.
set -euo pipefail
id=$(gsettings get org.gnome.Terminal.ProfilesList default | tr -d "'")
p="org.gnome.Terminal.Legacy.Profile:/org/gnome/terminal/legacy/profiles:/:$id/"
gsettings set "$p" use-theme-colors false
gsettings set "$p" background-color '#1C1B22'
gsettings set "$p" foreground-color '#DBDCE2'
gsettings set "$p" cursor-colors-set true
gsettings set "$p" cursor-background-color '#5CC6F5'
gsettings set "$p" cursor-foreground-color '#1C1B22'
gsettings set "$p" highlight-colors-set true
gsettings set "$p" highlight-background-color '#354254'
gsettings set "$p" highlight-foreground-color '#EAE9EE'
gsettings set "$p" palette "['#515058', '#FF96B5', '#95C27B', '#D4B15F', '#66BDF5', '#D3A0FE', '#6FC4B9', '#CFCED4', '#807F88', '#FFB1CA', '#AAD295', '#E2C380', '#87CEFE', '#E2B6FF', '#8DD3CB', '#EAE9EE']"
echo "✔ Đã áp Ember Tide Graphite V2 cho profile GNOME Terminal mặc định"
