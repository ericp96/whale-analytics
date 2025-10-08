import React from 'react';

import { connect } from 'react-redux';
import { createSelector } from 'reselect';
import { fetchGroups } from 'action_creators'

import history from 'redux/history';
import css from './Groups.scss';

import { adminGroupsSelector } from 'selectors';

const mapStateToProps = createSelector(
    adminGroupsSelector,
    (groups) => ({
        groups
    })
);

@connect(mapStateToProps)
class GroupsView extends React.PureComponent {
    componentWillMount() {
        // todo: move to route change
        this.props.dispatch(fetchGroups())
    }

    render() {
        const { groups } = this.props;

        return (
            <div className={css.groupsWrapper}>
                <div className={css.groupHeader}>
                    <button className={css.addNewButton} onClick={() => history.push('/admin/model/new')}>Add +</button>
                    Model Training Data By Group
                </div>
                {groups.map(({ name, id }) => (
                    <div key={id} className={css.groupItem} onClick={() => history.push(`/admin/model/${id}`)}>
                        {name}
                    </div>
                ))}
            </div>
        );
    }
}

export default GroupsView;