#!/usr/bin/env python3
import os
import shutil
import tempfile
import pikepdf
from PyPDF2 import PdfReader
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

# Crucial for Vercel: Vercel's Python builder looks for 'handler' or 'app' 
# at the root level of the module to handle serverless execution hooks.
handler = app 

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allowed all origins to prevent CORS errors on Vercel deployment
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve the HTML page on "/"
@app.get("/")
def home():
    return FileResponse("pdf_compressor.html")

def compress_pdf(file_path: str, compression_type: str) -> str:
    """
    Compresses the PDF using pikepdf's native compression features
    based on the selected compression type.
    """
    print(f"Debug: Compression selected is {compression_type}")

    # Temporary directory to save the compressed file
    temp_dir = tempfile.mkdtemp()
    compressed_pdf_path = os.path.join(temp_dir, "compressed_pdf.pdf")

    try:
        with pikepdf.open(file_path) as pdf:
            # Apply compression based on user selection
            if compression_type == "low":
                pikepdf.settings.set_flate_compression_level(3)  # Low compression level
                for page in pdf.pages:
                    if "/XObject" in page.keys():
                        for img in page["/XObject"].values():
                            img_obj = img.get("/Image")
                            if img_obj:
                                img_obj = img_obj.stream
                                img_obj = img_obj.compress(level=3)
                pdf.save(compressed_pdf_path)

            elif compression_type == "recommended":
                pikepdf.settings.set_flate_compression_level(6)  # Medium compression
                for page in pdf.pages:
                    if "/XObject" in page.keys():
                        for img in page["/XObject"].values():
                            img_obj = img.get("/Image")
                            if img_obj:
                                img_obj = img_obj.stream
                                img_obj = img_obj.compress(level=2)
                pdf.save(compressed_pdf_path)

            elif compression_type == "extreme":
                pikepdf.settings.set_flate_compression_level(9)  # High compression
                for page in pdf.pages:
                    if "/XObject" in page.keys():
                        for img in page["/XObject"].values():
                            img_obj = img.get("/Image")
                            if img_obj:
                                img_obj = img_obj.stream
                                img_obj = img_obj.compress(level=1)
                pdf.save(compressed_pdf_path, compress_streams=True)

            else:
                raise HTTPException(status_code=400, detail="Invalid compression type")

        return compressed_pdf_path

    except Exception as e:
        print(f"Error during compression: {e}")
        raise HTTPException(
            status_code=500, detail=f"Error during PDF compression: {e}"
        )

# Endpoint for file compression
@app.post("/compress-pdf/")
async def compress_pdf_endpoint(
    file: UploadFile = File(...),
    compression: str = Form(...),
):
    """
    Compresses a PDF file based on the user's selected compression level.
    """
    # Ensure that compression is one of the allowed values
    if compression not in ("low", "recommended", "extreme"):
        raise HTTPException(
            status_code=400,
            detail="Invalid compression value. Must be low, recommended, or extreme.",
        )

    # Validate file type
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400, detail="Invalid file type. Only PDF files are allowed."
        )

    temp_dir = tempfile.mkdtemp()
    temp_file_path = os.path.join(temp_dir, file.filename)

    # Save uploaded file
    with open(temp_file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    # Basic PDF validation
    try:
        reader = PdfReader(temp_file_path)
        if len(reader.pages) == 0:
            raise HTTPException(status_code=400, detail="Empty PDF file.")
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid PDF file.")

    try:
        # Compress the PDF using selected option
        compressed_pdf_path = compress_pdf(temp_file_path, compression)

        if not os.path.exists(compressed_pdf_path):
            raise HTTPException(
                status_code=500, detail="Failed to create the compressed PDF."
            )

        # Stream compressed file back
        def iterfile():
            with open(compressed_pdf_path, "rb") as f:
                yield from f

        return StreamingResponse(
            iterfile(),
            media_type="application/pdf",
            headers={"Content-Disposition": "attachment; filename=compressed_pdf.pdf"},
        )

    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Error during PDF compression: {str(e)}"
        )
    finally:
        # Clean up temp directory
        try:
            if os.path.exists(temp_dir):
                shutil.rmtree(temp_dir)
        except Exception as e:
            print(f"Failed to remove temporary directory {temp_dir}: {e}")

# ✅ Mount the static files folder AFTER all structural routes are declared.
# This prevents the static catcher from accidentally intercepting routing paths.
app.mount("/static", StaticFiles(directory="static"), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8500)
