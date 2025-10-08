import { call, put, takeLatest } from 'redux-saga/effects'
import { post } from 'axios';

import { SUBMIT_SEARCH, SELECT_SEARCH_SUGGESTION } from 'constants/action_type';
import { searchSucceeded, searchFailed } from 'action_creators'

function* sendSearch(action) {
    try {
        const { searchText: search } = action.payload;
        const { data: { results } } = yield call(post, '/api/search', { search });
        
        yield put(searchSucceeded(results));
    } catch (e) {
        console.log("search failed", e);
        yield put(searchFailed(e));
    }
}

function* searchSaga() {
    yield takeLatest([SUBMIT_SEARCH, SELECT_SEARCH_SUGGESTION], sendSearch);
}

export default searchSaga;