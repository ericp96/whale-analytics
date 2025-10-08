import { identity } from 'functional';

export default function createReducer(initialState, reducerMap) {
    return function (state = initialState, action) {
        const reducerName = Object.keys(reducerMap).find(key => key === action.type);
        return (reducerMap[reducerName] || identity)(state, action);
    }
}