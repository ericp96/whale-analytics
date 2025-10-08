import { List } from 'immutable';
import {
    SET_SEARCH_SUGGESTIONS,
    SEARCH_SUGGESTIONS_FAILED,
    SELECT_SEARCH_SUGGESTION
} from 'constants/action_type';
import actionCreator from 'redux/actionCreator';
import { SuggestionRecord } from 'constants/models';
import { identity } from 'functional'

export const fetchSearchSuggestionsFailed = actionCreator(SEARCH_SUGGESTIONS_FAILED, identity);

export const setSearchSuggestions = actionCreator(SET_SEARCH_SUGGESTIONS,
    suggestions => List(suggestions)
        .map(({ text, sml }) => new SuggestionRecord({ text, sml })));

export const selectSearchSuggestion = actionCreator(SELECT_SEARCH_SUGGESTION,
    searchText => ({ searchText }));
