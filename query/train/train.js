const TIMESTAMP_START = '${TIMESTAMP_START}';
const TIMESTAMP_END = '${TIMESTAMP_END}';

const getNestedConversionRate = (joinLogic) =>
    `SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND ${joinLogic}) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE ${joinLogic})) as conv_rate`

const CONVERSION_RATE = 
    `SELECT (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data`
const CONVERSION_RATE_TS =
    `SELECT hour, (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data GROUP BY hour`

const getCountQuery = (type) => `SELECT COUNT(*) FROM data WHERE type='${type}'`;
const getCountEntry = (type, question) => ({ question, answer: getCountQuery(type) });


const getValueCountQuery = (type, value) => `SELECT COUNT(*) FROM data WHERE type='${type}' AND value='${value}'`;
const getValueEntry = (type, value, question) => ({  question: question || value,  answer: getValueCountQuery(type, value)  });

const getSumQuery = (type) => `SELECT SUM(value) FROM data WHERE type='${type}'`;
const getSumEntry = (type, question) => ({ question, answer: getSumQuery(type) });

const getAvgQuery = type => `SELECT AVG(value) FROM data WHERE type='${type}'`
const getAvgEntry = (type, question) => ({ question, answer: getAvgQuery(type) });

const getTopNQuery = type => `SELECT value, COUNT(*) FROM data WHERE type='${type}' GROUP BY value ORDER BY COUNT(*)`;

