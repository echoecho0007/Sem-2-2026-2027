"""Guard against regenerating notes over manually restored content.

Any course whose notes directory contains RESTORED.lock is protected. Import/regeneration
scripts must call check(notes_dir) before deleting or writing chapter files. Overriding needs
an explicit --force-overwrite-restored flag or ACADEMIC_HUB_FORCE_OVERWRITE_RESTORED=1.
"""
import os
import sys

FLAG = '--force-overwrite-restored'


def forced(argv=None):
    argv = sys.argv if argv is None else argv
    return FLAG in argv or os.environ.get('ACADEMIC_HUB_FORCE_OVERWRITE_RESTORED') == '1'


def check(notes_dir, argv=None):
    lock = os.path.join(str(notes_dir), 'RESTORED.lock')
    if os.path.exists(lock) and not forced(argv):
        sys.stderr.write(f'REFUSING to overwrite restored notes in {notes_dir} (RESTORED.lock present).\n'
                         f'Restored maths/figures/edits would be lost. Re-run with {FLAG} only if you intend to\n'
                         'discard them and re-apply tools/notes-import/restore afterwards.\n')
        sys.exit(3)
