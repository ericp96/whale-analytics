import { List } from 'immutable';
import {
    SET_SEARCH_TEXT,
    SEARCH_FOCUS,
    SET_SEARCH_SUGGESTIONS,
    SEARCH_SUCCEEDED,
    SELECT_SEARCH_SUGGESTION,
    INCREMENT_SUGGESTION_COUNTER,
    SET_RECENT_SEARCHES,
    SET_SHOW_SUGGESTED_SEARCHES
} from 'constants/action_type';

export default {
    [SET_SEARCH_TEXT]: (state, action) => state.set('searchText', action.payload.searchText),
    [SEARCH_FOCUS]: (state, action) => state.set('isSearchFocused', action.payload.isSearchFocused),
    [SEARCH_SUCCEEDED]: (state, action) => 
        state.set('results', action.payload.results)
            .set('isSearchFocused', false),
    [SET_SEARCH_SUGGESTIONS]: (state, action) => state.set('suggestions', action.payload),
    [SELECT_SEARCH_SUGGESTION]: (state, action) =>
        state.set('suggestions', List())
            .set('searchText', action.payload.searchText)
            .set('isSearchFocused', false),
    [INCREMENT_SUGGESTION_COUNTER]: (state, action) => state.update('suggestionCounter', suggestionCounter => suggestionCounter + 1),
    [SET_RECENT_SEARCHES]: (state, action) => state.set('recentSearches', action.payload),
    [SET_SHOW_SUGGESTED_SEARCHES]: (state, action) => state.set('showSuggestedSearches', !!action.payload)
}
