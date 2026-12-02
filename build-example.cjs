const fs = require('node:fs');
const path = require('node:path');

const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const css = read('theme.css');
const javascript = read('app.js');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="theme.css">',
    `<!-- 색상·간격·모서리 토큰과 반응형 레이아웃 -->\n  <style>\n${css}\n  </style>`)
  .replace('<script src="app.js"></script>',
    `<!-- 시간 선택·시작·일시정지·완료 동작 -->\n  <script>\n${javascript}\n  </script>`)
  .replace('<!doctype html>',
    '<!doctype html>\n<!-- 디자인 참고 예제: HTML·CSS·JavaScript 통합본. 이미지와 글꼴은 같은 폴더의 assets/를 사용합니다. -->');

fs.writeFileSync(path.join(__dirname, 'example.html'), html);
console.log('Created example.html with inline CSS and JavaScript.');
