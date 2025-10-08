const express = require('express');

const { getQueryAPI } = require('./query');
const { getTrainAPI } = require('./train');

function getAPI(queryClient) {
    const api = express.Router();
    
    api.use('/search', getQueryAPI(queryClient));
    api.use('/train', getTrainAPI(queryClient));

    return api;
}

module.exports = {
    getAPI
};