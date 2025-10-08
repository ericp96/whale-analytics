import React from 'react';
import { connect } from 'react-redux';
import { createSelector } from 'reselect';
import AceEditor from 'react-ace';
import history from 'redux/history';

import css from './GroupDetail.scss';
import { groupDetailsSelector } from 'selectors';
import ItemList from './components/ItemList.react';
import { 
    fetchGroupDetails as fetchGroupDetailsActionCreator, 
    clearGroupDetails as clearGroupDetailsActionCreator,
    setGroupName as setGroupNameActionCreator, 
    setGroupAnswer as setGroupAnswerActionCreator,
    setGroupParam as setGroupParamActionCreator,
    addGroupParam as addGroupParamActionCreator,
    removeGroupParam as removeGroupParamActionCreator,
    setGroupPhrase as setGroupPhraseActionCreator,
    addGroupPhrase as addGroupPhraseActionCreator,
    removeGroupPhrase as removeGroupPhraseActionCreator,
    saveGroupDetails as saveGroupDetailsActionCreator,
    deleteGroupDetails as deleteGroupDetailsActionCreator
} from 'action_creators/admin';

import 'brace/mode/sql';
import 'brace/theme/textmate';

const mapStateToProps = createSelector(
    groupDetailsSelector,
    groupDetails => ({ 
        ...groupDetails.toJSON() // shallow conversion to POJO
    })
);

const mapDispatchToProps = dispatch => ({
    fetchGroupDetails: (...args) => dispatch(fetchGroupDetailsActionCreator(...args)),
    clearGroupDetails: () => dispatch(clearGroupDetailsActionCreator()),
    setGroupName: (...args) => dispatch(setGroupNameActionCreator(...args)),
    setGroupAnswer: (...args) => dispatch(setGroupAnswerActionCreator(...args)),
    setGroupParam: (...args) => dispatch(setGroupParamActionCreator(...args)),
    addGroupParam: (...args) => dispatch(addGroupParamActionCreator(...args)),
    setGroupPhrase: (...args) => dispatch(setGroupPhraseActionCreator(...args)),
    addGroupPhrase: (...args) => dispatch(addGroupPhraseActionCreator(...args)),
    removeGroupParam: (...args) => dispatch(removeGroupParamActionCreator(...args)),
    removeGroupPhrase: (...args) => dispatch(removeGroupPhraseActionCreator(...args)),
    saveGroupDetails: () => dispatch(saveGroupDetailsActionCreator()),
    deleteGroupDetails: () => {
        dispatch(deleteGroupDetailsActionCreator());
        history.push('/admin/model');
    }
})

@connect(mapStateToProps, mapDispatchToProps)
class GroupDetailsView extends React.PureComponent {
    componentWillMount() {
        const { fetchGroupDetails, clearGroupDetails, match } = this.props;
        const id = match.params.id;

        if (parseInt(id) > 0) {
            fetchGroupDetails(match.params.id);
        } else {
            clearGroupDetails();
        }
    }

    render() {
        const { 
            name, 
            params = [], 
            questions = [], 
            answer,
            setGroupName,
            setGroupAnswer,
            addGroupParam,
            setGroupParam,
            removeGroupParam,
            addGroupPhrase,
            setGroupPhrase,
            removeGroupPhrase,
            saveGroupDetails,
            deleteGroupDetails
        } = this.props;

        return (
            <div className={css.groupDetailForm}>

                <div className={css.row}>
                    <button onClick={() => history.push(`/admin/model`)}>
                        {`< Back`}
                    </button>
                </div>

                <div className={css.row}>
                    <label className={css.rowHeader}>Group:</label>
                    <input type="text" value={name} onChange={(e => setGroupName(e.target.value))} />
                </div>

                <div className={css.row}>
                    <label>
                        Phrases:
                    </label>
                    <ItemList 
                        addText='+ New Phrase' 
                        items={questions} 
                        onAdd={addGroupPhrase}
                        onEdit={setGroupPhrase}
                        onRemove={removeGroupPhrase}
                        />
                    <span className={css.infoText}>
                        * Substitute parameters with "$PARAM". (i.e. "Add to Cart Clicks" -> "$PARAM Clicks")
                    </span>
                </div>

                <div className={css.row}>
                    <label>
                        Parameters:
                    </label>
                    <ItemList
                        addText='+ New Parameter'
                        items={params}
                        onAdd={addGroupParam}
                        onEdit={setGroupParam}
                        onRemove={removeGroupParam}
                    />
                </div>

                <div className={css.row}>
                    <label>Query:</label>
                    <div className={css.editorWrapper}>
                        <AceEditor
                            mode="sql"
                            theme="textmate"
                            height={'250px'}
                            width={'100%'}
                            value={answer}
                            onChange={setGroupAnswer}
                            setOptions={{
                                showLineNumbers: true,
                                tabSize: 4,
                                printMarginColumn: 10000
                            }}
                        />
                    </div>

                    <span className={css.infoText}>
                        * Substitute parameters with "$PARAM". (i.e. "SELECT * FROM data WHERE value='CAR'" -> "SELECT * FROM data WHERE value='$PARAM'")
                    </span>
                </div>

                <div className={css.row}>
                    <button className={css.saveButton} onClick={() => saveGroupDetails()}>
                        Save Changes
                    </button>

                    <button className={css.deleteButton} onClick={() => deleteGroupDetails()}>
                        Delete
                    </button>
                </div>
            </div>
        );
    }
} 

export default GroupDetailsView;