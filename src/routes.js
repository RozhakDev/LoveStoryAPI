import express from 'express';
import {
    getAllStoriesHandler,
    getStoryByIdHandler,
    addStoryHandler,
    editStoryByIdHandler,
    deleteStoryByIdHandler,
} from './handlers/index.js';

const router = express.Router();

/**
 * @fileoverview Definisi route API untuk manajemen cerita.
 * @module routes
 */

/**
 * @route POST /stories
 * @description Menambahkan cerita baru ke dalam koleksi.
 */
router.post('/stories', addStoryHandler);

/**
 * @route GET /stories
 * @description Mendapatkan semua cerita dengan opsi filter query.
 */
router.get('/stories', getAllStoriesHandler);

/**
 * @route GET /stories/:id
 * @description Mendapatkan detail cerita berdasarkan ID.
 */
router.get('/stories/:id', getStoryByIdHandler);

/**
 * @route PUT /stories/:id
 * @description Memperbarui data cerita berdasarkan ID.
 */
router.put('/stories/:id', editStoryByIdHandler);

/**
 * @route DELETE /stories/:id
 * @description Menghapus cerita berdasarkan ID.
 */
router.delete('/stories/:id', deleteStoryByIdHandler);

export default router;