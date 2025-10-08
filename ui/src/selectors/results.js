import { List, Map } from 'immutable';
import { createSelector } from 'reselect';
import { RESULT_TYPE } from 'constants/results';

const _resultSelector = appState => appState.state.results || List();

function getResultSelector(fn) {
    return function resultSelector(data, types, text, options) {
        return {
            types,
            text,
            data: fn(data, types, text, options),
            options
        }
    }
}

function gridSelector(data) {
    const list = data || List();
    const headers = (list.get(0) || Map()).keySeq();

    return {
        headers,
        data: list.map(result => headers.map(key => result.get(key)).valueSeq())
    };
}

function statSelector(data) {
    return (data || List())
        .get(0, Map())
        .valueSeq()
        .get(0, 0);
}


const RESULT_TYPE_SELECTOR_MAP = {
    [RESULT_TYPE.GRID]: getResultSelector(gridSelector),
    [RESULT_TYPE.STAT]: getResultSelector(statSelector)
};

const defaultSelector = getResultSelector((data) => data);

export const resultsSelector = createSelector(
    _resultSelector,
    results => results.map(({ data, types, text, options }) =>
        (RESULT_TYPE_SELECTOR_MAP[types.get(0)] || defaultSelector)(data, types, text, options))
);