import React from 'react';
import moment from 'moment';

import { withParentSize } from '@vx/responsive';
import getCardWrapper from 'components/cardWrapper';

import {
    XYPlot, 
    LineMarkSeries, 
    XAxis, 
    YAxis, 
    VerticalGridLines, 
    HorizontalGridLines 
} from 'react-vis';

import 'react-vis/dist/style.css';

const getDate = row => moment(row.hour).valueOf();
const getCount = row => row.count;

const getDateTickFormat = value => moment(value).format('MM/DD/YY ha');
const getCountTickFormat = value => value.toString();

// for now
const getX = getDate;
const getY = getCount;

const xTickFormat = getDateTickFormat;
const yTickFormat = getCountTickFormat;

const LineChart = getCardWrapper(withParentSize((props) => (
    <XYPlot 
        width={props.parentWidth} 
        height={Math.max(200, props.parentHeight)} 
        getX={getX} 
        getY={getY}
        yDomain={[0, props.data.map(row => row.get('count')).max()]}
        >
        <VerticalGridLines style={{ stroke: 'rgb(230, 230, 230)' }} />
        <HorizontalGridLines style={{ stroke: 'rgb(230, 230, 230)' }} />
        <XAxis tickFormat={xTickFormat} tickTotal={7} />
        <YAxis tickFormat={yTickFormat} />
        <LineMarkSeries 
            data={props.data.toJS()} 
            strokeWidth={2} 
            lineStyle={{ fill: "none" }}

            />
    </XYPlot>
)))

export default LineChart;