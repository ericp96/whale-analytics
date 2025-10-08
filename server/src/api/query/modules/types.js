const { parse } = require('pg-query-parser');

const { and } = require('../../../functional');

const CHART_TYPE = {
    LINE_CHART: 'lineChart',
    PIE_CHART: 'pieChart',
    STAT: 'stat',
    GRID: 'grid',
}

const hasTwoArguments = (parsedQuery, query, text) => parsedQuery.query[0].SelectStmt.targetList.length == 2;
const hasGroupBy = (parsedQuery, query, text) => parsedQuery.query[0].SelectStmt.groupClause && parsedQuery.query[0].SelectStmt.groupClause.length;
const hasSingleGroupBy = (parsedQuery, query, text) => parsedQuery.query[0].SelectStmt.groupClause.length == 1;
const hasTimeSeriesGroupBy = (parsedQuery, query, text) => parsedQuery.query[0].SelectStmt.groupClause.some(groupBy =>
    groupBy.ColumnRef.fields.some(v => v.String.str === 'hour'));


const isLineChart = and(hasTwoArguments, hasGroupBy, hasSingleGroupBy, hasTimeSeriesGroupBy);

const CHART_TYPE_MAP = {
    [CHART_TYPE.LINE_CHART]: isLineChart
}

function getChartTypes(query, text) {
    const parsedQuery = parse(query);

    const types = Object.keys(CHART_TYPE_MAP)
        .filter(key => CHART_TYPE_MAP[key](parsedQuery, query, text));

    return types.length ? types : [CHART_TYPE.GRID];
}

module.exports = {
    CHART_TYPE,
    getChartTypes
};