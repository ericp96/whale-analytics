import { call, put, takeLatest, all } from 'redux-saga/effects'
import { get } from 'axios';

import { FETCH_GROUP_DETAILS } from 'constants/action_type';
import { setGroupDetails } from 'action_creators';

function* sendFetchRequest(action) {
    try {
        const id = action.payload.id;
        const [queryGroupResponse, questionAnswersResponse, paramsResponse] = yield all([
            call(get, `/api/train/${id}`),
            call(get, `/api/train/${id}/data/group`),
            call(get, `/api/train/${id}/param/group`)
        ]);

        const { data: { queryGroup } } = queryGroupResponse;
        const { data: { trainData: questionAnswers } } = questionAnswersResponse;
        const { data: { params } } = paramsResponse;

        yield put(setGroupDetails(queryGroup, params, questionAnswers));
    } catch (e) {
        yield put(setGroupDetails());
    }
}

function* adminFetchGroupDetailsSaga() {
    yield takeLatest(FETCH_GROUP_DETAILS, sendFetchRequest);
}

export default adminFetchGroupDetailsSaga;