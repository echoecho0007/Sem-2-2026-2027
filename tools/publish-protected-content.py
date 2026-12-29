"""Publish a verified Academic Hub study archive as private Firestore documents."""
import argparse
import base64
import hashlib
import json
import re
import subprocess
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

CHUNK_SIZE = 512 * 1024
MAX_SIZE = 110_000_000


def send_commit(base, token, writes):
    request = urllib.request.Request(
        "https://firestore.googleapis.com/v1/" + base + ":commit",
        data=json.dumps({"writes": writes}, separators=(",", ":")).encode(),
        headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=90) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        raise SystemExit(f"Firestore rejected publishing ({error.code}): {error.read().decode(errors='replace')}") from None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project")
    parser.add_argument("archive", type=Path)
    parser.add_argument("--publish", action="store_true", help="Use the active gcloud login and publish privately.")
    arguments = parser.parse_args()
    if not re.fullmatch(r"[a-z][a-z0-9-]{4,28}[a-z0-9]", arguments.project):
        parser.error("Specify a valid Firebase project ID.")
    size = arguments.archive.stat().st_size
    if not 0 < size <= MAX_SIZE:
        parser.error("Archive size exceeds the mobile download limit.")
    with zipfile.ZipFile(arguments.archive) as archive:
        names = set(archive.namelist())
        required = {"index.html", "pilot.mjs", "courses/registry.mjs", "access-view.mjs"}
        if not required.issubset(names) or archive.testzip() is not None:
            parser.error("Supply a verified archive of merged Master assets.")
    with arguments.archive.open("rb") as source:
        digest = hashlib.file_digest(source, "sha256").hexdigest()
    chunks = (size + CHUNK_SIZE - 1) // CHUNK_SIZE
    print(f"{size:,} bytes, {chunks} private documents, SHA-256 {digest}")
    if not arguments.publish:
        return

    active_token = subprocess.check_output(["gcloud", "auth", "print-access-token"], text=True).strip()
    base = f"projects/{arguments.project}/databases/(default)/documents"

    def document(path, fields):
        return {"update": {"name": base + "/" + path, "fields": fields}}

    batch = []
    with arguments.archive.open("rb") as source:
        for index in range(chunks):
            part = source.read(CHUNK_SIZE)
            batch.append(document(
                f"protectedContent/{digest}/parts/{index:04d}",
                {"payload": {"bytesValue": base64.b64encode(part).decode("ascii")}},
            ))
            if len(batch) == 8 or index + 1 == chunks:
                send_commit(base, active_token, batch)
                batch.clear()
    # The manifest is the publication point. Staged parts are inaccessible to users before it changes.
    send_commit(base, active_token, [document("protectedContent/current", {
        "sha256": {"stringValue": digest},
        "size": {"integerValue": str(size)},
        "parts": {"integerValue": str(chunks)},
    })])
    print("Published the protected archive.")


if __name__ == "__main__":
    main()
