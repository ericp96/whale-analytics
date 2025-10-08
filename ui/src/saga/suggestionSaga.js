import { call, put, throttle } from 'redux-saga/effects'
import { post } from 'axios';

import { SET_SEARCH_TEXT } from 'constants/action_type';
import { setSearchSuggestions, fetchSearchSuggestionsFailed } from 'action_creators'

function* fetchSuggestions(action) {
    try {
        const { searchText: text } = action.payload;
        const { data: { suggestions} } = yield call(post, '/api/search/suggestions', { text });

        yield put(setSearchSuggestions(suggestions));
    } catch (e) {
        yield put(fetchSearchSuggestionsFailed(e));
    }
}

function* suggestionSaga() {
    yield throttle(1000, SET_SEARCH_TEXT, fetchSuggestions);
}

export default suggestionSaga;