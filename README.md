# PDF Compressor (FastAPI + pikepdf)  
**Made by Cyber Bro's**

A clean and efficient **PDF Compression Web Application** built using **FastAPI**.  
Users can upload a PDF file, choose a compression level (**low / recommended / extreme**), and instantly download a compressed PDF.

This project replaces manual and unreliable PDF compression workflows with a **programmatic, automated, and repeatable solution**.

> ✅ Works on **Windows / Linux / macOS**  
> ✅ Backend tested on Linux (Kali / Ubuntu)  
> ✅ Uses `pikepdf` (QPDF-based) + `PyPDF2`  
> ✅ Designed to work smoothly with frontend (HTML/CSS/JS)

---

## Recent Fixes & Improvements (Important)

Earlier versions had the following common issues:

- ❌ Opening `http://127.0.0.1:8500/` showed **404 Not Found**
- ❌ Frontend users were confused about how to run the project
- ❌ CORS issues when connecting from browser-based frontend

### ✅ These are now RESOLVED by:
- Running the backend cleanly via `python main.py`
- Clear instructions for frontend connection using Live Server
- Explicit CORS configuration
- Fully tested API endpoints

This README reflects the **working and tested setup**.

---

## Features

- Compress PDFs via HTTP API
- 3 compression presets:
  - **low** → minimal compression
  - **recommended** → balanced compression
  - **extreme** → maximum compression
- Streams compressed PDF directly to the user
- Temporary file cleanup after each request
- Input validation (PDF type & structure)
- CORS enabled for local frontend usage

---

## Tech Stack

- **Backend:** FastAPI, Uvicorn
- **Compression Engine:** pikepdf (QPDF)
- **Validation:** PyPDF2
- **Uploads:** python-multipart
- **Frontend (optional):** HTML, CSS, JavaScript

---

## GitHub Repository

```bash
git clone https://github.com/CyberBros435/PDF_compressor.git
cd PDF_compressor
```

---

## Project Structure

```
.
├── main.py
├── requirements.txt
├── README.md
```

> Frontend files (HTML/CSS/JS) can live separately or in another repo and connect via HTTP.

---

## requirements.txt (Final)

```bash
fastapi>=0.110.0
uvicorn[standard]>=0.27.0
pikepdf>=9.0.0
PyPDF2>=3.0.0
python-multipart>=0.0.9
```

---

## Setup & Run (Step-by-Step)

## ✅ Linux (Kali / Ubuntu / Debian)

### 1) Install system requirements
```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip git
```

### 2) Create virtual environment
```bash
python3 -m venv .venv
```

### 3) Activate virtual environment
```bash
source .venv/bin/activate
```

### 4) Upgrade pip
```bash
pip install --upgrade pip
```

### 5) Install dependencies
```bash
pip install -r requirements.txt
```

### 6) Run backend
```bash
python3 main.py
```

Backend runs at:
```bash
http://127.0.0.1:8500
```

---

## ✅ Windows (PowerShell)

```bash
git clone https://github.com/CyberBros435/PDF_compressor.git
cd PDF_compressor
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
python main.py
```

---

## ✅ Windows (CMD)

```bash
git clone https://github.com/CyberBros435/PDF_compressor.git
cd PDF_compressor
python -m venv .venv
.venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt
python main.py
```

---

## ✅ macOS

```bash
git clone https://github.com/CyberBros435/PDF_compressor.git
cd PDF_compressor
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
python3 main.py
```

---

## One-Command Setup (Quick Install)

### Linux / macOS
```bash
git clone https://github.com/CyberBros435/PDF_compressor.git && cd PDF_compressor && python3 -m venv .venv && source .venv/bin/activate && pip install --upgrade pip && pip install -r requirements.txt
```

### Windows PowerShell
```bash
git clone https://github.com/CyberBros435/PDF_compressor.git; cd PDF_compressor; python -m venv .venv; .\.venv\Scripts\Activate.ps1; pip install --upgrade pip; pip install -r requirements.txt
```

---

## API Usage

### Endpoint
```bash
POST /compress-pdf/
```

### Form-Data Parameters
- `file` → PDF file
- `compression` → `low` | `recommended` | `extreme`

### Response
- Streams compressed PDF
- Filename: `compressed_pdf.pdf`

---

## Test with cURL

### Linux / macOS
```bash
curl -X POST "http://127.0.0.1:8500/compress-pdf/" \
  -F "file=@/path/to/file.pdf" \
  -F "compression=recommended" \
  --output compressed_pdf.pdf
```

### Windows PowerShell
```bash
curl.exe -X POST "http://127.0.0.1:8500/compress-pdf/" `
  -F "file=@C:\path\to\file.pdf" `
  -F "compression=recommended" `
  --output compressed_pdf.pdf
```

---

## Frontend Connection (Important)

Backend CORS allows:
```bash
http://127.0.0.1:5500
```

So your frontend should be served using:
- VS Code **Live Server**
- Port **5500**

If you change frontend port, update this in `main.py`:
```bash
allow_origins=["http://127.0.0.1:5500"]
```

---

## How Compression Works

- Uses QPDF stream compression
- Preset behavior:
  - **low** → flate level 3
  - **recommended** → flate level 6
  - **extreme** → flate level 9 + stream compression
- Results depend on original PDF structure

---

## Troubleshooting

### Uploads not working
```bash
pip install python-multipart
```

### Linux: pikepdf install fails
```bash
sudo apt install -y qpdf libqpdf-dev build-essential python3-dev
pip install --no-cache-dir pikepdf
pip install -r requirements.txt
```

### CORS error in browser
- Frontend must be on `http://127.0.0.1:5500`
- Backend must be on `http://127.0.0.1:8500`

---

## Production Notes

For production:
- Restrict CORS
- Add max upload size limits
- Add authentication / rate limiting
- Use Docker or systemd for process management

---

## Credits

**Made by Cyber Bro's**  
GitHub: https://github.com/CyberBros435

---
