import mysql from 'mysql2/promise';

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Sesuaikan user database (biasanya root)
    password: '',      // Sesuaikan password (biasanya kosong di Laragon/XAMPP)
    database: 'cafe_db'
});

export default db;