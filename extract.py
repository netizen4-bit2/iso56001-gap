"""Excel şablonlarından data.js üretir.
Kullanım:
  python extract.py [ISO56001_GAP_Analizi_Sablonu.xlsx] [ISO56001_Web_Soru_Bankasi.xlsx]
"""
import json
import os
import sys

import openpyxl

gap_src = sys.argv[1] if len(sys.argv) > 1 else "ISO56001_GAP_Analizi_Sablonu.xlsx"
web_src = sys.argv[2] if len(sys.argv) > 2 else "ISO56001_Web_Soru_Bankasi.xlsx"

firm_map = {}
if os.path.exists(web_src):
    wb_web = openpyxl.load_workbook(web_src, data_only=True)
    ws_web = wb_web["Soru Bankası"]
    for r in ws_web.iter_rows(min_row=4, values_only=True):
        code = str(r[1]).strip() if r[1] is not None else ""
        if not code:
            continue
        firm_map[code] = {
            "firmQ": (r[5] or "").strip(),
            "hint": (r[6] or "").strip(),
        }

wb = openpyxl.load_workbook(gap_src, data_only=True)
clauses = []
for name in wb.sheetnames:
    if not name.startswith("Madde"):
        continue
    ws = wb[name]
    num = name.split()[1]
    title = ws["A1"].value.split("—")[-1].strip()
    cl = {"id": num, "sheet": name, "title": title, "sections": []}
    for r in ws.iter_rows(min_row=4, values_only=True):
        if r[0] == "ÖZET":
            break
        if r[0] is None:
            continue
        if isinstance(r[0], str):
            cl["sections"].append({"title": r[0].strip(), "items": []})
        else:
            code = str(r[1]).strip()
            extra = firm_map.get(code, {})
            cl["sections"][-1]["items"].append({
                "code": code,
                "req": r[2],
                "ref": r[3],
                "q": r[4],
                "firmQ": extra.get("firmQ") or r[2],
                "hint": extra.get("hint") or "",
            })
    clauses.append(cl)

with open("data.js", "w", encoding="utf-8") as f:
    f.write("// ISO56001_GAP_Analizi_Sablonu.xlsx ve ISO56001_Web_Soru_Bankasi.xlsx dosyalarından üretilmiştir\n")
    f.write("const CLAUSES = " + json.dumps(clauses, ensure_ascii=False, indent=1) + ";\n")

matched = sum(1 for c in clauses for s in c["sections"] for it in s["items"] if it["code"] in firm_map)
print("data.js yazıldı:", [(c["id"], sum(len(s["items"]) for s in c["sections"])) for c in clauses], f"| Firma dili eşleşen: {matched}")
