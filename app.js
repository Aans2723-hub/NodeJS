import express from 'express';
import db from './config/database.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Konfigurasi __dirname untuk ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5004;

// Set View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Set Folder Static (CSS/Gambar)
app.use(express.static(path.join(__dirname, 'public')));

// --- ROUTES ---

// Halaman Utama (Landing Page)
app.get('/', async (req, res) => {
    try {
        // Ambil data menu dari database
        const [rows] = await db.query('SELECT * FROM menu');
        
        // Kirim data ke tampilan (index.ejs)
        res.render('index', { 
            title: 'cafefet',
            menu: rows 
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Database Error');
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});