import React from 'react';
import { List } from 'immutable';
import css from './SearchBar.scss';

class EntryComponent extends React.PureComponent {
    render() {
        const { onClick, text } = this.props;

        return (
            <div className={css.entry} onClick={onClick}>
                {text}
            </div>
        );
    }
}

class AutocompleteComponent extends React.PureComponent {
    render() {
        const { 
            show = false,
            suggestions = List(), 
            onClick 
        } = this.props;

        return (
            <div className={`${css.autocomplete} ${show && suggestions.count() > 0 ? css.show : ''}`}>
                {suggestions.map(({ text }) => (
                    <EntryComponent text={text} onClick={() => onClick(text)} key={text} />
                ))}
            </div>
        );
    }
}

export default class SearchBar extends React.PureComponent {
    constructor() {
        super();
        this.searchBarRef = null;
        this.onKeyPress = this.onKeyPress.bind(this);
    }
    
    onKeyPress(event) {
        const { onSelectSuggestion, value, suggestions } = this.props;

        if (event.which === 13) {
            onSelectSuggestion(suggestions.count() > 0 ? suggestions.getIn([0, 'text']) : value);
            this.searchBarRef.blur();
        }
    }

    render() {
        const {
            className,
            value,
            isSearchFocused,
            suggestions,
            onFocus,
            onBlur,
            onChange,
            onSubmit,
            onSelectSuggestion
        } = this.props;

        return (
            <div className={`${className} ${css.searchBoxWrapper}`}>
                <input type="text"
                    ref={(ref) => this.searchBarRef = ref}
                    value={value || ''}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onChange={onChange}
                    onKeyPress={this.onKeyPress} />
                <button type="button" onClick={onSubmit}>
                    <i className="fas fa-search" />
                </button>
                <AutocompleteComponent suggestions={suggestions} show={isSearchFocused} onClick={onSelectSuggestion} />
            </div>
        );
    }
}