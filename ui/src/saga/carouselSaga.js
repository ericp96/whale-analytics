import { put, takeLatest, call } from 'redux-saga/effects';
import { delay } from 'redux-saga';
import { INIT } from 'constants/action_type';

import { incrementSuggestionCounter } from 'action_creators'

function* createSuggestionLoop(action) {
    while(true) {
        yield call(delay, 5000);
        yield put(incrementSuggestionCounter());
    }
}

function* suggestionSaga() {
    yield takeLatest(INIT, createSuggestionLoop);
}

export default suggestionSaga;