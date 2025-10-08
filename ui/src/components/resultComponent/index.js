import React from 'react';

import { RESULT_TYPE } from 'constants/results';

import Grid from 'components/grid/Grid.react';
import LineChart from 'components/chart/LineChart.react';
import Stat from 'components/stat/Stat.react';

const COMPONENT_TYPE_MAP = {
    [RESULT_TYPE.GRID]: Grid,
    [RESULT_TYPE.LINE_CHART]: LineChart,
    [RESULT_TYPE.STAT]: Stat
};

export default function getComponentForType(type) {
    return COMPONENT_TYPE_MAP[type] || Grid;
}