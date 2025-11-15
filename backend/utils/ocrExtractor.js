const Tesseract = require("tesseract.js");
const sharp = require("sharp");

async function extractTextFromImage(imagePath) {
    try {
        const buffer = await sharp(imagePath)
            .grayscale()
            .normalize()
            .toBuffer();

        const result = await Tesseract.recognize(buffer, "eng");
        return result.data.text || "";
    } catch (err) {
        console.error("OCR error:", err);
        return "";
    }
}

module.exports = { extractTextFromImage };
