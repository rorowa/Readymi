package io.readymi.order;

// API가 받는 주문 상태 값이다. 이름은 DB의 STATUS 제약조건 및 React의 필터 값과 일치한다.
public enum OrderStatus {
    PENDING,
    DONE,
    CANCELLED
}
