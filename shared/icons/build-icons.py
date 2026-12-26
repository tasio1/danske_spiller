# Backwards-compatible entry point for the selected vector brand assets.
# From the repository root, install the existing test dependencies once with
# npm ci --prefix tests --ignore-scripts. CHROME_PATH may select Chromium.
from pathlib import Path
import subprocess

subprocess.run(['node', str(Path(__file__).with_name('build-icons.mjs'))], check=True)