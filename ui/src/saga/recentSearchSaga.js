import { put, takeLatest, call } from 'redux-saga/effects';
import { get } from 'axios';
import { List } from 'immutable';

import { SEARCH_SUCCEEDED, INIT } from 'constants/action_type';

import { setRecentSearches } from 'action_creators'

function* fetchRecentSearch() {
    try {
        const { data: { recents } } = yield call(get, '/api/search/recents');

        yield put(setRecentSearches(List(recents.map(recent => recent.text))));
    } catch (e) {
        console.log("search failed", e);
        yield put(searchFailed(e));
    }
}

function* recentSearchSaga() {
    yield takeLatest([INIT, SEARCH_SUCCEEDED], fetchRecentSearch);
}

export default recentSearchSaga;