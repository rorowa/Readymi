package io.readymi.order;

import java.util.List;
import java.util.Optional;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

// MyBatis가 이 인터페이스를 구현한다. OrderMapper.xml의 namespace는 이 인터페이스의 전체 이름과 같다.
@Mapper
public interface OrderMapper {

    // 메서드 이름은 XML의 select id와, @Param 이름은 XML의 #{status}와 연결된다.
    List<OrderDto> selectOrders(@Param("status") OrderStatus status);

    // #{id}로 주문 번호를 바인딩한다. 결과가 없으면 빈 Optional을 반환한다.
    Optional<OrderDto> selectOrder(@Param("id") long id);
}
