import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/ask", async (req, res) => {
    const prompt = req.body.prompt;

    // QUI metterai la tua AI (OpenAI, Groq, DeepSeek, ecc.)
    const reply = "Risposta AI di test";

    res.json({ reply });
});

app.listen(3000, () => {
    console.log("AI server online");
});
