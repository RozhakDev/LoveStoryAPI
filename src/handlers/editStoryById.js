import stories from '../stories.js';
import { validateStoryTitleForUpdate, validateReadPageForUpdate } from '../utils/validation.js';

/**
 * Menangani permintaan untuk memperbarui data cerita berdasarkan ID.
 * @function
 * @param {Object} request - Objek permintaan Express.
 * @param {Object} request.params - Parameter URL dari request.
 * @param {string} request.params.id - ID unik cerita yang akan diperbarui.
 * @param {Object} request.body - Data cerita baru dari body request.
 * @param {string} [request.body.title] - Judul cerita (wajib).
 * @param {number} [request.body.year] - Tahun publikasi.
 * @param {string} [request.body.author] - Nama penulis.
 * @param {string} [request.body.summary] - Ringkasan cerita.
 * @param {string} [request.body.mood] - Suasana cerita.
 * @param {number} [request.body.pageCount] - Total halaman.
 * @param {number} [request.body.readPage] - Halaman yang sudah dibaca.
 * @param {boolean} [request.body.reading] - Status sedang dibaca.
 * @param {Object} response - Objek respons Express.
 * @returns {void} Mengirim respons JSON dengan status 200, 400, atau 404.
 */
export const editStoryByIdHandler = (request, response) => {
    const { id } = request.params;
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

    const titleValidation = validateStoryTitleForUpdate(title);
    if (!titleValidation.isValid) {
        return response.status(400).json({
            status: 'fail',
            message: titleValidation.message,
        });
    }

    const readPageValidation = validateReadPageForUpdate(readPage, pageCount);
    if (!readPageValidation.isValid) {
        return response.status(400).json({
            status: 'fail',
            message: readPageValidation.message,
        });
    }

    const index = stories.findIndex((story) => story.id === id);

    if (index !== -1) {
        stories[index] = {
            ...stories[index],
            title,
            year,
            author,
            summary,
            mood,
            pageCount,
            readPage,
            reading,
            finished: pageCount === readPage,
            updatedAt: new Date().toISOString(),
        };

        return response.status(200).json({
            status: 'success',
            message: 'Chapter berhasil diperbarui',
        });
    }

    return response.status(404).json({
        status: 'fail',
        message: 'Gagal memperbarui cerita. Id tidak ditemukan',
    });
};