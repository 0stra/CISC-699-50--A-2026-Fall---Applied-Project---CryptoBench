set -e
cd /home/claude/final
export REC=4617a7515804c1bd37352ceaba8b7167aab3e36c N_TOTAL=137 N_COMMITS=125 NODE_PATH=$(npm root -g)
python3 assemble.py
unset TOC; node build_final.js; soffice --headless --convert-to pdf CryptoBench_Final_Thesis.docx >/dev/null 2>&1; python3 mktoc.py >/dev/null
export TOC=toc.json; node build_final.js; soffice --headless --convert-to pdf CryptoBench_Final_Thesis.docx >/dev/null 2>&1; python3 mktoc.py
pdfinfo CryptoBench_Final_Thesis.pdf | grep Pages
