import React from 'react';
import { Route, Link } from 'react-router-dom';

import history from 'redux/history';
import Logo from 'components/logo/Logo.react';

import css from './Admin.scss';

import ModelManagement from './model'

const AdminHomePage = () => (
    <div>
        <header>Admin View</header>
        <Link to='/admin/model'>Model Management</Link>
    </div>
)

class AdminView extends React.PureComponent {
    render() {
        const match = this.props.match;
        return (
            <div>
                <div className={css.header}>
                    <Logo className={css.logo} onClick={() => history.push('/')} />
                </div>

                <div className={css.pageWrapper}>
                    <Route path={`${match.url}`} exact component={AdminHomePage} />
                    <Route path={`${match.url}/model`} component={ModelManagement} />
                </div>
            </div>
        );
    }
}

export default AdminView;