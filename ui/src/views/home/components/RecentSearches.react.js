import React from 'react';
import { connect } from 'react-redux';
import { createSelector } from 'reselect';
import history from 'redux/history';

import { submitSearch, setSearchText, setShowSuggestedSearches } from 'action_creators';

import { recentSearchSelector } from 'selectors';

import css from './Suggestions.scss';

const getTopForIndex = index => 100 + ((index + 1) * 52);

const mapStateToProps = createSelector(
    recentSearchSelector,
    recentSearchList => ({ recentSearchList })
)

const mapDispatchToProps = dispatch => ({
    onSubmitSearch: (text) => {
        dispatch(setSearchText(text));
        dispatch(submitSearch(text));
        history.push(`/search?text=${text}`);
    },
    onSetShowSuggestedSearches: () => dispatch(setShowSuggestedSearches(true))
});

const Suggestions = connect(mapStateToProps, mapDispatchToProps)(({ recentSearchList, onSubmitSearch, onSetShowSuggestedSearches }) => (
    <div className={css.wrapper}>
        <div className={css.popularSearchLabel}>Recent Searches:</div>
        <div className={css.switchButton} onClick={onSetShowSuggestedSearches}>Be Inspired</div>
        {recentSearchList.map((search, i) =>
            <div key={search}
                className={css.suggestion}
                onClick={() => onSubmitSearch(search)}
                style={{ top: `${getTopForIndex(i)}px` }}>{search}</div>
        )}
    </div>
));

export default Suggestions;