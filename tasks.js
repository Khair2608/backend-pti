
const express = require('express');
const router = express.Router();
const RCUD = require('./controller');

router.route('/')
    .get(RCUD[0])
    .post(RCUD[1]);

router.route('/:id')
    .put(RCUD[2])
    .delete(RCUD[3]);

module.exports = router;
