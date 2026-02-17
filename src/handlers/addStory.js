import { nanoid } from 'nanoid';
import stories from '../stories.js';
import { validateStoryTitle, validateReadPage } from '../utils/validation.js';

/**
 * Menangani permintaan untuk menambahkan cerita baru.
 * @function
 * @param {Object} request - Objek permintaan Express.
 * @param {Object} request.body - Data cerita dari body request.
 * @param {string} request.body.title - Judul cerita (wajib).
 * @param {number} [request.body.year] - Tahun publikasi.
 * @param {string} [request.body.author] - Nama penulis.
 * @param {string} [request.body.summary] - Ringkasan cerita.
 * @param {string} [request.body.mood] - Suasana cerita.
 * @param {number} [request.body.pageCount] - Total halaman.
 * @param {number} [request.body.readPage] - Halaman yang sudah dibaca.
 * @param {boolean} [request.body.reading] - Status sedang dibaca.
 * @param {Object} response - Objek respons Express.
 * @returns {void} Mengirim respons JSON dengan status 201, 400, atau 500.
 */
export const addStoryHandler = (request, response) => {
    const {
        title,
        year,
        author,
        summary,
        mood,
        pageCount,
        readPage,
        reading,
    } = request.body;

    const titleValidation = validateStoryTitle(title);
    if (!titleValidation.isValid) {
        return response.status(400).json({
            status: 'fail',
            message: titleValidation.message,
        });
    }

    const readPageValidation = validateReadPage(readPage, pageCount);
    if (!readPageValidation.isValid) {
        return response.status(400).json({
            status: 'fail',
            message: readPageValidation.message,
        });
    }

    const id = nanoid(16);
    const finished = pageCount === readPage;
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;

    const newStory = {
        id,
        title,
        year,
        author,
        summary,
        mood,
        pageCount,
        readPage,
        finished,
        reading,
        insertedAt,
        updatedAt,
    };

    stories.push(newStory);

    const isSuccess = stories.filter((story) => story.id === id).length > 0;

    if (isSuccess) {
        return response.status(201).json({
            status: 'success',
            message: 'Love story berhasil ditulis',
            data: {
                storyId: id,
            },
        });
    }

    return response.status(500).json({
        status: 'error',
        message: 'Cerita gagal ditambahkan',
    });
};