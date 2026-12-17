#!/bin/sh
# Install Altar, the Vow header editor, on macOS or Linux.
#   curl -fsSL https://raw.githubusercontent.com/helloodokai/altar/main/install.sh | sh
# Safe to run again: it replaces the app and keeps your settings (~/.altar.json) and keys (the keychain).
# ALTAR_VERSION=v0.1.0 picks a release (default: the latest).
# Downloads go through GitHub's public links, or through a signed-in gh when the repository is private.
set -eu

REPO="helloodokai/altar"
VERSION="${ALTAR_VERSION:-latest}"
OS="$(uname -s)"
ARCH="$(uname -m)"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/altar.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT

say() { printf '%s\n' "$*"; }
fail() { printf 'altar: %s\n' "$*" >&2; exit 1; }

# One release file into $TMP: the public link first, then gh.
get_asset() { # name
  if [ "$VERSION" = latest ]; then url="https://github.com/$REPO/releases/latest/download/$1"
  else url="https://github.com/$REPO/releases/download/$VERSION/$1"; fi
  if command -v curl >/dev/null 2>&1 && curl -fsSL --retry 2 -o "$TMP/$1" "$url" 2>/dev/null; then return 0; fi
  command -v gh >/dev/null 2>&1 || fail "couldn't download $1 (for a private repository, install gh and run: gh auth login)"
  tag=""; [ "$VERSION" != latest ] && tag="$VERSION"
  gh release download $tag --repo "$REPO" --pattern "$1" --dir "$TMP" --clobber || fail "couldn't download $1 with gh"
}

# Stops a running Altar and waits until it has gone, so the new copy opens fresh. Asks nicely first.
stop_running() {
  pgrep -x Altar >/dev/null 2>&1 || return 1
  sh -c "$1" >/dev/null 2>&1 || true
  i=0
  while pgrep -x Altar >/dev/null 2>&1; do
    i=$((i + 1))
    [ "$i" -eq 25 ] && pkill -x Altar 2>/dev/null
    [ "$i" -gt 50 ] && break
    sleep 0.2
  done
  return 0
}

install_mac() {
  [ "$ARCH" = arm64 ] || fail "the prebuilt Altar is for Apple silicon; on this Mac, build it with Vow (see the README)"
  say "Downloading Altar for macOS..."
  get_asset Altar-macos-arm64.zip
  ditto -x -k "$TMP/Altar-macos-arm64.zip" "$TMP"
  dest="/Applications"
  [ -w "$dest" ] || { dest="$HOME/Applications"; mkdir -p "$dest"; }
  stop_running "osascript -e 'tell application \"Altar\" to quit'" || true
  rm -rf "$dest/Altar.app"
  mv "$TMP/Altar.app" "$dest/Altar.app"
  xattr -dr com.apple.quarantine "$dest/Altar.app" 2>/dev/null || true
  say "Installed $dest/Altar.app"
  open "$dest/Altar.app"
}

install_linux() {
  [ "$ARCH" = x86_64 ] || fail "the prebuilt Altar is for x86_64; on this computer, build it with Vow (see the README)"
  say "Downloading Altar for Linux..."
  get_asset Altar-linux-x86_64.tar.gz
  tar -xzf "$TMP/Altar-linux-x86_64.tar.gz" -C "$TMP"
  home="${XDG_DATA_HOME:-$HOME/.local/share}"
  dest="$home/altar"
  was_running=""
  stop_running "pkill -TERM -x Altar" && was_running=yes
  rm -rf "$dest"; mkdir -p "$home"
  mv "$TMP/Altar" "$dest"
  mkdir -p "$HOME/.local/bin" "$home/applications"
  printf '#!/bin/sh\nexec "%s/Altar" "$@"\n' "$dest" > "$HOME/.local/bin/altar"
  chmod +x "$HOME/.local/bin/altar" "$dest/Altar"
  cat > "$home/applications/altar.desktop" <<DESK
[Desktop Entry]
Type=Application
Name=Altar
Comment=Write Vow headers; a model writes the bodies
Exec=$dest/Altar
Icon=$dest/icon.png
Categories=Development;
DESK
  say "Installed $dest. Start it from your apps menu, or run: altar"
  [ -n "$was_running" ] && nohup "$dest/Altar" >/dev/null 2>&1 &
  case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *) say "(add ~/.local/bin to your PATH to run altar from a terminal)";; esac
}

case "$OS" in
  Darwin) install_mac ;;
  Linux) install_linux ;;
  *) fail "this installs on macOS and Linux; on Windows, download Altar-windows-x86_64.zip from the latest release" ;;
esac
