# Readymi 주문 조회 실습

[학습 로드맵](docs/01_로드맵_운영개념.md)의 주문 조회 예제를 구현한 토이 프로젝트입니다. 테스트 주문 6건으로 목록, 상태 필터, 상세 조회를 실습합니다.

```mermaid
flowchart LR
    R[React 화면] --> N[Nginx]
    N --> C[Spring Boot Controller]
    C --> S[Service]
    S --> M[MyBatis Mapper XML]
    M --> O[Oracle]
```

## Docker로 실행

Docker Desktop을 실행한 뒤 저장소 루트에서 실행합니다.

```powershell
docker compose up --build --wait
```

브라우저에서 [http://localhost:8088](http://localhost:8088)을 엽니다. 첫 실행은 이미지 다운로드와 Oracle 초기화가 끝날 때까지 기다립니다. Oracle은 첫 실행에 주문 샘플을 적재하고, 이후에는 Docker 볼륨에 있는 데이터를 사용합니다.

```powershell
docker compose ps
docker compose logs --tail 50 web api db
docker compose down
```

## Docker 없이 실행

JDK 21, Maven, Node.js 24가 필요합니다. 첫 번째 터미널에서 Spring Boot를 실행합니다. 기본 `local` 프로필이 H2 메모리 DB를 초기화하고 MyBatis SQL 로그를 출력합니다.

```powershell
mvn -f backend/pom.xml spring-boot:run
```

두 번째 터미널에서 React 개발 서버를 시작하고 [http://localhost:5173](http://localhost:5173)을 엽니다. Vite가 `/api/` 요청을 Spring Boot의 8080 포트로 전달합니다.

```powershell
npm --prefix frontend ci
npm --prefix frontend run dev
```

8080 포트를 이미 사용 중이면 첫 번째 터미널에서 `mvn -f backend/pom.xml spring-boot:run "-Dspring-boot.run.arguments=--server.port=18080"`으로 실행한 뒤, 두 번째 터미널에서 `$env:READYMI_API_ORIGIN = 'http://127.0.0.1:18080'`을 설정하고 Vite를 시작합니다.

## 화면에서 SQL까지 추적하기

| 화면 동작 | HTTP 요청 |
| --- | --- |
| 전체 주문 보기 | `GET /api/orders` |
| 완료 상태 선택 | `GET /api/orders?status=DONE` |
| 주문 번호 #1001 클릭 | `GET /api/orders/1001` |

1. 브라우저 개발자 도구의 **Network** 탭을 열고 **완료**를 선택합니다. 응답에 주문 3건이 있는지 확인합니다.
2. [OrderController](backend/src/main/java/io/readymi/order/OrderController.java)의 `getOrders`에서 [OrderService](backend/src/main/java/io/readymi/order/OrderService.java)와 [OrderMapper](backend/src/main/java/io/readymi/order/OrderMapper.java)의 `selectOrders`를 따라갑니다.
3. [OrderMapper.xml](backend/src/main/resources/mapper/OrderMapper.xml)에서 같은 ID의 SQL을 찾습니다. 상태를 선택했을 때 `WHERE status = ?`가 붙는 부분을 확인합니다.
4. `local` 모드에서는 Spring Boot 로그의 `Preparing`, `Parameters`, `Total`을 봅니다. Docker에서는 `docker compose logs -f web api`로 프록시 응답과 애플리케이션 로그를 봅니다.

### 프로필과 로그 설정

| 파일 | 역할 |
| --- | --- |
| [application.yml](backend/src/main/resources/application.yml) | 공통 설정, 기본 프로필, 매퍼 XML 경로 |
| [application-local.yml](backend/src/main/resources/application-local.yml) | 메모리 DB와 MyBatis DEBUG 로그 |
| [application-oracle.yml](backend/src/main/resources/application-oracle.yml) | Compose의 환경 변수로 Oracle JDBC 접속 |
| [logback-spring.xml](backend/src/main/resources/logback-spring.xml) | Spring Boot 콘솔 로그 출력 설정 |

### API 중단과 복구 실습

Docker 실행 중에 `docker compose stop api`를 실행한 뒤 브라우저를 새로고침합니다. Network 탭에서 `/api/orders`의 상태 코드를 확인하고, `docker compose logs --tail 20 web`에서 같은 요청의 오류를 찾습니다. Nginx가 캐시에 남은 API 주소로 연결하다가 시간을 초과하면 504, 연결할 서버를 찾지 못하면 502가 표시될 수 있습니다. `docker compose start api`로 시작한 뒤 **다시 시도**를 눌러 목록과 200 응답이 돌아오는지 확인합니다.

## 테스트와 빌드

```powershell
mvn -f backend/pom.xml verify
npm --prefix frontend ci
npm --prefix frontend run build
```

[GitLab CI 설정](.gitlab-ci.yml)은 API 통합 테스트를 실행하고 JAR과 React 정적 파일을 빌드합니다.
