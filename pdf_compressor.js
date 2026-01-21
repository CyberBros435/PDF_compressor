// const form = document.getElementById("pdfForm");
// const fileInput = document.getElementById("fileInput");
// const compressionOption = document.getElementById("compressionOption");
// const statusDiv = document.getElementById("status");
// const circle = document.getElementById("circle");
// const statusText = document.getElementById("statusText");

// form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const file = fileInput.files[0];
//     const compression = compressionOption.value;

//     // File validation
//     if (!file || file.type !== "application/pdf") {
//         alert("Please upload a valid PDF file.");
//         return;
//     }

//     // Show progress
//     statusDiv.style.display = "block";
//     circle.style.display = "block";
//     statusText.textContent = "Uploading and Compressing PDF...";

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("compression", compression);

//     try {
//         const response = await fetch("http://127.0.0.1:8500/compress-pdf/", {
//             method: "POST",
//             body: formData,
//         });

//         if (!response.ok) {
//             throw new Error("Error during PDF compression.");
//         }

//         // Handle the new PDF download
//         const blob = await response.blob();
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "compressed_pdf.pdf";
//         document.body.appendChild(a);
//         a.click();
//         a.remove();

//         statusText.textContent = "PDF Compression Complete! ✔";

//         setTimeout(() => {
//             statusDiv.style.display = "none";
//             circle.style.display = "none";
//             fileInput.value = "";
//         }, 2000);
//     } catch (err) {
//         statusText.textContent = "Error: " + err.message;
//         circle.style.display = "none";
//     }
// });



// // handling right otion goes out 
// document.getElementById('pdfForm').addEventListener('submit', function (event) {
//     event.preventDefault(); // Prevent default form submission

//     let formData = new FormData(this);  // Collect form data

//     fetch('/compress-pdf/', {
//         method: 'POST',
//         body: formData  // Send the form data to the backend
//     })
//         .then(response => response.blob())
//         .then(blob => {
//             const link = document.createElement('a');
//             link.href = URL.createObjectURL(blob);
//             link.download = 'compressed_pdf.pdf'; // Set file name for download
//             link.click();  // Trigger the download
//         })
//         .catch(error => console.error('Error:', error)); // Handle errors
// });






// form.addEventListener("submit", async (e) => {
//     e.preventDefault();  // Prevent default form submission

//     const file = fileInput.files[0];  // Get selected file
//     const compression = compressionOption.value;  // Get selected compression option

//     // File validation
//     if (!file || file.type !== "application/pdf") {
//         alert("Please upload a valid PDF file.");
//         return;
//     }

//     // Show progress
//     statusDiv.style.display = "block";
//     circle.style.display = "block";
//     statusText.textContent = "Uploading and Compressing PDF...";

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("compression", compression);  // Send the selected compression option

//     try {
//         const response = await fetch("http://127.0.0.1:8500/compress-pdf/", {
//             method: "POST",
//             body: formData,
//         });

//         if (!response.ok) {
//             throw new Error("Error during PDF compression.");
//         }

//         // Handle the new PDF download
//         const blob = await response.blob();
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "compressed_pdf.pdf";
//         document.body.appendChild(a);
//         a.click();
//         a.remove();

//         statusText.textContent = "PDF Compression Complete! ✔";

//         setTimeout(() => {
//             statusDiv.style.display = "none";
//             circle.style.display = "none";
//             fileInput.value = "";
//         }, 2000);
//     } catch (err) {
//         statusText.textContent = "Error: " + err.message;
//         circle.style.display = "none";
//     }
// });




const form = document.getElementById("pdfForm");
const fileInput = document.getElementById("fileInput");
const compressionOption = document.getElementById("compressionOption");
const statusDiv = document.getElementById("status");
const circle = document.getElementById("circle");
const statusText = document.getElementById("statusText");

form.addEventListener("submit", async (e) => {
    e.preventDefault();  // Prevent default form submission

    const file = fileInput.files[0];  // Get selected file
    const compression = compressionOption.value;  // Get selected compression option

    console.log("Debug: User selected compression:", compression);  // Debugging: log user selected compression level

    // File validation
    if (!file || file.type !== "application/pdf") {
        alert("Please upload a valid PDF file.");
        return;
    }

    // Show progress
    statusDiv.style.display = "block";
    circle.style.display = "block";
    statusText.textContent = "Uploading and Compressing PDF...";

    const formData = new FormData();
    formData.append("file", file);
    formData.append("compression", compression);  // Send the selected compression option to the backend

    try {
        const response = await fetch("http://127.0.0.1:8500/compress-pdf/", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            throw new Error("Error during PDF compression.");
        }

        // Handle the new PDF download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cloud2convert.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();

        statusText.textContent = "PDF Compression Complete! ✔";

        setTimeout(() => {
            statusDiv.style.display = "none";
            circle.style.display = "none";
            fileInput.value = "";
        }, 2000);
    } catch (err) {
        statusText.textContent = "Error: " + err.message;
        circle.style.display = "none";
    }
});
