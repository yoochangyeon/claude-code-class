# claude-code-class

「클로드 코드 완전 정복」 수업에서 함께 설치해 보는 Claude Code 플러그인 모음이다.

## 설치

Claude Code 입력창에 아래를 넣는다.

```
/plugin marketplace add yoochangyeon/claude-code-class
```

입력창 옆 `+` › `Add plugins` 에서 `tris` 를 설치한다. 명령으로 하려면 `/plugin install tris@claude-code-class`.

## 들어 있는 플러그인

| 플러그인 | 부르는 법 | 하는 일 |
|---|---|---|
| `tris` | `/tris-slides 주제` 를 치고 목록에서 고른다 | 주제를 조사해 TRIS 모양의 교육용 발표자료를 HTML 한 파일로 만든다 |

발표자료에 쓰는 로고와 사진은 이 저장소에 없다. 스킬이 에셋 사이트 <https://tris-assets.changyeon.dev> 의 주소를 읽어 쓴다.

## 구조

```
.claude-plugin/marketplace.json     플러그인 목록
plugins/tris/.claude-plugin/plugin.json
plugins/tris/skills/tris-slides/SKILL.md      스킬 본문
plugins/tris/skills/tris-slides/kit/          발표 틀(CSS · JS · 구성 모음)
```
