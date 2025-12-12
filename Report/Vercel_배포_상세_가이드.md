# Vercel 배포 완전 초보자 가이드

## 📚 목차
1. [필요한 준비물](#1-필요한-준비물)
2. [GitHub 계정 만들기](#2-github-계정-만들기)
3. [Git 설치 확인](#3-git-설치-확인)
4. [프로젝트를 GitHub에 업로드](#4-프로젝트를-github에-업로드)
5. [Vercel 가입 및 배포](#5-vercel-가입-및-배포)
6. [배포 확인 및 관리](#6-배포-확인-및-관리)

---

## 1. 필요한 준비물

### ✅ 체크리스트
- [ ] 컴퓨터 (Windows/Mac/Linux 모두 가능)
- [ ] 인터넷 연결
- [ ] 이메일 주소 (GitHub, Vercel 가입용)
- [ ] 약 30분의 시간

### 📦 설치해야 할 것들
1. **Git** (버전 관리 도구)
2. **Node.js** (이미 설치되어 있을 가능성 높음)

---

## 2. GitHub 계정 만들기

### 단계 1: GitHub 웹사이트 방문
1. 웹 브라우저를 엽니다 (Chrome, Edge, Firefox 등)
2. 주소창에 `github.com` 입력하고 Enter
3. GitHub 홈페이지가 열립니다

### 단계 2: 계정 생성
1. 오른쪽 상단의 **"Sign up"** 버튼 클릭
2. 다음 정보 입력:
   - **Username**: 원하는 사용자명 (예: `johndoe`, `myusername`)
   - **Email**: 이메일 주소
   - **Password**: 비밀번호 (8자 이상, 영문+숫자 조합 권장)
3. **"Verify your account"** 클릭
4. 퍼즐을 풀거나 인증을 완료합니다
5. 이메일로 인증 코드를 받아 입력합니다
6. **"Create account"** 클릭

### 단계 3: 계정 설정 완료
1. 몇 가지 질문에 답변 (선택사항)
2. **"Skip personalization"** 또는 원하는 옵션 선택
3. **"Complete setup"** 클릭

✅ **완료!** GitHub 계정이 생성되었습니다.

---

## 3. Git 설치 확인

### Windows에서 Git 확인하기

#### 방법 1: PowerShell에서 확인
1. **Windows 키 + X** 누르기
2. **"Windows PowerShell"** 또는 **"터미널"** 선택
3. 다음 명령어 입력:
   ```bash
   git --version
   ```
4. 결과 확인:
   - **설치되어 있으면**: `git version 2.x.x` 같은 메시지가 나옵니다 ✅
   - **설치 안 되어 있으면**: `'git' is not recognized` 같은 오류가 나옵니다 ❌

#### Git이 설치되어 있지 않은 경우
1. 웹 브라우저에서 `git-scm.com` 방문
2. **"Download for Windows"** 버튼 클릭
3. 다운로드된 파일 실행
4. 설치 마법사에서 **"Next"** 계속 클릭 (기본 설정으로 설치)
5. 설치 완료 후 PowerShell을 다시 열어서 `git --version` 확인

### Git 설정하기 (처음 한 번만)
PowerShell에서 다음 명령어 입력:
```bash
git config --global user.name "당신의 이름"
git config --global user.email "당신의이메일@example.com"
```

예시:
```bash
git config --global user.name "홍길동"
git config --global user.email "hong@example.com"
```

---

## 4. 프로젝트를 GitHub에 업로드

### 단계 1: GitHub에 새 저장소 만들기

1. **GitHub 웹사이트 로그인**
   - `github.com` 접속
   - 오른쪽 상단의 프로필 아이콘 클릭하여 로그인 확인

2. **새 저장소 생성**
   - 오른쪽 상단의 **"+"** 아이콘 클릭
   - **"New repository"** 선택

3. **저장소 정보 입력**
   - **Repository name**: `fluxnote` (또는 원하는 이름)
   - **Description**: "반응형 메모 앱" (선택사항)
   - **Public** 선택 (무료로 사용하려면 Public 필요)
   - ⚠️ **"Initialize this repository with a README"** 체크하지 않기!
   - **"Create repository"** 클릭

4. **저장소 URL 복사**
   - 생성된 페이지에서 **HTTPS** 탭 선택
   - URL 복사 (예: `https://github.com/사용자명/fluxnote.git`)
   - 이 URL을 메모장에 저장해두세요

### 단계 2: 프로젝트 폴더에서 Git 초기화

1. **프로젝트 폴더로 이동**
   - 파일 탐색기에서 `C:\DEV\Project FluxNote` 폴더 열기
   - 폴더 안에서 빈 공간에 **우클릭**
   - **"터미널에서 열기"** 또는 **"Git Bash Here"** 선택
   
   또는 PowerShell에서:
   ```bash
   cd "C:\DEV\Project FluxNote"
   ```

2. **Git 초기화**
   ```bash
   git init
   ```
   결과: `Initialized empty Git repository...` 메시지가 나옵니다

3. **모든 파일 추가**
   ```bash
   git add .
   ```
   (점(.)은 현재 폴더의 모든 파일을 의미합니다)

4. **첫 번째 커밋 (저장)**
   ```bash
   git commit -m "Initial commit"
   ```
   결과: `[main (root-commit) xxxxxxx] Initial commit` 같은 메시지가 나옵니다

5. **브랜치 이름 설정 (필요한 경우)**
   ```bash
   git branch -M main
   ```

6. **GitHub 저장소 연결**
   ```bash
   git remote add origin https://github.com/사용자명/fluxnote.git
   ```
   ⚠️ `사용자명`을 본인의 GitHub 사용자명으로 바꿔주세요!

7. **GitHub에 업로드**
   ```bash
   git push -u origin main
   ```
   
   - 처음이면 GitHub 로그인 창이 뜹니다
   - **"Sign in with your browser"** 클릭
   - 브라우저에서 GitHub 로그인
   - 권한 승인
   - 다시 PowerShell로 돌아오면 업로드가 진행됩니다

8. **완료 확인**
   - GitHub 웹사이트에서 저장소 페이지 새로고침
   - 파일들이 보이면 성공! ✅

---

## 5. Vercel 가입 및 배포

### 단계 1: Vercel 가입

1. **Vercel 웹사이트 방문**
   - 브라우저에서 `vercel.com` 접속

2. **가입하기**
   - 오른쪽 상단의 **"Sign Up"** 버튼 클릭
   - **"Continue with GitHub"** 클릭
   - GitHub 로그인 창이 뜹니다
   - GitHub 계정으로 로그인
   - **"Authorize Vercel"** 클릭하여 권한 승인

3. **환영 화면**
   - "Welcome to Vercel" 화면이 나옵니다
   - **"Continue"** 클릭

✅ **완료!** Vercel 계정이 생성되었습니다.

### 단계 2: 프로젝트 배포

1. **새 프로젝트 추가**
   - Vercel 대시보드에서 **"Add New..."** 버튼 클릭
   - 또는 **"New Project"** 버튼 클릭

2. **GitHub 저장소 선택**
   - GitHub 계정이 연결되어 있으면 저장소 목록이 보입니다
   - **"fluxnote"** 저장소 찾기
   - **"Import"** 클릭

3. **프로젝트 설정**
   - **Project Name**: `fluxnote` (기본값 그대로 사용 가능)
   - **Framework Preset**: 자동으로 **"Create React App"** 감지됨 ✅
   - **Root Directory**: `./` (기본값 그대로)
   - **Build Command**: `npm run build` (자동 감지됨) ✅
   - **Output Directory**: `build` (자동 감지됨) ✅
   - **Install Command**: `npm install` (자동 감지됨) ✅
   
   ⚠️ **중요**: 대부분의 설정이 자동으로 감지되므로 그대로 두면 됩니다!

4. **환경 변수 설정** (현재는 필요 없음)
   - 이 프로젝트는 환경 변수가 없으므로 건너뛰기

5. **배포 시작**
   - **"Deploy"** 버튼 클릭
   - 빌드가 시작됩니다 (1-3분 소요)

6. **배포 진행 상황 확인**
   - 빌드 로그가 실시간으로 표시됩니다
   - "Building..." → "Compiling..." → "Uploading..." 순서로 진행
   - 성공하면 "Ready" 메시지가 나옵니다

7. **배포 완료! 🎉**
   - **"Visit"** 버튼을 클릭하면 배포된 사이트가 열립니다
   - URL 형식: `https://fluxnote-xxxxx.vercel.app`
   - 이 URL을 북마크하거나 메모해두세요!

---

## 6. 배포 확인 및 관리

### 배포된 사이트 확인하기

1. **Vercel 대시보드 접속**
   - `vercel.com` 로그인
   - 프로젝트 목록에서 **"fluxnote"** 클릭

2. **배포 상태 확인**
   - **"Deployments"** 탭에서 모든 배포 내역 확인
   - 최신 배포가 **"Ready"** 상태인지 확인

3. **사이트 방문**
   - **"Visit"** 버튼 클릭
   - 또는 URL을 직접 브라우저에 입력

### 자동 배포 설정 (이미 활성화됨)

✅ **좋은 소식**: Vercel은 자동으로 GitHub과 연동되어 있습니다!

**작동 방식:**
1. GitHub 저장소에 코드를 푸시하면
2. Vercel이 자동으로 감지하고
3. 자동으로 빌드하고 배포합니다

**테스트해보기:**
1. 로컬에서 코드 수정
2. 다음 명령어 실행:
   ```bash
   git add .
   git commit -m "Update app"
   git push
   ```
3. Vercel 대시보드에서 자동 배포 확인

### 커스텀 도메인 설정 (선택사항)

나중에 자신만의 도메인(예: `fluxnote.com`)을 사용하고 싶다면:

1. **Vercel 프로젝트 설정**
   - 프로젝트 → **"Settings"** → **"Domains"**
   - **"Add Domain"** 클릭
   - 도메인 입력 (예: `fluxnote.com`)
   - DNS 설정 안내를 따릅니다

---

## 🎯 체크리스트

배포가 완료되었는지 확인하세요:

- [ ] GitHub 계정 생성 완료
- [ ] Git 설치 및 설정 완료
- [ ] GitHub에 프로젝트 업로드 완료
- [ ] Vercel 계정 생성 완료
- [ ] Vercel에 프로젝트 배포 완료
- [ ] 배포된 사이트가 정상 작동하는지 확인

---

## ❓ 자주 묻는 질문 (FAQ)

### Q1: Git push 할 때 오류가 나요
**A:** GitHub 인증 문제일 수 있습니다. 다음을 시도해보세요:
- GitHub Personal Access Token 사용
- 또는 GitHub Desktop 앱 사용

### Q2: Vercel 빌드가 실패해요
**A:** 다음을 확인하세요:
- `package.json`에 `build` 스크립트가 있는지
- 모든 의존성이 정상적으로 설치되는지
- 빌드 로그에서 오류 메시지 확인

### Q3: 배포된 사이트가 안 열려요
**A:** 
- 배포가 완료되었는지 확인 (1-2분 대기)
- 브라우저 캐시 삭제 후 다시 시도
- Vercel 대시보드에서 배포 상태 확인

### Q4: 코드를 수정했는데 사이트가 업데이트 안 돼요
**A:**
- GitHub에 푸시했는지 확인
- Vercel 대시보드에서 새 배포가 시작되었는지 확인
- 배포 완료까지 1-2분 대기

### Q5: 비용이 얼마나 드나요?
**A:** 
- **완전 무료입니다!** 
- 개인 프로젝트는 무료 플랜으로 충분합니다
- 무료 플랜: 100GB 대역폭/월, 무제한 프로젝트

---

## 🎉 축하합니다!

이제 FluxNote가 전 세계 어디서나 접속 가능한 웹사이트로 배포되었습니다!

**다음 단계:**
- 친구들에게 URL 공유하기
- 모바일에서도 접속해보기
- 코드를 수정하고 자동 배포 확인하기

---

## 📞 도움이 필요하신가요?

문제가 발생하면:
1. Vercel 문서: `vercel.com/docs`
2. GitHub 문서: `docs.github.com`
3. 에러 메시지를 복사해서 검색해보기

행운을 빕니다! 🚀

