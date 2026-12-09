package io.readymi.order;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

// Controller의 HTTP 입력과 Mapper의 DB 조회를 연결한다.
@Service
public class OrderService {

    private final OrderMapper orderMapper;

    public OrderService(OrderMapper orderMapper) {
        this.orderMapper = orderMapper;
    }

    // 상태 값은 Mapper에 그대로 넘긴다. 상태에 따라 WHERE 절을 붙이는 코드는 OrderMapper.xml에 있다.
    public List<OrderDto> getOrders(OrderStatus status) {
        return orderMapper.selectOrders(status);
    }

    // Mapper가 주문을 찾지 못하면 404로 응답하도록 Spring에 예외를 전달한다.
    public OrderDto getOrder(long id) {
        return orderMapper.selectOrder(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));
    }
}
