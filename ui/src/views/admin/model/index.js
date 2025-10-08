import React from 'react';
import { Route } from 'react-router';

import GroupView from './groups/Groups.react';
import GroupDetailView from './details/GroupDetail.react';

export default ({ match }) => (
    <React.Fragment>
        <Route path={`${match.url}`} exact component={GroupView} />
        <Route path={`${match.url}/:id`} exact component={GroupDetailView} />
    </React.Fragment>
)