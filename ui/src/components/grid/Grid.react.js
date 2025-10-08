import React from 'react';
import { List } from 'immutable';
import getCardWrapper from 'components/cardWrapper';

const Grid = getCardWrapper(({ text, data: { data = List(), headers = List() }}) => (
    <table>
        <thead>
            <tr>
                {headers.map((header, i) => <th key={i}>{header}</th>)}
            </tr>
        </thead>
        <tbody>
            {data.map((row, i) => (
                <tr key={i}>
                    {row.map((col, i) => <td key={i}>{col}</td>)}
                </tr>
            ))}
        </tbody>
    </table>
))

export default Grid;