SELECT query_train.question, query_train.answer, query_train_param.param 
FROM query_train
LEFT JOIN query_train_param ON query_train.query_train_group_id = query_train_param.query_train_group_id;