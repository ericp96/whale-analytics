import React from 'react';
import { connect } from 'react-redux';
import { createSelector } from 'reselect';

import history from 'redux/history';
import Logo from 'components/logo/Logo.react';
import SearchBar from 'components/searchBar/SearchBar.react';
import css from './Result.scss';

import { searchTextSelector, suggestionsSelector, isSearchFocusedSelector } from 'selectors';
import { resultsSelector } from 'selectors/results';

import {
    setSearchText,
    submitSearch,
    setSearchFocus,
    setSearchBlur,
    selectSearchSuggestion
} from 'action_creators';

import getComponentForType from 'components/resultComponent'

const resultRenderer = (res, i) => {
    const Component = getComponentForType(res.types.get(0));
    return (
        <div className={css.componentWrapper} key={i}>
            <Component {...res} />
        </div>
    )
};

const mapStateToProps = createSelector(
    searchTextSelector,
    isSearchFocusedSelector,
    suggestionsSelector,
    resultsSelector,
    (searchText, isSearchFocused, suggestions, results) => ({
        searchText,
        isSearchFocused,
        suggestions,
        results
    })
);

const mapDispatchToProps = dispatch => ({
    onSetSearchText: e => dispatch(setSearchText(e.target.value)),
    onSubmitSearch: (text) => dispatch(submitSearch(text)),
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

const ResultView = connect(mapStateToProps, mapDispatchToProps, mergeProps)(({
    searchText,
    suggestions,
    results,
    isSearchFocused,
    onSetSearchText,
    onSubmitSearch,
    onSetSearchFocus,
    onSelectSuggestion,
    onSetSearchBlur }) => (
        <div>
            <div className={css.header}>
                <Logo className={css.logo} onClick={() => history.push('/')} />
                <SearchBar
                    className={css.searchBoxWrapper}
                    isSearchFocused={isSearchFocused}
                    value={searchText}
                    suggestions={suggestions}
                    onFocus={onSetSearchFocus}
                    onBlur={onSetSearchBlur}
                    onChange={onSetSearchText}
                    onSelectSuggestion={onSelectSuggestion}
                    onSubmit={() => onSubmitSearch(searchText)}
                />
            </div>

            <div>
                {results.map(resultRenderer)}
            </div>
        </div>
    ));

export default ResultView;