#!/usr/bin/env python3
"""Convert every XLSX sheet to browser-readable JSON using Python's standard library.

The original workbook is copied alongside the JSON; formulas, cached values,
hyperlinks and coordinates are retained for audit and future re-imports.
"""
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET

MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PKG_REL = "http://schemas.openxmlformats.org/package/2006/relationships"
NS = {"m": MAIN}


def text_of(node):
    return "".join(part.text or "" for part in node.findall(f".//{{{MAIN}}}t"))


def value_of(cell, strings):
    raw = cell.find(f"{{{MAIN}}}v")
    inline = cell.find(f"{{{MAIN}}}is")
    kind = cell.get("t")
    if inline is not None:
        return text_of(inline)
    if raw is None or raw.text is None:
        return None
    if kind == "s":
        return strings[int(raw.text)]
    if kind == "b":
        return raw.text == "1"
    if kind in ("str", "e", "inlineStr"):
        return raw.text
    try:
        number = float(raw.text)
        return int(number) if number.is_integer() else number
    except ValueError:
        return raw.text


def main(source, destination):
    source, destination = Path(source), Path(destination)
    if not source.is_file():
        raise SystemExit(f"Workbook not found: {source}")
    destination.mkdir(parents=True, exist_ok=True)
    with ZipFile(source) as archive:
        strings = []
        if "xl/sharedStrings.xml" in archive.namelist():
            root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
            strings = [text_of(si) for si in root.findall(f"{{{MAIN}}}si")]
        book = ET.fromstring(archive.read("xl/workbook.xml"))
        relationships = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
        targets = {item.get("Id"): item.get("Target").lstrip("/") for item in relationships}
        sheets = []
        for sheet in book.findall(f".//{{{MAIN}}}sheets/{{{MAIN}}}sheet"):
            name = sheet.get("name")
            target = targets[sheet.get(f"{{{REL}}}id")]
            path = target if target.startswith("xl/") else "xl/" + target
            root = ET.fromstring(archive.read(path))
            rel_path = "xl/worksheets/_rels/" + Path(path).name + ".rels"
            sheet_rels = {}
            if rel_path in archive.namelist():
                rel_root = ET.fromstring(archive.read(rel_path))
                sheet_rels = {item.get("Id"): item.get("Target") for item in rel_root.findall(f"{{{PKG_REL}}}Relationship")}
            links = {}
            for link in root.findall(f".//{{{MAIN}}}hyperlinks/{{{MAIN}}}hyperlink"):
                url = sheet_rels.get(link.get(f"{{{REL}}}id")) or link.get("location")
                if url:
                    links[link.get("ref")] = url
            rows = []
            for row in root.findall(f".//{{{MAIN}}}sheetData/{{{MAIN}}}row"):
                cells = {}
                for cell in row.findall(f"{{{MAIN}}}c"):
                    ref = cell.get("r")
                    value = value_of(cell, strings)
                    formula = cell.find(f"{{{MAIN}}}f")
                    entry = {"value": value}
                    if formula is not None:
                        entry["formula"] = formula.text or ""
                    if ref in links:
                        entry["hyperlink"] = links[ref]
                    if value is not None or formula is not None or ref in links:
                        cells[re.match(r"[A-Z]+", ref).group()] = entry
                rows.append({"number": int(row.get("r")), "cells": cells})
            sheets.append({"name": name, "rows": rows})
    output = {
        "schemaVersion": 1,
        "sourceFile": source.name,
        "sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
        "sheets": sheets,
    }
    (destination / "roadmap.json").write_text(json.dumps(output, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    shutil.copy2(source, destination / source.name)
    print(f"Imported {len(sheets)} sheets, {sum(len(s['rows']) for s in sheets)} rows to {destination}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("Usage: python scripts/import_workbook.py SOURCE.xlsx DESTINATION")
    main(sys.argv[1], sys.argv[2])
