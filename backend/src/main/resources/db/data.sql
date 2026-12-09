-- 상태 필터를 확인할 샘플 6건이다. 완료 3건, 처리 대기 2건, 취소 1건으로 구성한다.
INSERT INTO orders VALUES (1001, 'Studio Nine', 'USB-C 허브', 1, 39000, 'DONE', TIMESTAMP '2026-12-08 09:15:00');
INSERT INTO orders VALUES (1002, 'Paperworks', '노트북 거치대', 2, 64000, 'CANCELLED', TIMESTAMP '2026-12-08 10:32:00');
INSERT INTO orders VALUES (1003, 'Orbit Lab', '무선 키보드', 1, 89000, 'DONE', TIMESTAMP '2026-12-08 12:08:00');
INSERT INTO orders VALUES (1004, 'Mono Studio', '모니터 암', 1, 79000, 'DONE', TIMESTAMP '2026-12-08 14:45:00');
INSERT INTO orders VALUES (1005, 'Daylight Co.', '데스크 매트', 3, 54000, 'PENDING', TIMESTAMP '2026-12-09 09:20:00');
INSERT INTO orders VALUES (1006, 'North Office', '무선 마우스', 2, 58000, 'PENDING', TIMESTAMP '2026-12-09 10:05:00');
-- 샘플 행 삽입을 확정한다.
COMMIT;
