import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga'
import sagas from 'saga';
import { INIT } from 'constants/action_type';

import reducer from '../reducers';

const sagaMiddleware = createSagaMiddleware()

const composeEnhancers =
  typeof window === 'object' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ?
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({}) : compose;

const enhancer = composeEnhancers(
  applyMiddleware(
    sagaMiddleware
  )
);

const store = createStore(
    combineReducers({
      state: reducer
    }),
    enhancer
);

sagas.forEach(saga => sagaMiddleware.run(saga));

store.dispatch({ type: INIT });

export default store;