require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// --- SIMULACIJA FISKALIZACIJE ---
app.post('/fiskaliziraj', async (req, res) => {
    try {
        console.log("--> Primljen zahtjev:", req.body);
        
        // Generiramo lažne brojeve samo da aplikacija misli da je uspjelo
        const fakeJir = uuidv4(); 
        const fakeZki = uuidv4();

        console.log(`✅ Uspjeh! Simulirani JIR: ${fakeJir}`);

        res.json({
            success: true,
            jir: fakeJir,
            zki: fakeZki,
            poruka: "Ovo je SIMULACIJA (Backend radi!)"
        });

    } catch (error) {
        console.error("Greška:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(port, () => {
    console.log(`🚀 Server spreman na portu ${port}`);
});