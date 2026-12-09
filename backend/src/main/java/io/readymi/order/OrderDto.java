package io.readymi.order;

import java.time.LocalDateTime;

// 조회 결과와 API 응답에 쓰이는 데이터다. OrderMapper.xml의 resultMap이 DB 열을 이 레코드 생성자에 연결한다.
public record OrderDto(
        long id,
        String customerName,
        String productName,
        int quantity,
        long totalAmount,
        OrderStatus status,
        // DB의 TIMESTAMP에서 읽은 주문 일시다. LocalDateTime은 시간대 정보를 담지 않는다.
        LocalDateTime orderedAt
) {
}
