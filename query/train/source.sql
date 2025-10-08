SELECT value, COUNT(*) FROM data WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='HIT_URL' AND hit_id IN (SELECT hit_id FROM data WHERE type='404_ERROR') DESC GROUP BY value ORDER BY COUNT(*).
SELECT hour, value, COUNT(*) FROM data WHERE type='HIT_URL' AND ts BETWEEN ${TIMESTAMP_START} AND ${TIMESTAMP_START} GROUP BY value ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='REFERRER_DOMAIN' GROUP BY value ORDER BY COUNT(*).
SELECT value, COUNT(*) FROM data WHERE type='REFERRER_DOMAIN' GROUP BY value ORDER BY COUNT(*).
SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'.
SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'.
SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'.
SELECT COUNT(*) FROM data WHERE type='CLICK_TEXT' AND value='add to cart'.
SELECT SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND d.session_id = data.session_id) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE d.session_id = data.session_id)) as conv_rate FROM data as d WHERE type='404_ERROR'.
SELECT SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND d.session_id = data.session_id) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE d.session_id = data.session_id)) as conv_rate FROM data as d WHERE type='404_ERROR'.
SELECT (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data.
SELECT (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data.
SELECT (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data.
SELECT (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data.
SELECT value, (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.session_id = data.session_id) FROM data as d WHERE type='DEVICE' AND value IN ('Desktop', 'Mobile') GROUP BY value.
SELECT value, (SELECT SUM(value) FROM data as d WHERE type='CONVERSION' AND d.session_id = data.session_id) FROM data as d WHERE type='DEVICE' AND value IN ('Desktop', 'Mobile') GROUP BY value.
SELECT value, SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE data.session_id = d.id)) as conv_rate FROM data as d WHERE type='PRODUCT_CATEGORY' GROUP BY value ORDER BY conv_rate DESC.
SELECT hour, (SELECT COUNT(*) FROM data as d WHERE type='CONVERSION' AND d.user_id = data.user_id) / COUNT(DISTINCT user_id) FROM data GROUP BY hour.
SELECT value, COUNT(*), SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE data.session_id = d.id)) as conv_rate FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv_rate ASC.
SELECT avg(value) FROM data WHERE type='CONVERSION'.
SELECT avg(value) FROM data WHERE type='CONVERSION'.
SELECT SUM(value) FROM data WHERE type='CONVERSION' AND ts BETWEEN ${TIMESTAMP_START} AND ${TIMESTAMP_START}.
SELECT hour, SUM(value) FROM data WHERE type='CONVERSION' GROUP BY hour.
SELECT SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE data.session_id = d.id)) as conv_rate FROM data as d WHERE type='ERROR'.
SELECT SUM((SELECT COUNT(*) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) / (SELECT COUNT(DISTINCT user_id) FROM data WHERE data.session_id = d.id)) as conv_rate FROM data as d WHERE type='ERROR'.
SELECT value, COUNT(*), COUNT(SELECT SUM(value) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) AS conv FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv ASC.
SELECT value, COUNT(*), COUNT(SELECT SUM(value) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) AS conv FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv ASC.
SELECT value, COUNT(*), COUNT(SELECT SUM(value) FROM data WHERE type='CONVERSION' AND data.session_id = d.id) AS conv FROM data as d WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*) DESC, conv ASC.
SELECT value, COUNT(*) FROM data WHERE type='ERROR' AND user_id IN (SELECT user_id FROM data WHERE type='DEVICE' AND value='Desktop') GROUP BY value ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*).
SELECT value, COUNT(*) FROM data WHERE type='ERROR' GROUP BY value ORDER BY COUNT(*).
SELECT value, COUNT(*) FROM data WHERE type='404_ERROR' GROUP BY value ORDER BY COUNT(*).
SELECT user_id, COUNT(*) FROM data WHERE type='SESSION_START' GROUP BY user_id HAVING COUNT(*) > 1.
SELECT hour, COUNT(*) FROM data WHERE type='ERROR' GROUP BY hour ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='HIT_URL' AND hit_id IN (SELECT hit_id FROM data WHERE type='ERROR') GROUP BY value ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='ERROR' AND hit_id IN (SELECT hit_id FROM data WHERE type='HIT_URL' AND value='login') GROUP BY value ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='ERROR' AND hit_id IN (SELECT hit_id FROM data WHERE type='HIT_URL' AND value='checkout') GROUP BY value ORDER BY COUNT(*) DESC.
SELECT COUNT(*) FROM data WHERE type='DEVICE' AND value='Mobile'.
SELECT COUNT(*) FROM data WHERE type='DEVICE' AND value='Desktop'.
SELECT COUNT(*) FROM data WHERE type='DEVICE' AND value='Tablet'.
SELECT COUNT(*) FROM data WHERE type='OS' AND value='Android'.
SELECT COUNT(*) FROM data WHERE type='OS' AND value='OSX'.
SELECT COUNT(*) FROM data WHERE type='OS' AND value='OSX'.
SELECT COUNT(*) FROM data WHERE type='OS' AND value='iOS'.
SELECT COUNT(*) FROM data WHERE type='OS' AND value='iOS'.
SELECT COUNT(*) FROM data WHERE type='OS' AND value='Windows'.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value='Google'.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value='Facebook'.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value='Facebook'.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value='Twitter'.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value='Bing'.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Facebook', 'LinkedIn', 'Twitter').
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Facebook', 'LinkedIn', 'Twitter').
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Facebook', 'LinkedIn', 'Twitter').
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo').
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo').
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IS NULL.
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo').
SELECT COUNT(*) FROM data WHERE type='REFERRER' AND value IN ('Google', 'Bing', 'DuckDuckGo').
SELECT value, COUNT(*) FROM data WHERE type='HIT_URL' AND hit_id IN (SELECT hit_id FROM data WHERE type='SESSION_START') GROUP BY value ORDER BY COUNT(*) DESC.
SELECT value, COUNT(*) FROM data WHERE type='CLICK_TEXT' AND hit_id IN (SELECT hit_id FROM data WHERE type='SESSION_START') GROUP BY value ORDER BY COUNT(*) DESC.
SELECT COUNT(*) FROM data WHERE type='404_ERROR'.
SELECT SUM(value) FROM data WHERE type='CONVERSION'.
SELECT COUNT(*) FROM data WHERE type='SESSION_START'.
SELECT COUNT(*) FROM data WHERE type='SESSION_START'.
SELECT COUNT(*) FROM data WHERE type='CONVERSION'.