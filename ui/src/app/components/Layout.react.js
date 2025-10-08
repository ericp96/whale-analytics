const React = require('react');
const Immutable = require('immutable');
const { matchPath } = require('react-router');

class Layout extends React.PureComponent {
    render() {
        return (
            <React.Fragment>
                <div>
                    {this.props.children}
                </div>
            </React.Fragment>
        );
    }
}

export default Layout;