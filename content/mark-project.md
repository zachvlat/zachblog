---
title: "Markdown your project"
date: "2026-11-1"
slug: "mark-project"
---

```python
import os
from pathlib import Path

# ================= CONFIGURATION =================

# Use the current working directory as project root
PROJECT_ROOT = Path.cwd()

# Output file in the project root
OUTPUT_FILE = PROJECT_ROOT / "project_code.md"

# File extensions to include
CODE_EXTENSIONS = {
    ".py", ".js", ".jsx", ".ts", ".tsx",
    ".html", ".css", ".scss",
    ".java", ".c", ".cpp", ".h", ".hpp",
    ".cs", ".go", ".rs", ".php",
    ".rb", ".swift", ".kt",
    ".json", ".yaml", ".yml", ".xml",
    ".sql", ".sh", ".bat",
    ".md", ".txt", ".toml", ".ini"
}

# Directories to ignore
IGNORED_DIRS = {
    ".git", ".idea", ".vscode",
    "__pycache__", "node_modules",
    "venv", ".venv", "env",
    "dist", "build"
}

# Files to ignore
IGNORED_FILES = {
    ".DS_Store"
}

# =================================================


def get_language(extension):
    """Map file extensions to Markdown code fence languages."""
    languages = {
        ".py": "python",
        ".js": "javascript",
        ".jsx": "jsx",
        ".ts": "typescript",
        ".tsx": "tsx",
        ".html": "html",
        ".css": "css",
        ".scss": "scss",
        ".json": "json",
        ".yaml": "yaml",
        ".yml": "yaml",
        ".xml": "xml",
        ".md": "markdown",
        ".sql": "sql",
        ".sh": "bash",
        ".bat": "batch",
        ".java": "java",
        ".c": "c",
        ".cpp": "cpp",
        ".h": "c",
        ".hpp": "cpp",
        ".cs": "csharp",
        ".go": "go",
        ".rs": "rust",
        ".php": "php",
        ".rb": "ruby",
        ".swift": "swift",
        ".kt": "kotlin",
        ".toml": "toml",
        ".ini": "ini",
    }

    return languages.get(extension.lower(), "")


def export_project():
    project_root = PROJECT_ROOT.resolve()

    if not project_root.is_dir():
        raise NotADirectoryError(f"Project folder not found: {project_root}")

    output_path = OUTPUT_FILE.resolve()

    files_exported = 0

    with output_path.open("w", encoding="utf-8") as md:

        md.write(f"# Project Code: {project_root.name}\n\n")

        for root, dirs, files in os.walk(project_root):

            # Exclude ignored directories
            dirs[:] = sorted(
                d for d in dirs if d not in IGNORED_DIRS
            )

            for filename in sorted(files):

                file_path = Path(root) / filename

                if filename in IGNORED_FILES:
                    continue

                if file_path.suffix.lower() not in CODE_EXTENSIONS:
                    continue

                # Relative path from project root
                relative_path = file_path.relative_to(project_root)

                try:
                    content = file_path.read_text(
                        encoding="utf-8"
                    )
                except (UnicodeDecodeError, OSError):
                    print(f"Skipping unreadable file: {relative_path}")
                    continue

                language = get_language(file_path.suffix)

                md.write(f"## {relative_path.as_posix()}\n\n")
                md.write(f"```{language}\n")
                md.write(content)

                # Ensure closing fence starts on a new line
                if content and not content.endswith("\n"):
                    md.write("\n")

                md.write("```\n\n")

                files_exported += 1

                print(f"Exported: {relative_path}")

    print("\nExport completed!")
    print(f"Files exported: {files_exported}")
    print(f"Output: {output_path}")


if __name__ == "__main__":
    export_project()
```
