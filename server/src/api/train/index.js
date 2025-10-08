const express = require('express');

const { getQueryTrainGroupList, getQueryTrainGroup, insertQueryTrainGroup, updateQueryTrainGroup, deleteQueryTrainGroup } = require('./queryTrainGroup');
const { getTrainDataForGroup, insertTrainData, updateTrainData, deleteTrainDataByQueryGroupId } = require('./queryTrain');
const { getQueryParamsForGroup, insertQueryParam, updateQueryParam, deleteQueryParamByQueryTrainGroupId } = require('./queryTrainParam');

function getTrainAPI(queryClient) {
    const api = express.Router();

    api.get('/', getQueryTrainGroupList(queryClient));
    api.get('/:id', getQueryTrainGroup(queryClient));
    api.post('/', insertQueryTrainGroup(queryClient));
    api.put('/:id', updateQueryTrainGroup(queryClient));
    api.delete('/:id', deleteQueryTrainGroup(queryClient));

    api.get('/:query_train_group_id/data/group', getTrainDataForGroup(queryClient));
    api.post('/:query_train_group_id/data', insertTrainData(queryClient));
    api.put('/:query_train_group_id/data/:id', updateTrainData(queryClient));    
    // bit of a heavy handed choice, but it gets the job done
    api.delete('/:query_train_group_id/data', deleteTrainDataByQueryGroupId(queryClient))

    api.get('/:query_train_group_id/param/group', getQueryParamsForGroup(queryClient));
    api.post('/:query_train_group_id/param', insertQueryParam(queryClient));
    api.put('/:query_train_group_id/param/:id', updateQueryParam(queryClient));
    // bit of a heavy handed choice, but it gets the job done
    api.delete('/:query_train_group_id/param', deleteQueryParamByQueryTrainGroupId(queryClient));

    return api;
}

module.exports = {
    getTrainAPI
};