const { parse } = require('pg-query-parser');
const moment = require('moment');

const addQueryIfParseable = require('../modules/addQueryIfParseable');

const { CHART_TYPE } = require('../modules/types');

const UTC_MINUTE_OFFSET = process.env.UTC_OFFSET;

const TIMESERIES_CHART_TYPES = [CHART_TYPE.LINE_CHART, CHART_TYPE.GRID];
const METRIC_CHART_TYPES = [CHART_TYPE.STAT];

const DEFAULT_OPTIONS = {
    xAxis: 'date',
    // xAxisRange: [1,2]
};

const SELECT_HOUR = {
    "ResTarget": {
        "name": "hour",
        "val": {
            "FuncCall": {
                "funcname": [{ "String": { "str": "date_trunc" }}],
                "args": [
                    { "A_Const": { "val": { "String": { "str": "hour" } }, "location": 18 } }, 
                    { "ColumnRef": { "fields": [{ "String": { "str": "timestamp" }}], "location": 26 }}
                ],
                "location": 7
            }
        },
        "location": 7
    }
};

const DIMENSION_HOUR = { "ColumnRef": { "fields": [{ "String": { "str": "hour" } }], "location": 74 } };

const getTimeFilter = (startTs, stopTs) => ({ 
    "A_Expr": { 
        "kind": 10, 
        "name": [{ "String": { "str": "BETWEEN" } }], 
        "lexpr": { 
            "ColumnRef": { 
                "fields": [{ "String": { "str": "timestamp" } }], 
                "location": 71 
            } 
        }, 
        "rexpr": [
            { "A_Const": { "val": { "Integer": { "ival": startTs } }, "location": 90 } }, 
            { "A_Const": { "val": { "Integer": { "ival": stopTs } }, "location": 99 } }
        ], 
        "location": 82 
    } 
});

function addHourToQuery(parsedQuery) {
    parsedQuery.query[0].SelectStmt.targetList.unshift(SELECT_HOUR);

    const groupClause = parsedQuery.query[0].SelectStmt.groupClause || [];

    parsedQuery.query[0].SelectStmt.groupClause = [
        ...groupClause,
        DIMENSION_HOUR
    ];
}

// mutates the object :-(, but seems to work better with the pg-query-parser
function addFilterToQuery(parsedQuery, timeFilter) {
    const currentWhereClause = parsedQuery.query[0].SelectStmt.whereClause || {};
    const currentArgs = (currentWhereClause.BoolExpr || {}).args || [];

    return parsedQuery.query[0].SelectStmt.whereClause = {
        ...currentWhereClause,
        BoolExpr: {
            ...(currentWhereClause.BoolExpr || {}),
            args: [
                ...currentArgs,
                timeFilter
            ]
        }
    };
}

function getLastWeekTimeFilter() {
    return getTimeFilter(
        `to_timestamp(${moment().add(UTC_MINUTE_OFFSET, 'minute').subtract(7, 'day').startOf('day').unix()})`,
        `to_timestamp(${moment().add(UTC_MINUTE_OFFSET, 'minute').endOf('day').unix()})`
    );
}

function getYesterdayTimeFilter() {
    return getTimeFilter(
        `to_timestamp(${moment().add(UTC_MINUTE_OFFSET, 'minute').subtract(1, 'day').startOf('day').unix()})`,
        `to_timestamp(${moment().add(UTC_MINUTE_OFFSET, 'minute').subtract(1, 'day').endOf('day').unix()})`
    );
}

function getTodayTimeFilter() {
    return getTimeFilter(
        `to_timestamp(${moment().add(UTC_MINUTE_OFFSET, 'minute').startOf('day').unix()})`,
        `to_timestamp(${moment().add(UTC_MINUTE_OFFSET, 'minute').endOf('day').unix()})`
    );
}

function getLastWeekTimeOptions() {
    return {
        ...DEFAULT_OPTIONS,
        xRange: [
            moment().add(UTC_MINUTE_OFFSET, 'minute').subtract(7, 'day').startOf('day').unix(),
            moment().add(UTC_MINUTE_OFFSET, 'minute').endOf('day').unix()
        ]
    }
}

function getYesterdayTimeOptions() {
    return {
        ...DEFAULT_OPTIONS,
        xRange: [
            moment().add(UTC_MINUTE_OFFSET, 'minute').subtract(1, 'day').startOf('day').unix(),
            moment().add(UTC_MINUTE_OFFSET, 'minute').subtract(1, 'day').endOf('day').unix()
        ]
    }
}

function getTodayTimeOptions() {
    return {
        ...DEFAULT_OPTIONS,
        xRange: [
            moment().add(UTC_MINUTE_OFFSET, 'minute').startOf('day').unix(),
            moment().add(UTC_MINUTE_OFFSET, 'minute').endOf('day').unix()
        ]
    }
}

function lastWeekAggregate(queries, query, text) {
    const parsedQuery = parse(query);
    const lastWeekClause = getLastWeekTimeFilter();

    addFilterToQuery(parsedQuery, lastWeekClause);
    return addQueryIfParseable(queries, parsedQuery.query, 'Last week: ' + text, METRIC_CHART_TYPES)
}

function lastWeekTimeseries(queries, query, text) {
    const parsedQuery = parse(query);
    const lastWeekClause = getLastWeekTimeFilter();

    addHourToQuery(parsedQuery);
    addFilterToQuery(parsedQuery, lastWeekClause);

    return addQueryIfParseable(queries, parsedQuery.query, 'Last week: ' + text + ' over time', TIMESERIES_CHART_TYPES, getLastWeekTimeOptions())
}

function yesterdayTimeseries(queries, query, text) {
    const parsedQuery = parse(query);
    const yesterdayWhereClause = getYesterdayTimeFilter();

    addHourToQuery(parsedQuery);
    addFilterToQuery(parsedQuery, yesterdayWhereClause);

    return addQueryIfParseable(queries, parsedQuery.query, 'Yesterday: ' + text + ' over time', TIMESERIES_CHART_TYPES, getYesterdayTimeOptions());
}

function yesterdayAggregate(queries, query, text) {
    const parsedQuery = parse(query);
    const yesterdayWhereClause = getYesterdayTimeFilter();

    addFilterToQuery(parsedQuery, yesterdayWhereClause);
    return addQueryIfParseable(queries, parsedQuery.query, 'Yesterday: ' + text, METRIC_CHART_TYPES)
}

function todayTimeseries(queries, query, text) {
    const parsedQuery = parse(query);
    const todayWhereClause = getTodayTimeFilter();

    addHourToQuery(parsedQuery);
    addFilterToQuery(parsedQuery, todayWhereClause);

    return addQueryIfParseable(queries, parsedQuery.query, 'Today: ' + text + ' over time', TIMESERIES_CHART_TYPES, getTodayTimeOptions());
}

function todayAggregate(queries, query, text) {
    const parsedQuery = parse(query);
    const todayClause = getTodayTimeFilter();

    addFilterToQuery(parsedQuery, todayClause);
    return addQueryIfParseable(queries, parsedQuery.query, 'Today: ' + text, METRIC_CHART_TYPES)
}

module.exports = {
    lastWeekAggregate,
    lastWeekTimeseries,
    yesterdayTimeseries,
    yesterdayAggregate,
    todayTimeseries,
    todayAggregate
};