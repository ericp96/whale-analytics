import React from 'react';
import { connect } from 'react-redux';
import { createSelector } from 'reselect';

import Logo from 'components/logo/Logo.react';
import SearchBar from 'components/searchBar/SearchBar.react';
import history from 'redux/history';
import Suggestions from './components/Suggestions.react';
import RecentSearches from './components/RecentSearches.react';

import { searchTextSelector, suggestionsSelector, isSearchFocusedSelector, showSuggestedSearchesSelector, recentSearchSelector } from 'selectors';

import {
  setSearchText,
  submitSearch,
  setSearchFocus,
  setSearchBlur,
  selectSearchSuggestion
} from 'action_creators';

import css from './Home.scss';

const mapStateToProps = createSelector(
  searchTextSelector,
  isSearchFocusedSelector,
  suggestionsSelector,
  recentSearchSelector,
  showSuggestedSearchesSelector,
  (searchText, isSearchFocused, suggestions, recentSearches, showSuggestedSearches) => ({
    searchText,
    isSearchFocused,
    suggestions,
    showSearchSuggestions: (!searchText || searchText.length == 0) && (showSuggestedSearches || recentSearches.count() == 0),
    showRecentSearches: recentSearches.count() > 0 && !showSuggestedSearches
  })
);

const mapDispatchToProps = dispatch => ({
  onSubmitSearch: text => dispatch(submitSearch(text)),
  onSetSearchText: e => dispatch(setSearchText(e.target.value)),
  onSetSearchFocus: () => dispatch(setSearchFocus()),
  onSetSearchBlur: () => dispatch(setSearchBlur()),
  onSelectSuggestion: text => dispatch(selectSearchSuggestion(text))
});

const mergeProps = (stateProps, dispatchProps, ownProps) => ({
  ...ownProps,
  ...stateProps,
  ...dispatchProps,
  onSubmitSearch: () => {
    dispatchProps.onSubmitSearch(stateProps.searchText);
    history.push(`/search?text=${stateProps.searchText}`);
  },
  onSelectSuggestion: (text) => {
    dispatchProps.onSelectSuggestion(text);
    history.push(`/search?text=${text}`);
  }
})

const Home = connect(mapStateToProps, mapDispatchToProps, mergeProps)(({
  onSetSearchText,
  onSubmitSearch,
  onSetSearchBlur,
  onSetSearchFocus,
  onSelectSuggestion,
  searchText,
  isSearchFocused,
  showSearchSuggestions,
  showRecentSearches,
  suggestions }) => (
    <div className={css.wrapper}>
      <div>
        <Logo className={css.logo} />
        <div className={css.helpText}>Ask questions. Get answers.</div>
        {showSearchSuggestions && (
          <div className={css.suggestionsWrapper}>
            <Suggestions />
          </div>
        )}
        {showRecentSearches && (
          <div className={css.suggestionsWrapper}>
            <RecentSearches />
          </div>
        )}
        <SearchBar
          className={css.searchBoxWrapper}
          value={searchText}
          isSearchFocused={isSearchFocused}
          suggestions={suggestions}
          onFocus={onSetSearchFocus}
          onBlur={onSetSearchBlur}
          onChange={onSetSearchText}
          onSelectSuggestion={onSelectSuggestion}
          onSubmit={onSubmitSearch}
        />
      </div>
    </div>
  ));

export default Home;