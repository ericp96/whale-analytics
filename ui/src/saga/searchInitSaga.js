import { call, put, takeLatest, cancel } from 'redux-saga/effects'
import { post } from 'axios';

import { searchSucceeded, searchFailed, setSearchText } from 'action_creators'
import { INIT } from 'constants/action_type';

const parseTextRegEx = /[?&]text=([^&]+)/;

function* sendInitSearch() {
    if (!parseTextRegEx.test(window.location.search)) {
        yield cancel();
    }
    try {
        const search = decodeURIComponent(parseTextRegEx.exec(window.location.search)[1]);

        yield put(setSearchText(search));
        
        const { data: { results } } = yield call(post, '/api/search', { search });

        yield put(searchSucceeded(results));
    } catch (e) {
        console.log("search failed", e);
        yield put(searchFailed(e));
    }
}

function* searchInitSaga() {
    yield takeLatest(INIT, sendInitSearch);
}

export default searchInitSaga;