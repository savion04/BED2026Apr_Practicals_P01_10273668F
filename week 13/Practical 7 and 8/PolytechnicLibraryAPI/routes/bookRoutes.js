const express = require('express');
const router = express.Router();
const { getAllBooks, updateBookAvailability } = require('../controllers/bookController');
const { verifyJWT, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/', verifyJWT, authorizeRoles('member', 'librarian'), getAllBooks);
router.put('/:bookId/availability', verifyJWT, authorizeRoles('librarian'), updateBookAvailability);

module.exports = router;