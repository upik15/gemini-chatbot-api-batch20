# Elsa Chatbot - Virtual Girlfriend AI

Elsa adalah chatbot AI virtual girlfriend yang dibangun dengan Node.js, Express, dan Google Gemini API. UI-nya menggunakan Three.js untuk animasi background 3D yang menarik.

## Fitur

✨ **AI Girlfriend Experience**
- Conversational AI yang natural dan santai seperti anak muda
- Dapat memberikan dukungan emosional yang tulus
- Memiliki boundaries dan standar - tidak selalu agree
- Bisa tegas dan jujur saat user melakukan kesalahan

🎨 **Modern UI**
- Animated 3D particle background dengan Three.js
- Glassmorphism design dengan backdrop blur
- Smooth animations dan transitions
- Responsive design

## Tech Stack

- **Backend**: Node.js + Express
- **AI**: Google Gemini 2.5 Flash API
- **Frontend**: Vanilla JavaScript + HTML/CSS
- **3D Graphics**: Three.js

## Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/elsa-chatbot.git
cd elsa-chatbot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Buat file `.env` di root directory:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

Dapatkan API key dari [Google AI Studio](https://aistudio.google.com/app/apikey)

### 4. Run Server
```bash
npm start
```
atau
```bash
node Index.js
```

Server akan berjalan di `http://localhost:3000`

## Struktur Project

```
gemini-chatbot-api/
├── Index.js                    # Main server file
├── package.json               # Dependencies
├── package-lock.json
├── .gitignore
├── README.md
└── public/
    ├── index.html             # Frontend HTML
    └── three-background.js    # Three.js animations
```

## Cara Kerja

1. User mengetik pesan di chat
2. Pesan dikirim ke backend API endpoint `/api/chat`
3. Backend mengirim conversation history ke Gemini AI
4. Elsa merespon dengan karakter yang sudah dikonfigurasi
5. Respons ditampilkan di UI dengan animasi fade-in

## Konfigurasi Elsa

System instruction untuk karakter Elsa dapat diubah di `Index.js` bagian `SYSTEM_INSTRUCTION`. Saat ini Elsa dikonfigurasi sebagai:

- **Personality**: Caring, jujur, punya standar
- **Tone**: Santai, natural, seperti anak muda
- **Communication**: Pendek-padat, bukan spam pertanyaan
- **Boundaries**: Tegas saat user melakukan kesalahan, tapi tetap supportif

## Tips

- Restart server jika mengubah SYSTEM_INSTRUCTION
- Pastikan GEMINI_API_KEY valid dan punya quota
- Temperature setting di index.js adalah 0.9 (ekspresif tapi konsisten)

## Development

File yang perlu diperhatikan saat develop:
- `Index.js` - Backend logic & system instruction
- `public/index.html` - HTML & chat function
- `public/three-background.js` - Three.js animation

## License

MIT

## Author

Created with ❤️ for a better chatbot experience
