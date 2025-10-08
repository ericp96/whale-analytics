import React from 'react';
import { Provider } from 'react-redux';
import { Router, Switch, Route } from 'react-router-dom';

import Layout from './components/Layout.react';
import HomeView from 'views/home/Home.react';
import ResultView from 'views/result/Result.react';
import Error404View from 'views/error404/Error404View.react';
import AdminView from 'views/admin/Admin.react'

import store from 'redux/store';
import history from 'redux/history';

const AppProvider = ({ children }) => (
    <Provider store={store}>
        {children}
    </Provider>
);

const AppLayout = ({ children }) => (
    <Layout>
        <Router history={history}>
            {children}
        </Router>
    </Layout>
);

const App = () => (
    <AppProvider>
        <AppLayout>
            <Switch>
                <Route path="/" exact component={HomeView} />
                <Route path="/search" exact component={ResultView} />
                <Route path="/admin" component={AdminView} />
                <Route component={Error404View} />
            </Switch>
        </AppLayout>
    </AppProvider>
);

export default App;