export const searchTextSelector = appState => appState.state.searchText;
export const suggestionsSelector = appState => appState.state.suggestions;
export const recentSearchSelector = appState => appState.state.recentSearches;
export const isSearchFocusedSelector = appState => appState.state.isSearchFocused;
export const suggestionCounterSelector = appState => appState.state.suggestionCounter;
export const showSuggestedSearchesSelector = appState => appState.state.showSuggestedSearches;

export const adminGroupsSelector = appState => appState.state.groups;
export const groupDetailsSelector = appState => appState.state.groupDetails;

