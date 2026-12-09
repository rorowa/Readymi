package io.readymi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// 이 클래스의 패키지(io.readymi)와 하위 패키지에서 Controller, Service 같은 구성 요소를 찾는다.
@SpringBootApplication
public class OrdersApplication {

    public static void main(String[] args) {
        // Spring 설정을 읽고, 내장 웹 서버를 시작해 HTTP 요청을 받는다.
        SpringApplication.run(OrdersApplication.class, args);
    }
}
