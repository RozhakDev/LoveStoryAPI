import stories from '../stories.js';

/**
 * Menangani permintaan untuk menghapus cerita berdasarkan ID.
 * @function
 * @param {Object} request - Objek permintaan Express.
 * @param {Object} request.params - Parameter URL dari request.
 * @param {string} request.params.id - ID unik cerita yang akan dihapus.
 * @param {Object} response - Objek respons Express.
 * @returns {void} Mengirim respons JSON dengan status 200 jika berhasil, atau 404 jika ID tidak ditemukan.
 */
export const deleteStoryByIdHandler = (request, response) => {
    const { id } = request.params;

    const index = stories.findIndex((story) => story.id === id);

    if (index !== -1) {
        stories.splice(index, 1);
        return response.status(200).json({
            status: 'success',
            message: 'Cerita berhasil dihapus',
        });
    }

    return response.status(404).json({
        status: 'fail',
        message: 'Cerita gagal dihapus. Id tidak ditemukan',
    });
};