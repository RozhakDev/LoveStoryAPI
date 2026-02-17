import express from 'express';
import cors from 'cors';
import routes from './routes.js';

/**
 * @fileoverview Titik masuk utama aplikasi server LoveStoryAPI.
 * @module server
 */

const app = express();
const port = 9000;

app.use(cors());
app.use(express.json());
app.use(routes);

/**
 * Menjalankan server pada port 9000.
 * @listens http://localhost:9000
 */
app.listen(port, () => {
    console.log(`Server berjalan pada http://localhost:${port}`);
});