-- H2와 Oracle이 공유하는 주문 테이블이다. 기본 키는 주문 한 건을 찾는 기준이다.
CREATE TABLE orders (
    order_id NUMBER(19) PRIMARY KEY,
    customer_name VARCHAR2(80) NOT NULL,
    product_name VARCHAR2(120) NOT NULL,
    -- 수량, 금액, 상태의 허용 범위를 DB 제약조건으로 검사한다.
    quantity NUMBER(9) NOT NULL CHECK (quantity > 0),
    total_amount NUMBER(19) NOT NULL CHECK (total_amount >= 0),
    status VARCHAR2(12) NOT NULL CHECK (status IN ('PENDING', 'DONE', 'CANCELLED')),
    -- 초 단위로 저장하는 주문 일시다. 시간대는 저장하지 않는다.
    ordered_at TIMESTAMP(0) NOT NULL
);
