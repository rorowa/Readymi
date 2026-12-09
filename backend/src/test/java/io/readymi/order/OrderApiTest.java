package io.readymi.order;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

// Spring 애플리케이션을 로드한다. MockMvc로 포트를 열지 않고 HTTP 요청 처리를 검사하며, local 프로필의 H2까지 연결한다.
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("local")
class OrderApiTest {

    @Autowired
    private MockMvc mvc;

    @Test
    // 상태를 생략하면 전체 샘플 6건이 나오고, 가장 최근 주문이 첫 행인지 확인한다.
    void listsAllOrdersNewestFirst() throws Exception {
        mvc.perform(get("/api/orders"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(6))
                .andExpect(jsonPath("$[0].id").value(1006));
    }

    @Test
    // DONE이 쿼리 문자열에서 SQL로 전달되어 완료 주문 3건만 나오는지 확인한다.
    void filtersUsingStatusQueryParameter() throws Exception {
        mvc.perform(get("/api/orders").param("status", "DONE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].status").value("DONE"))
                .andExpect(jsonPath("$[1].status").value("DONE"))
                .andExpect(jsonPath("$[2].status").value("DONE"));
    }

    @Test
    // 경로의 주문 번호로 한 건을 조회하고, DB 값이 JSON 필드에 매핑되는지 확인한다.
    void loadsOrderById() throws Exception {
        mvc.perform(get("/api/orders/1001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.productName").value("USB-C 허브"))
                .andExpect(jsonPath("$.quantity").value(1))
                .andExpect(jsonPath("$.totalAmount").value(39000))
                .andExpect(jsonPath("$.orderedAt").value("2026-12-08T09:15:00"));
    }

    @Test
    // 정의되지 않은 상태가 Controller 메서드 호출 전에 입력 변환에서 거부되는지 확인한다.
    void rejectsUnknownStatus() throws Exception {
        mvc.perform(get("/api/orders").param("status", "UNKNOWN"))
                .andExpect(status().isBadRequest());
    }

    @Test
    // 유효한 숫자 ID로 요청했더라도 그 주문이 없으면 404인지 확인한다.
    void returnsNotFoundForMissingOrder() throws Exception {
        mvc.perform(get("/api/orders/9999"))
                .andExpect(status().isNotFound());
    }
}
