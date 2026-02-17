/**
 * @fileoverview Fungsi-fungsi validasi untuk operasi cerita.
 * @module validation
 */

/**
 * Memvalidasi judul cerita untuk operasi penambahan.
 * @function
 * @param {string} title - Judul cerita yang akan divalidasi.
 * @returns {{ isValid: boolean, message?: string }} Objek hasil validasi dengan properti isValid dan message (jika gagal).
 */
export const validateStoryTitle = (title) => {
    if (!title) {
        return {
            isValid: false,
            message: 'Gagal menambahkan cerita. Mohon isi judul cerita',
        };
    }
    return { isValid: true };
};

/**
 * Memvalidasi halaman yang dibaca tidak melebihi total halaman.
 * @function
 * @param {number} readPage - Jumlah halaman yang telah dibaca.
 * @param {number} pageCount - Total halaman cerita.
 * @returns {{ isValid: boolean, message?: string }} Objek hasil validasi dengan properti isValid dan message (jika gagal).
 */
export const validateReadPage = (readPage, pageCount) => {
    if (readPage > pageCount) {
        return {
            isValid: false,
            message: 'Gagal menambahkan cerita. readPage tidak boleh lebih besar dari pageCount',
        };
    }
    return { isValid: true };
};

/**
 * Memvalidasi judul cerita untuk operasi pembaruan.
 * @function
 * @param {string} title - Judul cerita yang akan divalidasi.
 * @returns {{ isValid: boolean, message?: string }} Objek hasil validasi dengan properti isValid dan message (jika gagal).
 */
export const validateStoryTitleForUpdate = (title) => {
    if (!title) {
        return {
            isValid: false,
            message: 'Gagal memperbarui cerita. Mohon isi judul cerita',
        };
    }
    return { isValid: true };
};

/**
 * Memvalidasi halaman yang dibaca untuk operasi pembaruan.
 * @function
 * @param {number} readPage - Jumlah halaman yang telah dibaca.
 * @param {number} pageCount - Total halaman cerita.
 * @returns {{ isValid: boolean, message?: string }} Objek hasil validasi dengan properti isValid dan message (jika gagal).
 */
export const validateReadPageForUpdate = (readPage, pageCount) => {
    if (readPage > pageCount) {
        return {
            isValid: false,
            message: 'Gagal memperbarui cerita. readPage tidak boleh lebih besar dari pageCount',
        };
    }
    return { isValid: true };
};