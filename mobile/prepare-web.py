from pathlib import Path
import argparse
import shutil

ROOT = Path(__file__).resolve().parents[1]
MOBILE = Path(__file__).resolve().parent


def copy_tree(source: Path, destination: Path) -> None:
    if destination.exists():
        shutil.rmtree(destination)
    shutil.copytree(source, destination)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", required=True)
    args = parser.parse_args()

    out = Path(args.out)
    if not out.is_absolute():
        out = ROOT / out

    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)

    (out / "public").mkdir()
    (out / "assets").mkdir()

    shutil.copy2(ROOT / "index.html", out / "index.html")
    shutil.copy2(ROOT / "privacy.html", out / "privacy.html")
    copy_tree(ROOT / "voice-parser", out / "voice-parser")
    shutil.copy2(ROOT / "manifest.json", out / "public" / "manifest.json")
    shutil.copy2(ROOT / "icon-192.png", out / "public" / "icon-192.png")
    shutil.copy2(ROOT / "icon-512.png", out / "public" / "icon-512.png")
    shutil.copy2(ROOT / "icon-512.png", out / "assets" / "icon.png")

    for name in (
        "package.json",
        "vite.config.js",
        "capacitor.config.json",
        "native-reminders.js",
    ):
        shutil.copy2(MOBILE / name, out / name)

    html_path = out / "index.html"
    html = html_path.read_text(encoding="utf-8")
    marker = "load();\n</script>"
    if marker not in html:
        raise SystemExit("Could not find the expected end of the main app script in index.html")

    html = html.split(marker, 1)[0] + marker + "\n" + html.split(marker, 1)[1]
    html += '\n<script type="module" src="./native-reminders.js"></script>\n</body>\n</html>\n'
    html_path.write_text(html, encoding="utf-8")
    print("Prepared mobile web files in", out)


if __name__ == "__main__":
    main()
