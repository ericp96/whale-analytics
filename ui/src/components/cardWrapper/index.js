import React from 'react';

import css from './index.scss';

const getCardWrapper = (Component) => ({ text, ...otherProps }) => (
    <div className={css.wrapper}>
        <div>{text}</div>
        <Component text={text} {...otherProps} />
    </div>
);

export default getCardWrapper;