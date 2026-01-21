# PDF Compressor (FastAPI + pikepdf)

A simple **PDF compression** backend built with **FastAPI**.  
Upload a `.pdf` file + choose compression level (**low / recommended / extreme**) and download the compressed PDF.

> ✅ Works on **Windows / Linux / macOS** (any OS that can run Python).  
> ✅ Uses `pikepdf` (QPDF-based) for compression + `PyPDF2` for basic PDF validation.

---

## Features

- Compress PDF via HTTP API
- 3 compression presets:
  - **low** (lighter compression)
  - **recommended** (balanced)
  - **extreme** (maximum compression)
- Streams output PDF back to client
- Temporary folder cleanup after request
- CORS enabled for local frontend:
  - Allowed origin: `http://127.0.0.1:5500`

---

## Tech Stack

- FastAPI (API)
- Uvicorn (server)
- pikepdf (compression / QPDF engine)
- PyPDF2 (PDF validation)
- python-multipart (required for file uploads)

---

## Repository

```bash
git clone https://github.com/CyberBros435/PDF_compressor.git
cd PDF_compressor
```

---

## Requirements

- Python **3.9+** recommended
- pip
- Virtual environment tool (venv)

### Important Note (Linux)
`pikepdf` usually installs via pip as a wheel.  
If pip cannot find a compatible wheel for your Linux environment, you may need system packages (see **Linux Troubleshooting** section below).

---

## requirements.txt

Create a `requirements.txt` file with:

```bash
fastapi>=0.110.0
uvicorn[standard]>=0.27.0
pikepdf>=9.0.0
PyPDF2>=3.0.0
python-multipart>=0.0.9
```

---

## Setup & Run (Step-by-Step)

### ✅ Windows (PowerShell)

#### 1) Create venv
```bash
python -m venv .venv
```

#### 2) Activate venv
```bash
.venv\Scripts\Activate.ps1
```

#### 3) Install dependencies
```bash
pip install -r requirements.txt
```

#### 4) Run the server
```bash
python main.py
```

Server:
- `http://127.0.0.1:8500`

---

### ✅ Windows (CMD)

#### 1) Create venv
```bash
python -m venv .venv
```

#### 2) Activate venv
```bash
.venv\Scripts\activate.bat
```

#### 3) Install dependencies
```bash
pip install -r requirements.txt
```

#### 4) Run the server
```bash
python main.py
```

---

### ✅ macOS (Terminal)

#### 1) Create venv
```bash
python3 -m venv .venv
```

#### 2) Activate venv
```bash
source .venv/bin/activate
```

#### 3) Upgrade pip (recommended)
```bash
pip install --upgrade pip
```

#### 4) Install dependencies
```bash
pip install -r requirements.txt
```

#### 5) Run the server
```bash
python main.py
```

---

### ✅ Linux (Ubuntu/Debian Example)

#### 1) Install Python venv tools (if needed)
```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip
```

#### 2) Create venv
```bash
python3 -m venv .venv
```

#### 3) Activate venv
```bash
source .venv/bin/activate
```

#### 4) Upgrade pip (recommended)
```bash
pip install --upgrade pip
```

#### 5) Install dependencies
```bash
pip install -r requirements.txt
```

#### 6) Run the server
```bash
python main.py
```

---

## One-Command Install (Quick Setup)

> These commands clone the repo, create venv, install deps.

### ✅ Linux / macOS (one command)
```bash
git clone https://github.com/CyberBros435/PDF_compressor.git && cd PDF_compressor && python3 -m venv .venv && source .venv/bin/activate && pip install --upgrade pip && pip install -r requirements.txt
```

### ✅ Windows PowerShell (one command)
```bash
git clone https://github.com/CyberBros435/PDF_compressor.git; cd PDF_compressor; python -m venv .venv; .\.venv\Scripts\Activate.ps1; pip install --upgrade pip; pip install -r requirements.txt
```

### ✅ Windows CMD (one command)
```bash
git clone https://github.com/CyberBros435/PDF_compressor.git && cd PDF_compressor && python -m venv .venv && .venv\Scripts\activate.bat && pip install --upgrade pip && pip install -r requirements.txt
```

---

## Run with Uvicorn (Alternative)

```bash
uvicorn main:app --host 127.0.0.1 --port 8500 --reload
```

---

## API Usage

### Endpoint
`POST /compress-pdf/`

### Form-data fields
- `file` = PDF file
- `compression` = `low` | `recommended` | `extreme`

### Response
- Streams back a PDF with filename: `compressed_pdf.pdf`

---

## Test with cURL

### Linux / macOS
```bash
curl -X POST "http://127.0.0.1:8500/compress-pdf/" \
  -F "file=@/path/to/file.pdf" \
  -F "compression=recommended" \
  --output compressed_pdf.pdf
```

### Windows (PowerShell)
```bash
curl.exe -X POST "http://127.0.0.1:8500/compress-pdf/" `
  -F "file=@C:\path\to\file.pdf" `
  -F "compression=recommended" `
  --output compressed_pdf.pdf
```

---

## Frontend (Live Server) Notes

Your backend allows CORS only from:
- `http://127.0.0.1:5500`

So if you run your frontend using VS Code Live Server on port **5500**, it will work.

If you use another port (example: `http://127.0.0.1:3000`), update this line in `main.py`:

```bash
allow_origins=["http://127.0.0.1:5500"]
```

---

## How Compression Works

- Uses QPDF/pikepdf stream compression (`flate` compression level)
- Presets:
  - `low` -> flate level 3
  - `recommended` -> flate level 6
  - `extreme` -> flate level 9 + `compress_streams=True`

> Note: Compression results vary depending on the PDF content.
> If a PDF is already highly optimized, file size may not reduce much.

---

## Troubleshooting

### 1) “python-multipart” error (uploads not working)
Install it:
```bash
pip install python-multipart
```

### 2) Linux: pikepdf install fails
Try installing system packages then reinstall:

#### Ubuntu/Debian
```bash
sudo apt update
sudo apt install -y qpdf libqpdf-dev build-essential python3-dev
pip install --no-cache-dir pikepdf
pip install -r requirements.txt
```

### 3) Permission error activating venv on Windows PowerShell
Run PowerShell as Admin or allow scripts:
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 4) CORS error in browser
Make sure frontend is exactly:
- `http://127.0.0.1:5500`
and backend is:
- `http://127.0.0.1:8500`

---

## Production Tips (Recommended)

If deploying publicly:
- Restrict CORS origins (avoid `*`)
- Add max upload size via reverse proxy (Nginx) or middleware
- Add rate limiting / authentication
- Run behind a proper process manager (systemd, supervisor, Docker, etc.)

---

## License

No license file is currently included in this repository.  
If you want this project to be open-source, add an MIT / Apache-2.0 license file.

---
