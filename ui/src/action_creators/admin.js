import { List } from 'immutable';
import {
    FETCH_GROUPS,
    SET_GROUPS,
    FETCH_GROUP_DETAILS,
    SET_GROUP_DETAILS,
    SET_GROUP_NAME,
    SET_GROUP_ANSWER,
    SET_GROUP_PARAM,
    ADD_GROUP_PARAM,
    REMOVE_GROUP_PARAM,
    SET_GROUP_PHRASE,
    ADD_GROUP_PHRASE,
    REMOVE_GROUP_PHRASE,

    SAVE_GROUP_DETAILS,
    SAVE_GROUP_DETAILS_SUCCEEDED,
    SAVE_GROUP_DETAILS_FAILED,
    DELETE_GROUP_DETAILS,
    DELETE_GROUP_DETAILS_SUCCEEDED,
    DELETE_GROUP_DETAILS_FAILED
} from 'constants/action_type';
import actionCreator from 'redux/actionCreator';
import { identity } from 'functional'
import { NameRecord, AdminGroupDetailsRecord } from 'constants/models'
setGroupDetails
export const fetchGroups = actionCreator(FETCH_GROUPS, identity);

export const setGroups = actionCreator(SET_GROUPS,
    groups => List(groups).map(group => new NameRecord(group)));

export const fetchGroupDetails = actionCreator(FETCH_GROUP_DETAILS, id => ({ id }));
export const clearGroupDetails = actionCreator(SET_GROUP_DETAILS, () => new AdminGroupDetailsRecord());
export const setGroupDetails = actionCreator(SET_GROUP_DETAILS,
    ({ id, name } = {}, params, questionAnswers) => new AdminGroupDetailsRecord({
        id,
        name,
        params: List(params).map(({ param, id }) => new NameRecord({ id, name: param })),
        questions: List(questionAnswers).map(({ question, id }) => new NameRecord({ id, name: question })),
        answer: ((questionAnswers || [])[0] || {}).answer || ''
    }))

export const setGroupName = actionCreator(SET_GROUP_NAME, identity);
export const setGroupAnswer = actionCreator(SET_GROUP_ANSWER, identity);
export const setGroupParam = actionCreator(SET_GROUP_PARAM, (id, value) => ({ id, value }));
export const addGroupParam = actionCreator(ADD_GROUP_PARAM, identity);
export const removeGroupParam = actionCreator(REMOVE_GROUP_PARAM, (id) => ({ id }));
export const setGroupPhrase = actionCreator(SET_GROUP_PHRASE, (id, value) => ({ id, value }));
export const addGroupPhrase = actionCreator(ADD_GROUP_PHRASE, identity);
export const removeGroupPhrase = actionCreator(REMOVE_GROUP_PHRASE, (id) => ({ id }));

export const saveGroupDetails = actionCreator(SAVE_GROUP_DETAILS);
export const saveGroupDetailsSucceeded = actionCreator(SAVE_GROUP_DETAILS_SUCCEEDED);
export const saveGroupDetailsFailed = actionCreator(SAVE_GROUP_DETAILS_FAILED);
export const deleteGroupDetails = actionCreator(DELETE_GROUP_DETAILS);
export const deleteGroupDetailsFailed = actionCreator(DELETE_GROUP_DETAILS_FAILED);
export const deleteGroupDetailsSucceeded = actionCreator(DELETE_GROUP_DETAILS_SUCCEEDED);
