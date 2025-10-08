import {
    SET_GROUPS,
    SET_GROUP_DETAILS,
    SET_GROUP_NAME,
    SET_GROUP_ANSWER,
    SET_GROUP_PARAM,
    ADD_GROUP_PARAM,
    REMOVE_GROUP_PARAM,
    SET_GROUP_PHRASE,
    ADD_GROUP_PHRASE,
    REMOVE_GROUP_PHRASE
} from 'constants/action_type';

import { NameRecord } from 'constants/models';

export default {
    [SET_GROUPS]: (state, action) => state.set('groups', action.payload),
    [SET_GROUP_DETAILS]: (state, action) => state.set('groupDetails', action.payload),
    [SET_GROUP_NAME]: (state, action) => state.setIn(['groupDetails', 'name'], action.payload),
    [SET_GROUP_ANSWER]: (state, action) => state.setIn(['groupDetails', 'answer'], action.payload),

    [SET_GROUP_PARAM]: (state, action) => state.updateIn(['groupDetails', 'params'],
        params => params.filter(params => params.id !== action.payload.id)
            .concat(params.filter(param => param.id == action.payload.id)
                .map(param => param.set('name', action.payload.value)))),
    [ADD_GROUP_PARAM]: (state) => state.updateIn(['groupDetails', 'params'],
        params => params.push(new NameRecord({
            id: (params.map(param => param.id).max() || 0) + 1
        }))),
    [REMOVE_GROUP_PARAM]: (state, action) => state.updateIn(['groupDetails', 'params'],
        params => params.filter(param => param.id !== action.payload.id)),

    [SET_GROUP_PHRASE]: (state, action) => state.updateIn(['groupDetails', 'questions'],
        questions => questions.filter(questions => questions.id !== action.payload.id)
            .concat(questions.filter(question => question.id == action.payload.id)
                .map(question => question.set('name', action.payload.value)))),
    [ADD_GROUP_PHRASE]: (state) => state.updateIn(['groupDetails', 'questions'],
        questions => questions.push(new NameRecord({
            id: (questions.map(question => question.id).max() || 0) + 1
        }))),
    [REMOVE_GROUP_PHRASE]: (state, action) => state.updateIn(['groupDetails', 'questions'],
        questions => questions.filter(question => question.id !== action.payload.id)),
}
