import { List } from 'immutable';
import { StateRecord } from 'constants/models';
import adminActionReducerMap from './admin';
import searchActionReducerMap from './search';

import combineActionReducers from 'redux/combineActionReducers';
import createActionReducer from 'redux/createActionReducer';

const combinedReducers = combineActionReducers(
    adminActionReducerMap, 
    searchActionReducerMap
);

export default createActionReducer(new StateRecord(), combinedReducers);



