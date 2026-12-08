# 02 — Git 기본 명령 정리

| 단계 | 명령 | 용어 정리 | 일어나는 일 | 저장 위치 | 인터넷 | 되돌리기 |
|:---:|---|---|---|---|---|---|
| 1 | `git add` | 스테이징에 담기 | 다음 커밋에 넣을 변경을 고름 (택배: 상자에 담기) | `.git\index` | 필요 없음 | `git restore --staged 파일이름` (전부: `git restore --staged .`) |
| 2 | `git commit` | 로컬 브랜치에 기록하기 | 담은 내용을 저장 지점으로 확정하고, 브랜치(main)가 새 커밋을 가리키게 됨 (택배: 포장하고 송장 붙이기) | `.git\objects` | 필요 없음 | `git reset HEAD~1` (push 전에만) |
| 3 | `git push` | 원격에 올리기 | 로컬 커밋들을 GitHub/GitLab에 업로드하고, origin/main이 같은 커밋으로 이동 (택배: 발송) | GitHub/GitLab 서버 | 필요 | `git revert 커밋ID` (기록을 남기며 취소) |

---

## 자주 쓰는 명령 (자주 쓰는 순)

| 순위 | 명령 | 용도 | 예시 | 인터넷 | 주의 / 팁 |
|:---:|---|---|---|---|---|
| 1 | `git status` | 지금 어느 단계인지 확인 (수정됨, 담김, 앞선 커밋 수) | `git status` | 필요 없음 | 무엇을 하든 전후로 먼저 치는 습관. 취소 방법도 안내해 줌 |
| 2 | `git pull` | 원격의 최신 커밋을 받아서 내 브랜치에 합치기 (= fetch + merge) | `git pull` | 필요 | 작업 시작 전에 먼저. 같은 줄을 남이 고쳤으면 충돌(conflict)이 남 |
| 3 | `git log` | 커밋 기록 보기 | `git log --oneline` / `git log --oneline --graph --all` | 필요 없음 | `--graph`는 브랜치 갈라짐을 그림으로 보여줌. `q`로 빠져나옴 |
| 4 | `git diff` | 무엇이 바뀌었는지 줄 단위로 보기 | `git diff` (아직 안 담은 것) / `git diff --staged` (담은 것) | 필요 없음 | commit 전에 확인하면 설정 파일 실수 같은 사고를 막음 |
| 5 | `git switch` | 다른 브랜치로 이동 | `git switch main` / `git switch -c feature/order-fix` (새로 만들며 이동) | 필요 없음 | 예전 방식 `git checkout`도 자주 보임 (`git checkout -b 이름`) |
| 6 | `git branch` | 브랜치 목록 보기 / 만들기 / 지우기 | `git branch` / `git branch -a` (원격 포함) / `git branch -d 이름` | 필요 없음 | `*` 표시가 지금 있는 브랜치 |
| 7 | `git fetch` | 원격 소식만 받아오기 (내 파일은 안 바뀜) | `git fetch` | 필요 | pull 전에 "뭐가 바뀌었나"만 보고 싶을 때. 이후 `git log origin/main` |
| 8 | `git clone` | 원격 저장소를 통째로 내려받기 (`.git` 포함 전체 기록) | `git clone https://github.com/rorowa/readyMip.git` | 필요 | 새 PC나 새 프로젝트에서 처음 한 번 |
| 9 | `git merge` | 다른 브랜치의 내용을 지금 브랜치에 합치기 | `git switch main` 후 `git merge feature/order-fix` | 필요 없음 | 회사 GitLab에서는 보통 직접 merge 대신 Merge Request(MR)로 합침 |
| 10 | `git stash` | 작업 중인 수정을 잠깐 치워두기 | `git stash` → (다른 작업) → `git stash pop` | 필요 없음 | 급한 장애 대응으로 브랜치를 바꿔야 할 때 유용 |
| 11 | `git commit --amend` | 마지막 커밋 고치기 (메시지, 빠뜨린 파일) | `git commit --amend -m "새 메시지"` | 필요 없음 | push 전에만. push 후에 쓰면 원격과 기록이 어긋남 |
| 12 | `git show` | 특정 커밋의 내용(변경점) 보기 | `git show 커밋ID` | 필요 없음 | 장애 시 "이 배포에서 뭐가 바뀌었지?" 확인용 |
| 13 | `git tag` | 커밋에 버전 이름표 붙이기 / 목록 보기 | `git tag` / `git tag v1.2.0` / `git push origin v1.2.0` | push 시 필요 | 운영 배포 버전을 태그로 관리하는 곳이 많음. 로그 줄 번호가 안 맞을 때 `git switch --detach v1.2.0`로 배포 버전 소스 확인 |
| 14 | `git blame` | 각 줄을 마지막으로 누가, 언제, 어느 커밋에서 바꿨는지 보기 | `git blame src/main/.../MemberService.java` | 필요 없음 | 장애 원인 줄을 찾은 뒤 변경 이력 추적용 |
| 15 | `git remote` | 연결된 원격 저장소 확인 / 추가 | `git remote -v` / `git remote add origin 주소` | 필요 없음 | push가 엉뚱한 곳으로 갈 때 먼저 확인 |
| 16 | `git config` | 이름, 이메일 등 설정 | `git config --global user.name "이름"` / `git config --list` | 필요 없음 | PC에서 처음 한 번 |

---

## 상황별 빠른 참고

| 상황 | 명령 |
|---|---|
| 하루 작업 시작 | `git switch main` → `git pull` |
| 작업 후 올리기 | `git status` → `git diff` → `git add .` → `git commit -m "..."` → `git push` |
| 담은 것 취소 | `git restore --staged .` |
| 커밋 취소 (push 전) | `git reset HEAD~1` |
| 커밋 취소 (push 후) | `git revert 커밋ID` |
| 급하게 다른 브랜치로 | `git stash` → `git switch 브랜치` → (작업) → 원래 브랜치로 → `git stash pop` |
| 배포된 버전 소스 보기 | `git fetch --tags` → `git switch --detach 태그명` → 확인 후 `git switch main` |
