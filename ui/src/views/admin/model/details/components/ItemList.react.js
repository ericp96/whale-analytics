import React from 'react';
import { List } from 'immutable';

import css from './ItemList.scss';

class ItemList extends React.PureComponent {
    render() {
        const { 
            items = List(), 
            addText,
            onAdd,
            onEdit,
            onRemove
        } = this.props;

        return (
            <div className={css.itemList}>
                <ul>
                    {items.map(({ name, id }, idx) => (
                        <li key={idx}>
                            <input type="text" value={name} onChange={(e) => onEdit(id, e.target.value)} />
                            <span className={css.itemDelete} onClick={() => onRemove(id)}>x</span>
                        </li>
                    ))}
                </ul>
                <button className={css.addButton} onClick={onAdd}>
                    { addText }
                </button>
            </div>
        );
    }
}

export default ItemList;