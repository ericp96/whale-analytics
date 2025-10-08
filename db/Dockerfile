FROM postgres:10

EXPOSE 5432

ADD ./setup.sql /docker-entrypoint-initdb.d/init-schema.sql
