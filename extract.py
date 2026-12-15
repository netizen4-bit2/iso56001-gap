"""Excel şablonundan data.js üretir.
Kullanım: python extract.py [ISO56001_GAP_Analizi_Sablonu.xlsx]
"""
import json
import sys

import openpyxl

src = sys.argv[1] if len(sys.argv) > 1 else "ISO56001_GAP_Analizi_Sablonu.xlsx"
wb = openpyxl.load_workbook(src)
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
            cl["sections"][-1]["items"].append({"code": r[1], "req": r[2], "ref": r[3], "q": r[4]})
    clauses.append(cl)

with open("data.js", "w", encoding="utf-8") as f:
    f.write("// ISO56001_GAP_Analizi_Sablonu.xlsx dosyasından otomatik üretilmiştir (extract.py)\n")
    f.write("const CLAUSES = " + json.dumps(clauses, ensure_ascii=False, indent=1) + ";\n")
print("data.js yazıldı:", [(c["id"], sum(len(s["items"]) for s in c["sections"])) for c in clauses])
