const express = require('express');
const auth = require('../middleware/auth');
const {getAllBooks,getSingleBook,updatedBook,deleteBook,createdBook,recentlyadd}=require('../controllers/book-controller');

const router = express.Router();

router.get('/get',auth,getAllBooks);                                        
router.get('/get/:id',getSingleBook);
router.post('/add',createdBook),
router.put('/update/:id',updatedBook),
router.delete('/delete/:id',deleteBook);
router.get('/recent',recentlyadd);

module.exports = router;