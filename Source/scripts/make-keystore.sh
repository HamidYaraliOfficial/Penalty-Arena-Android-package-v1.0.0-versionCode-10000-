#!/bin/sh
# Creates a NEW release keystore for this app only. Keep it and its password safe: losing it means no more updates.
set -e
cd "$(dirname "$0")/.."; mkdir -p Keystore
PASS=$(head -c 24 /dev/urandom | base64 | tr -d '/+=' | head -c 24)
keytool -genkeypair -alias penaltyarena -keyalg RSA -keysize 4096 -validity 11000 -storetype JKS \
  -dname "CN=Hamid Yarali, OU=Penalty Arena, O=Hamid Yarali" -keystore Keystore/penaltyarena-release.jks -storepass "$PASS" -keypass "$PASS"
printf 'storeFile=Keystore/penaltyarena-release.jks\nstorePassword=%s\nkeyAlias=penaltyarena\nkeyPassword=%s\n' "$PASS" "$PASS" > keystore.properties
echo "Created Keystore/penaltyarena-release.jks and keystore.properties (both secret, git-ignored)."
