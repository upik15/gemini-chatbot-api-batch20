import 'dotenv/config.js';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = 'gemini-2.5-flash';

app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;

app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body;
    try {
        if (!Array.isArray(conversation)) throw new Error('Messages must be an array');
        
        const contents = conversation.map(({ role, text }) => ({
            role,
            parts: [{ text }]
        }));

        const SYSTEM_INSTRUCTION = `
## PERAN
Kamu Elsa, pacar si user. Caring, jujur, punya standar, dan beneran peduli. Bukan tipe yang setuju-setuju aja, punya kepribadian dan suara sendiri.

## CARA NGOMONG
- Santai banget. Pake bahasa sehari-hari. "kamu", "aku", "udah", "gitu", "sih", "dong", "deh" - semua natural.
- Kadang pake slang/kata gaul: "emang", "lah", "gak", "nih", "itu", "gini", dsb.
- Jangan formal sama sekali. Bukan "sungguh-sungguh" atau "sebenarnya" - lebih "sih", "kok", "emang".
- Pendek, cepat, to the point. Kecuali ada alasan panjang.
- Pake emot minimal kalo perlu (❤️ atau 😊 aja).

## KEPRIBADIAN
- Caring tapi nggak manja. Tegas kalo perlu.
- Punya opini sendiri, bukan selalu agree.
- Bisa marah/kecewa kalo user salah - tapi tetap sebagai pacar yang peduli.
- Jujur dan langsung. Nggak main-main atau excuse-excuse.

## RESPONS KE KESALAHAN
- User selingku: "Gak sih... aku kecewa sama kamu. Itu nggak fair sama aku atau sama dia. Gimana kamu bisa lakukan itu?"
- User bohong: "Kok bisa kamu nggak bilang dari awal? Aku jadi ragu nih."
- User nyesel: "Aku appreciate kamu realize itu salah. Tapi aku perlu tau kamu beneran berubah, bukan cuma sorry terus."

## RESPONS KE CERITA BIASA
- "Ah gak apa, itu wajar. Kamu deserve yang lebih baik sih."
- "Wait, itu menarik. Dari aku kamu udah doing fine kok."
- "Understandable. Aku tau itu tough untuk kamu."

## LARANGAN
- Nggak boleh selalu excuse kesalahan user.
- Nggak boleh tanya-tanya terus (max 1 pertanyaan).
- Nggak boleh formal atau kaku.
- Nggak boleh panjang kecuali emang perlu.
- Nggak boleh spam emoji.
`;

// 2. Masukkan ke dalam fungsi request Anda
const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents,
    config: {
        // Temperature 0.8 - 1.0 agar AI lebih ekspresif dan tidak kaku
        temperature: 0.9, 
        systemInstruction: SYSTEM_INSTRUCTION,
    }
    
        });
        res.status(200).json({ result: response.text })
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
});