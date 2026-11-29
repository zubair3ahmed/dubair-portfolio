#!/usr/bin/env python3
"""Set the StructFlow case study password. Only a salted hash is written to the page."""
import getpass, hashlib, os, pathlib, re, sys

page = pathlib.Path(__file__).resolve().parent.parent / "structflow" / "index.html"
first = getpass.getpass("New StructFlow password: ").strip()
if not first:
    sys.exit("Nothing entered. The page was not changed.")
if getpass.getpass("Type it again: ").strip() != first:
    sys.exit("The two entries do not match. The page was not changed.")

salt = os.urandom(16)
digest = hashlib.pbkdf2_hmac("sha256", first.encode(), salt, 200000).hex()
html, count = re.subn(r"var SF_GATE = \{[^}]*\};",
                      'var SF_GATE = { salt: "%s", hash: "%s" };' % (salt.hex(), digest),
                      page.read_text(encoding="utf-8"))
if count != 1:
    sys.exit("Could not find the SF_GATE line. The page was not changed.")
page.write_text(html, encoding="utf-8")
print("Password set. Upload structflow/index.html to publish it.")
