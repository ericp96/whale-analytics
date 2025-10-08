import { Record, List, fromJS, Map } from 'immutable';

export const ResultRecord = Record({
    data: List(),
    query: '',
    text: '',
    types: List(),
    options: Map()
});

export const SuggestionRecord = Record({
    text: '',
    sml: 0 // similarity
});

export const NameRecord = Record({
    id: 0,
    name: ''
});

export const AdminGroupDetailsRecord = Record({
    id: 0,
    name: '',
    params: List(),
    questions: List(),
    answer: ''
});

export const StateRecord = Record({
    searchText: '',
    isSearchFocused: false,
    suggestionCounter: 0,
    results: List(),
    suggestions: List(),
    recentSearches: List(),
    showSuggestedSearches: false,
    groups: List(),
    groupDetails: new AdminGroupDetailsRecord()
});