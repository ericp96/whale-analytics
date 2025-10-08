export default function combineActionReducers(...actionReducerMaps) {
    return actionReducerMaps
        .reduce((acc, reducerMap) => ({ 
            ...acc, 
            ...reducerMap 
        }), {});
}