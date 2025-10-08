import React from 'react';

import css from './Stat.scss';

const Stat = ({ text, data }) => (
    <div className={css.statWrapper}>
        <div className={css.dataWrapper}>{ data }</div>
        <div className={css.textWrapper}>{ text }</div>
    </div>
)

export default Stat;