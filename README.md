# FluxNote - 반응형 메모 앱

Create React App을 사용하여 구축된 반응형 메모 앱입니다.

## 기능

- ✅ 새로운 노트 작성
- ✅ 기존 노트 수정
- ✅ 노트 저장 및 삭제
- ✅ 제목 또는 내용으로 노트 검색
- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)
- ✅ 로컬 스토리지를 통한 데이터 영속성

## 설치 및 실행

### 필수 요구사항
- Node.js (v14 이상)
- npm 또는 yarn

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 앱을 확인할 수 있습니다.

### 프로덕션 빌드
```bash
npm run build
```

## 사용 방법

1. **새 노트 작성**: 왼쪽 사이드바의 "새 노트" 버튼을 클릭합니다.
2. **노트 수정**: 노트를 선택하고 제목과 내용을 편집합니다. 변경사항은 자동으로 저장됩니다.
3. **노트 삭제**: 노트 목록에서 × 버튼을 클릭하거나 편집 화면에서 "삭제" 버튼을 클릭합니다.
4. **노트 검색**: 상단 검색창에 제목 또는 내용의 키워드를 입력하여 노트를 검색합니다.

## 기술 스택

- React 18.2.0
- Create React App
- CSS3 (반응형 디자인)
- LocalStorage (데이터 저장)

## 프로젝트 구조

```
src/
├── components/
│   ├── NoteList.js       # 노트 목록 컴포넌트
│   ├── NoteList.css
│   ├── NoteEditor.js     # 노트 편집기 컴포넌트
│   ├── NoteEditor.css
│   ├── SearchBar.js      # 검색 바 컴포넌트
│   └── SearchBar.css
├── App.js                # 메인 앱 컴포넌트
├── App.css
├── index.js              # 앱 진입점
└── index.css
```

## 라이선스

MIT

