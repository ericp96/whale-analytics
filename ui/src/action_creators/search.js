import { List, Map, fromJS } from 'immutable';
import {
    SEARCH_FOCUS,
    SET_SEARCH_TEXT,
    SUBMIT_SEARCH,
    SEARCH_FAILED,
    SEARCH_SUCCEEDED,
    INCREMENT_SUGGESTION_COUNTER,
    SET_RECENT_SEARCHES,
    SET_SHOW_SUGGESTED_SEARCHES
} from 'constants/action_type';
import { identity } from 'functional';
import actionCreator from 'redux/actionCreator';
import { ResultRecord } from 'constants/models';

export const setSearchBlur = actionCreator(SEARCH_FOCUS, () => ({ isSearchFocused: false }));
export const setSearchFocus = actionCreator(SEARCH_FOCUS, () => ({ isSearchFocused: true }));
export const setSearchText = actionCreator(SET_SEARCH_TEXT, searchText => ({ searchText }));

export const submitSearch = actionCreator(SUBMIT_SEARCH, searchText => ({ searchText }));
export const searchFailed = actionCreator(SEARCH_FAILED, identity);

const convertResultToResultRecord = ({ data, query, text, types, options }) => new ResultRecord({
    data: List(data).map(data => fromJS(data)),
    query, 
    text, 
    types: List(types),
    options: Map(options)
});

export const searchSucceeded = actionCreator(SEARCH_SUCCEEDED, results => ({
    results: List(results).map(convertResultToResultRecord)
}));

export const incrementSuggestionCounter = actionCreator(INCREMENT_SUGGESTION_COUNTER);
export const setRecentSearches = actionCreator(SET_RECENT_SEARCHES);
export const setShowSuggestedSearches = actionCreator(SET_SHOW_SUGGESTED_SEARCHES);