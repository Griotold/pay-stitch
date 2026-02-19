# Stitch MCP 연결 세팅 가이드

> Claude Code와 Google Stitch를 MCP로 연결하는 전체 과정

---

## 사전 준비

- macOS (Apple Silicon 기준)
- Node.js / npm 설치
- Claude Code 설치 (`claude --version`으로 확인)
- Google 계정

---

## 1. gcloud CLI 설치

Homebrew로 설치 시 pyenv 환경에서 Python 경로 충돌이 발생할 수 있다.
공식 설치 스크립트를 사용하는 것이 안정적이다.

```bash
curl https://sdk.cloud.google.com | CLOUDSDK_PYTHON=$(pyenv which python3) bash
```

설치 완료 후 터미널 재시작하고 확인

```bash
gcloud --version
```

---

## 2. Google 계정 인증

```bash
# 일반 로그인
gcloud auth login

# Application Default Credentials 설정 (필수)
gcloud auth application-default login
```

두 가지 모두 실행해야 한다. `auth login`만으로는 MCP 인증이 안 된다.

---

## 3. Stitch API 키 발급

1. [stitch.withgoogle.com/settings](https://stitch.withgoogle.com/settings) 접속
2. **API 키** 섹션에서 **키 만들기** 클릭
3. 생성된 API 키 복사해서 안전하게 보관

---

## 4. Google Cloud 프로젝트 확인

기존 프로젝트 목록 확인

```bash
gcloud projects list
```

사용할 PROJECT_ID 선택 (기존 프로젝트 아무거나 사용 가능)

---

## 5. Stitch API 활성화

아래 URL을 브라우저에서 열고 **"사용"** 버튼 클릭

```
https://console.developers.google.com/apis/api/stitch.googleapis.com/overview?project=YOUR_PROJECT_ID
```

활성화 후 1~2분 대기

---

## 6. Claude Code MCP 등록

```bash
claude mcp add stitch-mcp -s user \
  -e STITCH_API_KEY=발급받은_API_키 \
  -e GOOGLE_CLOUD_PROJECT=프로젝트_ID \
  -- npx -y stitch-mcp
```

- `-s user` : 전역 설정 (모든 프로젝트에서 사용 가능)
- `STITCH_API_KEY` + `GOOGLE_CLOUD_PROJECT` 둘 다 필요

---

## 7. 연결 확인

Claude Code 실행 후 `/mcp` 입력

```
stitch-mcp · ✓ connected
```

---

## 8. 실제 사용

```
# 프로젝트 목록 확인
stitch에서 내 프로젝트 목록 보여줘

# 스크린 목록 확인
카드 결제 페이지 프로젝트에서 스크린 목록 보여줘

# Next.js 컴포넌트로 변환
카드 결제 페이지 스크린을 Next.js 컴포넌트로 변환해줘
```

---

## 트러블슈팅

| 에러 | 원인 | 해결 |
|------|------|------|
| `command not found: gcloud` | gcloud 미설치 | 공식 스크립트로 재설치 |
| `Authentication failed` | ADC 미설정 | `gcloud auth application-default login` 실행 |
| `Project ID not found` | 환경변수 누락 | MCP 등록 시 `GOOGLE_CLOUD_PROJECT` 추가 |
| HTTP 403 | Stitch API 비활성화 | Google Cloud Console에서 API 사용 설정 |
| `Project not found or deleted` | 잘못된 프로젝트 ID | `gcloud projects list`로 올바른 ID 확인 |

---

## 참고

- Stitch 공식 문서: https://stitch.withgoogle.com/docs/mcp/setup
- MCP 설정 파일 위치: `~/.claude.json`
- Figma MCP도 동일한 방식으로 연결 가능