import React from 'react';

import css from './Logo.scss';

export default ({ className = '', onClick }) => (
    <div className={`${css.logo} ${className}`} onClick={onClick}>
        Numan
    </div>
)