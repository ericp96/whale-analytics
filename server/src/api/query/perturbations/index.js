const { 
    lastWeekTimeseries, 
    yesterdayTimeseries, 
    lastWeekAggregate, 
    yesterdayAggregate,
    todayTimeseries,
    todayAggregate
} = require('./timeseries');

const { defaultQuery } = require('./default');

const middleware = (...fns) => (query, text) => 
    fns.reduce((queries, fn) => fn(queries, query, text), [{ query, text }])

// by device
// by referrer category
// by location?

const perturbQuery = middleware(
    defaultQuery,
    todayAggregate,
    todayTimeseries,
    yesterdayAggregate,
    yesterdayTimeseries,
    lastWeekAggregate,
    lastWeekTimeseries
);

module.exports = {
    perturbQuery
};