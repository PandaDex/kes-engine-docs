#!/usr/bin/env bash
set -euo pipefail

ENGINE_REPO="https://github.com/PandaDex/kes-engine.git"
ENGINE_REF="${ENGINE_REF:-master}"
TMP_DIR=".engine-docs-tmp"
DEST="src/content/docs"

rm -rf "$TMP_DIR"
git clone --depth 1 --branch "$ENGINE_REF" --filter=blob:none --sparse "$ENGINE_REPO" "$TMP_DIR"
git -C "$TMP_DIR" sparse-checkout set docs

mkdir -p "$DEST"
cp -R "$TMP_DIR/docs/." "$DEST/"

echo "Synced docs from kes-engine@$(git -C "$TMP_DIR" rev-parse --short HEAD)"
rm -rf "$TMP_DIR"
