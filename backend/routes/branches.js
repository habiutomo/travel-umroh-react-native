const express = require('express');
const router = express.Router();
const { getBranches, getBranchById } = require('../controllers/branchController');

router.get('/', getBranches);
router.get('/:id', getBranchById);

module.exports = router;
