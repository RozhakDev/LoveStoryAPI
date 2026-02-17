import stories from '../stories.js';

/**
 * Menangani permintaan untuk mendapatkan semua cerita dengan opsi filter.
 * @function
 * @param {Object} request - Objek permintaan Express.
 * @param {Object} request.query - Parameter query untuk filtering.
 * @param {string} [request.query.title] - Filter berdasarkan judul cerita.
 * @param {string} [request.query.reading] - Filter status membaca ('1' untuk sedang membaca).
 * @param {string} [request.query.finished] - Filter status selesai ('1' untuk selesai).
 * @param {string} [request.query.mood] - Filter berdasarkan suasana cerita.
 * @param {Object} response - Objek respons Express.
 * @returns {void} Mengirim respons JSON dengan status 200 berisi daftar cerita.
 */
export const getAllStoriesHandler = (request, response) => {
    const { title, reading, finished, mood } = request.query;

    let filteredStories = stories;

    if (title) {
        filteredStories = filteredStories.filter((story) =>
            story.title.toLowerCase().includes(title.toLowerCase()));
    }

    if (reading) {
        const isReading = reading === '1';
        filteredStories = filteredStories.filter((story) => story.reading === isReading);
    }

    if (finished) {
        const isFinished = finished === '1';
        filteredStories = filteredStories.filter((story) => story.finished === isFinished);
    }

    if (mood) {
        filteredStories = filteredStories.filter((story) =>
            story.mood && story.mood.toLowerCase().includes(mood.toLowerCase()));
    }

    const responseStories = filteredStories.map((story) => ({
        id: story.id,
        title: story.title,
        author: story.author,
    }));

    return response.status(200).json({
        status: 'success',
        data: {
            stories: responseStories,
        },
    });
};