const trainData = [
    // {
    //     question: "what percentage of my users interacted with my add to cart button?",
    // },
    // page specific insights
    // only interest in checkout
    // 
    // { question: "what percentage of my users interact with my add to cart button?" },
    // { question: "add to cart clicks as a percentage." },
    // { question: "button with highest clicks." },
    // { question: "top errors on the product page." },
    // { question: "how many times did the getItemDetail api request fail?" },
    // { question: "frustrated users." },
    // { question: "what are the top exit pages on my site?" },
    // { question: "average page engagement." },
    // { question: "avg page time." },
    // { question: "average page time to first interaction." },
    // { question: "First element clicked when landing on page." },
    { 
        question: "what are my top errors?", 
        answer: `SELECT value, COUNT(*) FROM data WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC`
    },
    { 
        question: "Top 404 error pages?", 
        answer: `SELECT value, COUNT(*) FROM data WHERE type='HIT_URL' AND hit_id IN (SELECT hit_id FROM data WHERE type='404_ERROR') DESC GROUP BY value ORDER BY COUNT(*)`
    },
    { 
        question: "Top pages over the last week?", 
        answer: `SELECT hour, value, COUNT(*) FROM data WHERE type='HIT_URL' AND ts BETWEEN ${TIMESTAMP_START} AND ${TIMESTAMP_START} GROUP BY value ORDER BY COUNT(*) DESC`
    },
    { 
        question: "Where are my users coming from?", 
        answer: getTopNQuery('REFERRER_DOMAIN')
    },
    {
        question: "Top Referrers",
        answer: getTopNQuery('REFERRER_DOMAIN')
    },
    {
        question: "Clicked add to cart.",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'`
    },
    {
        question: "Who clicked add to cart?",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'`
    },
    {
        question: "Add to cart clicks.",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'`
    },
    {
        question: "How many people clicked add to cart?",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'`
    },
    {
        question: "Clicked buy now.",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='buy now'`
    },
    {
        question: "Who clicked buy now?",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='buy now'`
    },
    {
        question: "buy now clicks.",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='buy now'`
    },
    {
        question: "How many people clicked buy now?",
        answer: `SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='buy now'`
    },
    { 
        question: "What is my conversion rate for users having a 404 error?", 
        answer: `SELECT ${getNestedConversionRate('d.session_id = data.session_id')} FROM data as d WHERE type='404_ERROR'`
    },
    { 
        question: "Conversion rate for 404 errors?", 
        answer: `SELECT ${getNestedConversionRate('d.session_id = data.session_id')} FROM data as d WHERE type='404_ERROR'`
    },
    { 
        question: "Conversion rate?", 
        answer: CONVERSION_RATE
    },
    { 
        question: "Conversion rate over the last week?", 
        answer: CONVERSION_RATE
    },
    { 
        question: "What percent of visitors are converting?", 
        answer: CONVERSION_RATE
    },
    { 
        question: "What percent of sessions convert?", 
        answer: CONVERSION_RATE
    },
    { 
        question: "Are desktop users converting more than mobile users?", 
        answer: `SELECT value, (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.session_id = data.session_id) FROM data as d WHERE type='DEVICE' AND value IN ('Desktop', 'Mobile') GROUP BY value`
    },
    { 
        question: "Is mobile or desktop generating more revenue?", 
        answer: `SELECT value, (SELECT SUM(value) FROM data as d WHERE type='CONVERSION' AND d.session_id = data.session_id) FROM data as d WHERE type='DEVICE' AND value IN ('Desktop', 'Mobile') GROUP BY value`
    },
    { 
        question: "Which product category has the highest conversion rate?", 
        answer: `SELECT value, ${getNestedConversionRate('data.session_id = d.id')} FROM data as d WHERE type='PRODUCT_CATEGORY' GROUP BY value ORDER BY conv_rate DESC`
    },
    { 
        question: "Is the conversion rate going up or down?", 
        answer: CONVERSION_RATE_TS
    },
    { 
        question: "Which errors are impacting conversion the most?", 
        answer: `SELECT value, COUNT(*), ${getNestedConversionRate('data.session_id = d.id')} FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv_rate ASC`
    },
    { 
        question: "What is the average value of a sale?", 
        answer: `SELECT avg(value) FROM data WHERE type='CONVERSION'`
    },

    {
        question: "average conversion",
        answer: `SELECT avg(value) FROM data WHERE type='CONVERSION'`
    },
    { 
        question: "How much revenue did the site generate last week?", 
        answer: `SELECT SUM(value) FROM data WHERE type='CONVERSION' AND ts BETWEEN ${TIMESTAMP_START} AND ${TIMESTAMP_START}`
    },
    { 
        question: "Is revenue trending up or down?", 
        answer: `SELECT hour, SUM(value) FROM data WHERE type='CONVERSION' GROUP BY hour`
    },
    { 
        question: "What is my conversion rate for users who experienced this error?", 
        answer: `SELECT ${getNestedConversionRate('data.session_id = d.id')} FROM data as d WHERE type='ERROR'`
    },
    { 
        question: "What is my conversion rate for users having this error?", 
        answer: `SELECT ${getNestedConversionRate('data.session_id = d.id')} FROM data as d WHERE type='ERROR'`
    },
    { 
        question: "Which errors are impacting revenue the most?", 
        answer: `SELECT value, COUNT(*), COUNT(SELECT SUM(value) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) AS conv FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv ASC`
    },
    { 
        question: "What are my top errors in terms of revenue impact?", 
        answer: `SELECT value, COUNT(*), COUNT(SELECT SUM(value) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) AS conv FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv ASC`
    },
    { 
        question: "Which errors are impacting sales the most?", 
        answer: `SELECT value, COUNT(*), COUNT(SELECT SUM(value) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) AS conv FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv ASC`
    },
    { 
        question: "What are the top errors for desktop users?", 
        answer: `SELECT value, COUNT(*) FROM data WHERE type='ERROR' AND user_id IN (SELECT user_id FROM data WHERE type='DEVICE' AND value='Desktop') GROUP BY value ORDER BY COUNT(*) DESC`
    },
    {
        question: "How many users experienced this error?",
        answer: `SELECT value, COUNT(*) FROM data WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*)`
    },
    {
        question: "Users experienced error?",
        answer: `SELECT value, COUNT(*) FROM data WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*)`
    },
    {
        question: "Users experienced 404 Error?",
        answer: `SELECT value, COUNT(*) FROM data WHERE type='404_ERROR' GROUP BY value ORDER BY COUNT(*)`
    },
    {
        question: "Are users coming back?",
        answer: `SELECT user_id, COUNT(*) FROM data WHERE type='SESSION_START' GROUP BY user_id HAVING COUNT(*) > 1`
    },
    { 
        question: "Are errors trending up or down?", 
        answer: `SELECT hour, COUNT(*) FROM data WHERE type='ERROR' GROUP BY hour ORDER BY COUNT(*) DESC`
    },
    { 
        question: "Which pages have the most errors?", 
        answer: `SELECT value, COUNT(*) FROM data WHERE type='HIT_URL' AND hit_id IN (SELECT hit_id FROM data WHERE type='ERROR') GROUP BY value ORDER BY COUNT(*) DESC`
    },
    { 
        question: "What are the top errors on the login page?", 
        answer: `SELECT value, COUNT(*) FROM data WHERE type='ERROR' AND hit_id IN (SELECT hit_id FROM data WHERE type='HIT_URL' AND value='login') GROUP BY value ORDER BY COUNT(*) DESC`
    },
    { 
        question: "What are my top errors during checkout?", 
        answer: `SELECT value, COUNT(*) FROM data WHERE type='ERROR' AND hit_id IN (SELECT hit_id FROM data WHERE type='HIT_URL' AND value='checkout') GROUP BY value ORDER BY COUNT(*) DESC`
    },
    getValueEntry('DEVICE', 'Mobile'),
    getValueEntry('DEVICE', 'Desktop'),
    getValueEntry('DEVICE', 'Tablet'),
    getValueEntry('OS', 'Android'),
    getValueEntry('OS', 'OSX'),
    getValueEntry('OS', 'OSX', 'Mac'),
    getValueEntry('OS', 'iOS'),
    getValueEntry('OS', 'iOS', 'iPhone'),
    getValueEntry('OS', 'Windows'),
    
    getValueEntry('REFERRER', 'Google'),
    getValueEntry('REFERRER', 'Facebook'),
    getValueEntry('REFERRER', 'Facebook', 'How many users found us on Facebook'),
    getValueEntry('REFERRER', 'Twitter'),
    getValueEntry('REFERRER', 'Bing'),

    {
        question: 'Social Media',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Facebook', 'LinkedIn', 'Twitter')`,
    },
    {
        question: 'How many users came to the site through social media',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Facebook', 'LinkedIn', 'Twitter')`,
    },
    {
        question: 'social media referrals',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Facebook', 'LinkedIn', 'Twitter')`,
    },
    {
        question: 'How many users came to the site through search',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo')`,
    },
    {
        question: 'search referrals',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo')`,
    },
    {
        question: 'direct traffic',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IS NULL`,
    },
    {
        question: 'How many users entered the site through search',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo')`,
    },
    {
        question: 'How many users found the site through search',
        answer: `SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo')`,
    },
    {
        question: "top landing page",
        answer: `SELECT value, COUNT(*) FROM data WHERE type='HIT_URL' AND hit_id IN (SELECT hit_id FROM data WHERE type='SESSION_START') GROUP BY value ORDER BY COUNT(*) DESC`
    },
    {
        question: "top clicked element on landing page",
        answer: `SELECT value, COUNT(*) FROM data WHERE type='CLICK_TEXT' AND hit_id IN (SELECT hit_id FROM data WHERE type='SESSION_START') GROUP BY value ORDER BY COUNT(*) DESC`
    },

    getCountEntry('404_ERROR', '404 Page'),
    getSumEntry('CONVERSION', 'Revenue'),
    getCountEntry('SESSION_START', 'Visitors'),
    getCountEntry('SESSION_START', 'Users'),
    getCountEntry('CONVERSION', 'Purchases'),


]
// placing a period at the end seems to have helped accuracy
// since . is used as a delimiter
.map(({ question, answer }) => ({ question: question.endsWith('?') ? question : question + '.', answer}))
.map(({ question, answer}) => ({ question, answer: answer + '.' }))