#!/usr/bin/env bash
# Saves each app's App Store page, lists preview video (HLS) and poster URLs
# found in it, and downloads each preview as an MP4 into .app-store-raw/.
set -u
out=.app-store-raw
mkdir -p "$out"
declare -A pages=(
  [codable]="https://apps.apple.com/us/app/codable/id1324741659?platform=iphone"
  [taktung]="https://apps.apple.com/us/app/taktung-deployment-status/id6805738660?platform=iphone"
  [tabforge]="https://apps.apple.com/us/app/tabforge-code-keyboard/id6824056795?platform=iphone"
  [paper]="https://apps.apple.com/us/app/paper-grain/id6821361967?platform=iphone"
)
ua="Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
for app in "${!pages[@]}"; do
  curl -sL -A "$ua" "${pages[$app]}" -o "$out/$app.html"
  # Unescape JSON-encoded slashes, then pull every m3u8 and video poster URL.
  sed 's#\\u002F#/#g; s#\\/#/#g' "$out/$app.html" \
    | grep -oE 'https://[^"<> ]+\.m3u8' | sort -u > "$out/$app-m3u8.txt"
  sed 's#\\u002F#/#g; s#\\/#/#g' "$out/$app.html" \
    | grep -oE 'https://[^"<> ]+mzstatic\.com/image/thumb/[^"<> ]+' | sort -u > "$out/$app-images.txt"
  echo "$app: $(wc -l < "$out/$app-m3u8.txt") m3u8, $(wc -l < "$out/$app-images.txt") images"
  n=0
  while read -r url; do
    n=$((n + 1))
    ffmpeg -nostdin -loglevel error -y -i "$url" -map 0:v:0 -map 0:a:0? -c copy \
      "$out/$app-preview-$n.mp4" || echo "  failed: $url"
  done < "$out/$app-m3u8.txt"
done
ls -la "$out"
