package io.readymi.order;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

// 주문 HTTP 요청의 진입점이다. 반환한 객체는 Spring MVC가 JSON으로 변환한다.
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    // Spring이 관리하는 OrderService를 생성자로 받아 사용한다. URL에서 조회 로직을 추적할 때 다음으로 열 파일이다.
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // 예: GET /api/orders?status=DONE. 상태를 생략하면 null을 넘기고, 열거형에 없는 값은 Spring MVC가 400으로 처리한다.
    @GetMapping
    public List<OrderDto> getOrders(@RequestParam(required = false) OrderStatus status) {
        return orderService.getOrders(status);
    }

    // 예: GET /api/orders/1001. 경로의 1001을 long으로 변환해 Service에 넘긴다.
    @GetMapping("/{id}")
    public OrderDto getOrder(@PathVariable long id) {
        return orderService.getOrder(id);
    }
}
