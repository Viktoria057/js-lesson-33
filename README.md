#Gulp

Перевірка Node.js
```
node -v
```

Ініціалізація нового проекту 
```
npm init
```

Установка gulp локально 
```
npm install --save-dev gulp
```

Обробка scss файлу
```
yarn add -D gulp-sass sass
```
Підключення плагіну 
```javascript
const sass = require('gulp-sass')(require('sass'))
```