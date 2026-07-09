import { PDFDocument } from "https://cdn.jsdelivr.net/npm/pdf-lib/+esm";

const dropZone = document.getElementById("dropZone");
const input = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

const globalDownloads = document.getElementById("globalDownloads");
const globalCopies = document.getElementById("globalCopies");
const downloadAllBtn = document.getElementById("downloadAll");

const processedFiles = [];

dropZone.onclick = () => input.click();

input.onchange = () => addFiles(input.files);

dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("drag");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag");
});

dropZone.addEventListener("drop", e => {
    e.preventDefault();
    dropZone.classList.remove("drag");
    addFiles(e.dataTransfer.files);
});

function addFiles(files) {
    [...files].forEach(processFile);
}

async function downloadCopy(originalBytes, fileName, copyNumber) {
    const pdf = await PDFDocument.load(originalBytes);
    const newBytes = await pdf.save();
    const blob = new Blob([newBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName.replace(/\.pdf$/i, "")} (${copyNumber}).pdf`;
    a.click();

    URL.revokeObjectURL(url);
}

function showToast(message, type = "warning") {
    const container = document.getElementById("toastContainer");
    const wrapper = document.createElement("div");
    const closeClass =
        type === "warning" || type === "info"
            ? ""
            : "btn-close-white";
    wrapper.innerHTML = `
        <div class="toast text-bg-${type} border-0" role="alert" style="margin-bottom: 0.75rem;">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button
                    type="button"
                    class="btn-close ${closeClass} me-2 m-auto"
                    data-bs-dismiss="toast">
                </button>
            </div>
        </div>
    `;
    const toastEl = wrapper.firstElementChild;
    container.appendChild(toastEl);

    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();

    toastEl.addEventListener("hide.bs.toast", () => {
        const height = toastEl.getBoundingClientRect().height;
        toastEl.style.height = `${height}px`;
        toastEl.style.overflow = "hidden";
        toastEl.style.opacity = "1"

        toastEl.offsetHeight;

        toastEl.style.transition = "height 0.25s ease, margin-bottom 0.25s ease, opacity 0.2s ease";
        toastEl.style.height = "0px";
        toastEl.style.marginBottom = "0px";
        toastEl.style.opacity = "0";
    });

    toastEl.addEventListener("hidden.bs.toast", () => {
        toastEl.remove();
    });
}

function showGlobalDownloads() {
    globalDownloads.style.transition = "";
    globalDownloads.style.height = "";
    globalDownloads.style.opacity = "";
    globalDownloads.style.marginTop = "";
    globalDownloads.style.overflow = "";
    globalDownloads.classList.remove("d-none");
}

function hideGlobalDownloads() {
    const height = globalDownloads.getBoundingClientRect().height;
    globalDownloads.style.height = `${height}px`;
    globalDownloads.style.overflow = "hidden";
    globalDownloads.style.opacity = "1";

    globalDownloads.offsetHeight;

    globalDownloads.style.transition =
        "height 0.25s ease, margin-top 0.25s ease, opacity 0.2s ease";
    globalDownloads.style.opacity = "0";
    globalDownloads.style.height = "0px";
    globalDownloads.style.marginTop = "0px";

    globalDownloads.addEventListener("transitionend", function handler(e) {
        if (e.target === globalDownloads && e.propertyName === "height") {
            globalDownloads.classList.add("d-none");
            globalDownloads.removeEventListener("transitionend", handler);
        }
    });
}

function validateCopies(input) {
    const copies = parseInt(input.value);
    if (!Number.isInteger(copies) || copies < 1) {
        showToast(
            "El número de copias debe ser mayor o igual que 1."
        );
        input.focus();
        return null;
    }
    return copies;
}

async function processFile(file) {
    const card = document.createElement("div");
    card.className = "card bg-secondary bg-opacity-10 text-light file-card";
    card.style.marginBottom = "16px";

    card.innerHTML = `
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-center gap-3 w-100">
    
                <div class="file-name text-truncate flex-grow-1" style="min-width: 0;">
                    <img src="images/pdf-icon.png" class="pdf-logo me-1">
                    ${file.name}
                </div>

                <div class="action-zone flex-shrink-0">
                    <span class="badge text-bg-warning">Procesando...</span>
                </div>
            </div>
        </div>
    `;

    fileList.appendChild(card);

    try {
        const originalBytes = await file.arrayBuffer();
        await PDFDocument.load(originalBytes);

        const fileData = {
            name: file.name,
            originalBytes
        };
        processedFiles.push(fileData);

        showGlobalDownloads();

        card.querySelector(".badge").outerHTML = `
            <div class="d-flex align-items-center gap-2 ms-auto flex-shrink-0">
                
                <div class="d-flex align-items-center gap-1">
                    <label class="mb-0 me-1 small text-light text-nowrap">Copias</label>
                    <input type="number" class="form-control form-control-sm copies" value="1" min="1">
                </div>

                <button class="btn btn-success btn-sm download-btn d-flex align-items-center gap-1">
                    <i class="bi bi-download"></i>
                </button>

                <button
                    type="button"
                    class="btn-close btn-close-white ms-1 remove-btn"
                    aria-label="Eliminar">
                </button>
            </div>
        `;

        const button = card.querySelector(".download-btn");
        const copiesInput = card.querySelector(".copies");
        const removeButton = card.querySelector(".remove-btn");

        removeButton.addEventListener("click", () => {
            const index = processedFiles.indexOf(fileData);
            if (index !== -1) {
                processedFiles.splice(index, 1);
            }

            const wasLast = processedFiles.length === 0;
            if (wasLast) {
                hideGlobalDownloads();
            }
            
            card.style.animation = "none";

            const height = card.getBoundingClientRect().height;
            card.style.height = `${height}px`;
            card.style.overflow = "hidden";

            card.offsetHeight;

            card.style.transition =
                "height 0.25s ease, margin-bottom 0.25s ease, " +
                "padding 0.25s ease, border-width 0.25s ease, " +
                "opacity 0.2s ease";

            card.style.opacity = "0";
            card.style.height = "0px";
            card.style.marginBottom = "0px";
            card.style.paddingTop = "0px";
            card.style.paddingBottom = "0px";
            card.style.borderWidth = "0px";

            card.addEventListener("transitionend", (e) => {
                if (e.target === card && e.propertyName === "height") {
                    card.remove();
                }
            });
        });

        button.addEventListener("click", async () => {
            const copies = validateCopies(copiesInput);
            if (copies === null) return;

            for (let i = 1; i <= copies; i++) {
                await downloadCopy(originalBytes, file.name, i);
            }
        });
    }
    catch {
        card.remove();
        showToast(`No se ha podido cargar "${file.name}".`, 'danger');
    }
}

downloadAllBtn.addEventListener("click", async () => {
    const copies = validateCopies(globalCopies);
    if (copies === null) {
        return;
    }

    for (const file of processedFiles) {
        for (let i = 1; i <= copies; i++) {
            await downloadCopy(file.originalBytes, file.name, i);
        }
    }
});