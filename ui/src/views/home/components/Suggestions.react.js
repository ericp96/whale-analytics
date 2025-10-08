import React from 'react';
import { List } from 'immutable';
import { connect } from 'react-redux';
import { createSelector } from 'reselect';

import { setSearchText, setShowSuggestedSearches } from 'action_creators';
import { suggestionCounterSelector } from 'selectors';

import css from './Suggestions.scss';

const suggestions = List([
    "What are my top errors?",
    "Top 404 error pages?",
    "Top pages over the last week?",
    "Where are my users coming from?",
    "Top Referrers",
    "Clicked add to cart",
    "Who clicked add to cart?",
    "Add to cart clicks",
    "How many people clicked add to cart?",
    "What is my conversion rate for users having a 404 error?",
    "Conversion rate for 404 errors?",
    "Conversion rate?",
    "Conversion rate over the last week?",
    "What percent of visitors are converting?",
    "What percent of sessions convert?",
    "Are desktop users converting more than mobile users?",
    "Is mobile or desktop generating more revenue?"
]);

const getTopForIndex = index => index === 0 ? 0 : 100 + (index * 52);

const suggestionsSelector = createSelector(
    suggestionCounterSelector,
    suggestionCounter => suggestions.skip(suggestionCounter % suggestions.count())
        .concat(suggestions.take(suggestionCounter % suggestions.count()))
);

const mapStateToProps = createSelector(
    suggestionsSelector,
    suggestionList => ({ suggestionList })
)

const mapDispatchToProps = dispatch => ({
    onSetSearchText: text => dispatch(setSearchText(text)),
    onSetShowSuggestedSearches: () => dispatch(setShowSuggestedSearches(false))
});

const Suggestions = connect(mapStateToProps, mapDispatchToProps)(({ suggestionList, onSetSearchText, onSetShowSuggestedSearches }) => (
    <div className={css.wrapper}>
        <div className={css.popularSearchLabel}>Popular Searches:</div>
        <div className={css.switchButton} onClick={onSetShowSuggestedSearches}>Recent Searches</div>
        {suggestionList.map((suggestion, i) => 
            <div key={suggestion} 
                className={css.suggestion} 
                onClick={() => onSetSearchText(suggestion)}
                style={{ top: `${getTopForIndex(i)}px` }}>{ suggestion }</div>
        )}
    </div>
));

export default Suggestions;