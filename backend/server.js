require("dotenv").config();
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const fsAsync = require("fs/promises");

const extractPdfText = require("./utils/pdfExtractor");
const { extractTextFromImage } = require("./utils/ocrExtractor");
const { analyzeText } = require("./utils/analyzer");

const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const upload = multer({ dest: uploadDir });

app.post("/upload", upload.single("file"), async (req, res) => {
    try {
        const filePath = req.file.path;
        const ext = path.extname(req.file.originalname).toLowerCase();

        let text = "";

        if (ext === ".pdf") {
            text = await extractPdfText(filePath);
        } else {
            text = await extractTextFromImage(filePath);
        }

        const analysis = analyzeText(text);

        await fsAsync.unlink(filePath);

        res.json({ text, analysis });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/ai", async (req, res) => {
    try {
        const { text } = req.body;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: `Improve this post: ${text}` }]
        });

        res.json({ aiSuggestions: completion.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(process.env.PORT, () =>
    console.log("Backend running on port", process.env.PORT)
);
