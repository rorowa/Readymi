# 빌드 단계에서 JDK와 Maven으로 Spring Boot JAR을 만든다.
FROM maven:3.9.11-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src/ src/
# 이미지 빌드에서는 패키징만 한다. 테스트는 Maven verify 또는 GitLab CI에서 수행한다.
RUN mvn -B -ntp package -DskipTests

# 실행 단계에는 JRE와 빌드한 JAR을 둔다.
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/readymi-orders.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
