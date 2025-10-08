import { call, put, takeLatest } from 'redux-saga/effects'
import { get } from 'axios';

import { FETCH_GROUPS } from 'constants/action_type';
import { setGroups } from 'action_creators';

function* sendFetchRequest(action) {
    try {
        const { data: { queryGroups } } = yield call(get, '/api/train/');

        yield put(setGroups(queryGroups));
    } catch (e) {
        yield put(setGroups([]));
    }
}

function* adminFetchGroupSaga() {
    yield takeLatest(FETCH_GROUPS, sendFetchRequest);
}

export default adminFetchGroupSaga;