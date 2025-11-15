const { PDFExtract } = require("pdf.js-extract");
const fs = require("fs");

async function extractPdfText(filePath) {
    try {
        const pdfExtract = new PDFExtract();
        const data = await pdfExtract.extractBuffer(fs.readFileSync(filePath), {});

        let text = "";
        for (const page of data.pages) {
            for (const item of page.content) {
                if (item.str) text += item.str + " ";
            }
            text += "\n";
        }

        return text;
    } catch (err) {
        console.error("PDF extract error:", err);
        return "";
    }
}

module.exports = extractPdfText;
