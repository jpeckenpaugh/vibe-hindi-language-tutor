#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
ARTIFACTS_DIR=${TEST_ARTIFACTS_DIR:-"$ROOT/test-artifacts"}
case "$ARTIFACTS_DIR" in
  /*) ;;
  *) ARTIFACTS_DIR="$ROOT/$ARTIFACTS_DIR" ;;
esac
mkdir -p "$ARTIFACTS_DIR"
docker build -t vibe-hindi-test-runner:local "$ROOT/test-runner"
docker run --rm --init --name vibe-hindi-test-runner \
  -e WORKSPACE_DIR="/game" \
  -e ARTIFACTS_DIR="/artifacts" \
  -v "$ROOT:/game:ro" -v "$ARTIFACTS_DIR:/artifacts" \
  vibe-hindi-test-runner:local
