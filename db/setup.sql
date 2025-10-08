-- Table: public.data
CREATE EXTENSION IF NOT EXISTS citext WITH SCHEMA public;
CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA public;


-- DROP TABLE public.data;

CREATE TABLE IF NOT EXISTS public.data
(
    "timestamp" timestamp without time zone NOT NULL,
    "siteId" uuid NOT NULL,
    "userId" uuid NOT NULL,
    "sessionId" uuid NOT NULL,
    "hitId" uuid NOT NULL,
    id uuid NOT NULL,
    type character varying(255) COLLATE pg_catalog."default" NOT NULL,
    -- value character varying(255) COLLATE pg_catalog."default",
    value citext COLLATE pg_catalog."default",
    "initiatorId" uuid,
    "initiatorType" character varying(255) COLLATE pg_catalog."default",
    CONSTRAINT data_pkey PRIMARY KEY (id, type)
)
WITH (
    OIDS = FALSE
)
TABLESPACE pg_default;




-- Table: public.run_query_log
CREATE TABLE IF NOT EXISTS public.run_query_log
(
    id SERIAL PRIMARY KEY,
    userId character varying(255),
    query character varying(511) NOT NULL,
    text citext COLLATE pg_catalog."default",
    valid boolean DEFAULT TRUE,
    ts timestamp without time zone NOT NULL DEFAULT now()
)
WITH (
    OIDS = FALSE
);





-- Table: public.query_train_group
CREATE TABLE public.query_train_group
(
    id SERIAL PRIMARY KEY,
    name citext COLLATE pg_catalog."default" NOT NULL
)
WITH (
    OIDS = FALSE
)
TABLESPACE pg_default;





-- Table: public.query_train
CREATE TABLE public.query_train
(
    id SERIAL PRIMARY KEY,
    question character varying(511) COLLATE pg_catalog."default" NOT NULL,
    answer character varying(511) COLLATE pg_catalog."default" NOT NULL,
    query_train_group_id integer NOT NULL
)
WITH (
    OIDS = FALSE
)
TABLESPACE pg_default;





-- Table: public.query_train_param
CREATE TABLE public.query_train_param
(
    id SERIAL PRIMARY KEY,
    query_train_group_id integer NOT NULL references public.query_train_group(id),
    param citext COLLATE pg_catalog."default"
)
WITH (
    OIDS = FALSE
)
TABLESPACE pg_default;
