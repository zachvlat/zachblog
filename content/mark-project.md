---
title: "Markdown your project"
date: "2026-11-1"
slug: "mark-project"
---

```python
import os
import re
from pathlib import Path

# ================= CONFIGURATION =================

PROJECT_ROOT = Path.cwd()
OUTPUT_FILE = PROJECT_ROOT / "project_code.md"

# Leave these empty to include absolutely everything.
# Example: IGNORED_DIRS = {".git", "node_modules"} if you want to skip them.
IGNORED_DIRS = set()
IGNORED_FILES = set()

# None = no size limit
MAX_FILE_SIZE = None

# =================================================

LANGUAGES = {
    ".py": "python", ".js": "javascript", ".jsx": "jsx",
    ".ts": "typescript", ".tsx": "tsx", ".html": "html",
    ".css": "css", ".scss": "scss", ".json": "json",
    ".yaml": "yaml", ".yml": "yaml", ".xml": "xml",
    ".md": "markdown", ".sql": "sql", ".sh": "bash",
    ".bat": "batch", ".java": "java", ".c": "c",
    ".cpp": "cpp", ".h": "c", ".hpp": "cpp",
    ".cs": "csharp", ".go": "go", ".rs": "rust",
    ".php": "php", ".rb": "ruby", ".swift": "swift",
    ".kt": "kotlin", ".toml": "toml", ".ini": "ini",
}


def get_language(extension):
    return LANGUAGES.get(extension.lower(), "")


def fence_for(content):
    """Return a backtick fence longer than any run of backticks in content."""
    longest = max((len(m) for m in re.findall(r"`+", content)), default=0)
    return "`" * max(3, longest + 1)


def read_text_file(path):
    """Return file text, or None if the file is binary/unreadable."""
    try:
        data = path.read_bytes()
    except OSError:
        return None

    # A null byte is a reliable sign of a binary file
    if b"\x00" in data:
        return None

    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        # Fall back to a lenient decode for legacy encodings
        return data.decode("utf-8", errors="replace")


def export_project():
    project_root = PROJECT_ROOT.resolve()
    output_path = OUTPUT_FILE.resolve()
    script_path = Path(__file__).resolve()

    if not project_root.is_dir():
        raise NotADirectoryError(f"Project folder not found: {project_root}")

    files_exported = 0
    skipped = []

    with output_path.open("w", encoding="utf-8") as md:
        md.write(f"# Project Code: {project_root.name}\n\n")

        for root, dirs, files in os.walk(project_root):
            dirs[:] = sorted(d for d in dirs if d not in IGNORED_DIRS)

            for filename in sorted(files):
                file_path = (Path(root) / filename).resolve()

                if filename in IGNORED_FILES:
                    continue
                if file_path in (output_path, script_path):
                    continue

                relative_path = file_path.relative_to(project_root)

                if MAX_FILE_SIZE is not None:
                    try:
                        if file_path.stat().st_size > MAX_FILE_SIZE:
                            skipped.append((relative_path, "too large"))
                            continue
                    except OSError:
                        skipped.append((relative_path, "unreadable"))
                        continue

                content = read_text_file(file_path)
                if content is None:
                    skipped.append((relative_path, "binary/unreadable"))
                    continue

                fence = fence_for(content)
                language = get_language(file_path.suffix)

                md.write(f"## {relative_path.as_posix()}\n\n")
                md.write(f"{fence}{language}\n")
                md.write(content)
                if content and not content.endswith("\n"):
                    md.write("\n")
                md.write(f"{fence}\n\n")

                files_exported += 1
                print(f"Exported: {relative_path}")

    print("\nExport completed!")
    print(f"Files exported: {files_exported}")
    if skipped:
        print(f"Files skipped: {len(skipped)}")
        for path, reason in skipped:
            print(f"  - {path} ({reason})")
    print(f"Output: {output_path}")


if __name__ == "__main__":
    export_project()

```
