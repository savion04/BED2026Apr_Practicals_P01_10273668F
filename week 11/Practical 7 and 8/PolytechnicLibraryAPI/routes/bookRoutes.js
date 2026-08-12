const express = require('express');
const router = express.Router();
const { getBooks, updateAvailability } = require('../controllers/bookController');
const { verifyJWT, authorizeRoles } = require('../middleware/authMiddleware');

// Both members and librarians can view books
router.get('/', verifyJWT, authorizeRoles('member', 'librarian'), getBooks);

// Only librarians can update availability
router.put('/:bookId/availability', verifyJWT, authorizeRoles('librarian'), updateAvailability);

module.exports = router;