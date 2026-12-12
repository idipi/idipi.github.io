# -*- coding: utf-8 -*-
"""
Loads cv.json, the single source of CV content for both the PDF and the site.
Layout/styling lives in build_cv.py - do not put formatting here.
"""

import json
from pathlib import Path

_data = json.loads((Path(__file__).parent / "cv.json").read_text(encoding="utf-8"))

NAME = _data["name"]
LOCATION = _data["location"]
EMAIL = _data["email"]
EMAIL_LINK = f"mailto:{EMAIL}"
SITE = _data["site"]
SITE_LINK = f"https://{SITE}"

SUMMARY = _data["summary"]
EXPERIENCE = _data["experience"]
SKILLS = [(s["group"], ", ".join(s["items"])) for s in _data["skills"]]

EDUCATION_SCHOOL = _data["education"]["school"]
EDUCATION_DEGREE = _data["education"]["degree"]
LANGUAGES = _data["languages"]

PDF_TITLE = _data["pdf"]["title"]
PDF_SUBJECT = _data["pdf"]["subject"]
PDF_AUTHOR = _data["pdf"]["author"]
