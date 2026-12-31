"""Package merged Master assets as a private, reproducible content archive."""
from argparse import ArgumentParser
from fnmatch import fnmatchcase
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


# The browser stage retains import sources for QA. Match the Android runtime
# exclusions when it is used to assemble the protected content archive.
AUTHORING_ASSETS = (
    "courses/*/README.md", "courses/*/test.mjs", "courses/*/*.test.mjs",
    "courses/*/RESTORED.lock", "courses/ELL1000/transcript/*",
    "courses/ELL1000/studio/*.txt", "courses/ELL1000/studio/*.py",
    "courses/ELL1000/studio/test-renderer.mjs", "courses/PYL1002/source/*",
    "courses/PYL1002/*.py", "courses/PYL1002/validate.mjs",
    "courses/PYL1002/validate-math.cjs",
)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("master_assets", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    assets, output = args.master_assets.resolve(strict=True), args.output.resolve()
    if assets == output or assets in output.parents:
        parser.error("Write the archive outside the Master asset directory.")
    for name in ("index.html", "pilot.mjs", "courses/registry.mjs"):
        if not (assets / name).is_file():
            parser.error(f"Missing Master asset: {name}")
    files = sorted(
        path for path in assets.rglob("*")
        if path.is_file() and not any(
            fnmatchcase(path.relative_to(assets).as_posix(), pattern) for pattern in AUTHORING_ASSETS
        )
    )
    if len(files) > 5000 or sum(path.stat().st_size for path in files) > 200_000_000:
        parser.error("Archive exceeds the supported client limits.")
    if any(path.is_symlink() or assets not in path.resolve().parents for path in files):
        parser.error("The archive must contain regular files from the staged Master asset tree.")
    with ZipFile(output, "x", compression=ZIP_DEFLATED, compresslevel=6) as archive:
        for source in files:
            name = source.relative_to(assets).as_posix()
            if any(part.startswith(".") or part in {"node_modules", "source_txt"} for part in Path(name).parts):
                raise ValueError(f"Unexpected production asset: {name}")
            entry = ZipInfo(name, date_time=(2020, 1, 1, 0, 0, 0))
            entry.compress_type = ZIP_DEFLATED
            archive.writestr(entry, source.read_bytes())
    with output.open("rb") as result:
        print(f"{output.stat().st_size} bytes · SHA-256 {sha256(result.read()).hexdigest()}")


if __name__ == "__main__":
    main()
