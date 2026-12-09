-- 초기화 중 파일 또는 SQL 오류가 발생하면 SQL*Plus를 종료한다.
WHENEVER OSERROR EXIT FAILURE
WHENEVER SQLERROR EXIT SQL.SQLCODE

-- 앱이 접속하는 플러거블 DB와 스키마로 전환한 뒤 주문 테이블을 만든다.
ALTER SESSION SET CONTAINER = FREEPDB1;
ALTER SESSION SET CURRENT_SCHEMA = READYMI;

-- Compose가 읽기 전용으로 연결한 공통 SQL을 테이블 생성, 샘플 적재 순서로 실행한다.
@/opt/readymi/db/schema.sql
@/opt/readymi/db/data.sql
