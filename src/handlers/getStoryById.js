import stories from '../stories.js';

/**
 * Menangani permintaan untuk mendapatkan detail cerita berdasarkan ID.
 * @function
 * @param {Object} request - Objek permintaan Express.
 * @param {Object} request.params - Parameter URL dari request.
 * @param {string} request.params.id - ID unik cerita yang dicari.
 * @param {Object} response - Objek respons Express.
 * @returns {void} Mengirim respons JSON dengan status 200 jika ditemukan, atau 404 jika tidak ditemukan.
 */
export const getStoryByIdHandler = (request, response) => {
    const { id } = request.params;

    const story = stories.filter((n) => n.id === id)[0];

    if (story !== undefined) {
        return response.status(200).json({
            status: 'success',
            data: {
                story,
            },
        });
    }

    return response.status(404).json({
        status: 'fail',
        message: 'Cerita tidak ditemukan',
    });
};