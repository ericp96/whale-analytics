const express = require('express');

const { getSuggestions } = require('./suggestions');
const { getRecents } = require('./recents');
const { getQueryMiddleware, getSingleQueryMiddleware } = require('./query');

function getQueryAPI(queryClient) {
    const api = express.Router();

    api.post('/', getQueryMiddleware(queryClient));
    api.post('/webhook', getSingleQueryMiddleware(queryClient));
    api.post('/suggestions', getSuggestions(queryClient));
    api.get('/recents', getRecents(queryClient));

    return api;
}

module.exports = {
    getQueryAPI
};