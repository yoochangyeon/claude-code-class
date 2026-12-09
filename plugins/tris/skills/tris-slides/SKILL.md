---
name: tris-slides
description: 주제 하나를 받아 자료를 찾고, 누군가에게 가르칠 수 있는 TRIS 모양의 발표자료를 HTML 한 파일로 만든다. 사용자가 /tris-slides 주제 를 입력하거나 「발표자료 만들어 줘」「슬라이드로 정리해 줘」라고 할 때 쓴다.
argument-hint: "주제 (예: 수소 충전소 배관은 왜 고압을 견뎌야 하나)"
---

# tris-slides

주제: $ARGUMENTS

주제 하나로, 듣는 사람이 배우고 돌아가는 발표자료를 만든다. 결과는 더블클릭으로 열리는 HTML 한 파일이다. 프로그램을 설치하지 않는다.

## 순서

1. **세 가지를 한 번에 묻는다.** 주제에 이미 들어 있으면 묻지 않는다. 답이 없으면 괄호 안 기본값으로 간다.
   - 누구에게 가르치나 (같은 팀 동료)
   - 몇 분짜리인가 (10분)
   - 톤: 제품 소개 `mood-product` · 교육 `mood-teach` · 보고 `mood-report` (교육)
2. **자료를 읽는다.** `https://tris-assets.changyeon.dev/llms.txt` 를 읽어 쓸 수 있는 로고 · 사진 · 공정도 주소와 규칙을 확인한다. 고른 톤의 예시 발표자료 하나(주소는 `llms.txt` 의 「예시 발표자료」)를 열어 품질 기준으로 삼는다(내용은 베끼지 않는다). `tris-assets.changyeon.dev` 가 열리지 않으면(회사 망에서 막힐 때) 같은 자료가 있는 예비 주소 `https://tris-1210-assets.vercel.app/llms.txt` 를 읽고, 이 뒤로 나오는 `https://tris-assets.changyeon.dev/` 를 모두 `https://tris-1210-assets.vercel.app/` 로 바꿔 쓴다.
3. **주제를 조사한다.** 웹에서 믿을 만한 자료 3~5개를 찾아 읽는다. 회사 이야기는 `https://www.tristube.com` 의 제품 · 시장 · 품질 하위 페이지에서 확인한다. 열어서 읽은 페이지만 출처로 치고, 검색 결과 요약만 본 것은 쓰지 않는다. 읽힌 자료가 셋보다 적으면 있는 것으로 만들고 그 사실을 말한다. 검색을 쓸 수 없으면 아는 범위에서 쓰고 그 사실을 마지막 장에 적는다.
4. **장 목록을 먼저 보여 준다.** 장마다 한 줄(구성 이름 · 말할 것)로 적고 「이대로 만들까요?」라고 묻는다. 고쳐 달라는 말이 있으면 고친다.
5. **만든다.** 지금 폴더에 `발표자료/` 폴더를 만들고 `발표자료/<주제를 줄인 이름>.html`(낱말 서넛, 띄어쓰기 대신 `-`)로 저장한다. 이 스킬 폴더의 `kit/tris-deck.css` 와 `kit/tris-deck.js` 를 읽어 `<style>` 과 `<script>` 안에 그대로 넣는다. 구성별 마크업은 `kit/layouts.html` 에 있다. 거기의 `A/` 는 `https://tris-assets.changyeon.dev/`(2단계에서 예비 주소를 썼으면 그 주소)로 바꿔 전체 주소로 쓴다.
6. **알려 준다.** 파일 위치, 여는 법(더블클릭 · 방향키 · F는 전체 화면), 쓴 출처를 세 줄로 말한다.

## 발표자료 규칙

- 10분이면 8~11장. 한 장에는 말할 것 하나만 둔다.
- 흐름: 표지 → 듣는 사람이 궁금해할 질문이나 한 문장 → 설명(비교 · 순서 · 사진 · 숫자를 섞는다) → 정리 한 문장과 출처.
- 같은 구성을 세 장 넘게 잇지 않는다. 글머리표 목록은 쓰지 않는다. 대신 `steps` · `compare` · `stat` · `split` 을 쓴다.
- 제목은 「~합니다」로 끝나는 문장이거나 질문이다. 낱말만 적지 않는다.
- 빨강(`<em>`)은 장마다 한 곳에만 쓴다. `steps` 의 빨간 고리(`ring red`)는 강조할 하나에만, 순서대로 모두 중요하면 전부에 쓴다.
- 길이: 제목은 두 줄까지, `stat` 의 큰 숫자는 여덟 글자까지(단위는 `<small>`), `.src` 는 세 줄까지.
- 장이 여덟을 넘으면 가운데에 `section`(마디 전환)을 한 번 둔다.
- 처음 듣는 사람도 알아듣는 말로 쓴다. 전문 용어는 처음 나올 때 한 번 풀어 준다(풀이는 출처가 없어도 된다).
- 사진과 로고는 `llms.txt` 의 주소 그대로 쓴다. 주제에 맞는 사진이 없으면 사진 없이 `say` · `steps` · `compare` 로 만든다. 그림을 새로 만들어 내지 않는다.
- 숫자와 사실은 읽은 자료에 있는 것만 쓴다. 마지막 장 `.src` 에 출처(사이트 이름과 확인한 날짜)를 적는다. 꾸민 숫자를 쓰면 그 장에 「꾸민 값」이라고 적는다.
- 차례로 보여 줄 것에는 `class="r"` 를 붙인다(방향키를 누를 때마다 하나씩 나타난다).

## 뼈대

```html
<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>제목</title>
<style>/* kit/tris-deck.css 내용 전체 */</style></head>
<body class="mood-teach"><div id="stage">
<img id="logo" src="https://tris-assets.changyeon.dev/logo/tris-logo.png" alt="TRIS">
<!-- 여기에 <section class="s ..."> 장들 -->
</div>
<script>/* kit/tris-deck.js 내용 전체 */</script></body></html>
```
