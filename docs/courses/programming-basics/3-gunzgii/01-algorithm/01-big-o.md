---
title: Big-O тэмдэглэгээ
duration: 30 мин
---

# Big-O тэмдэглэгээ

```js run
function linearSearch(arr, x) {
  for (let i = 0; i < arr.length; i++) if (arr[i] === x) return i
  return -1
}
console.log(linearSearch([4, 8, 15, 16, 23, 42], 23))
```
