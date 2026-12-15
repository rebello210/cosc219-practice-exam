// COSC 219 practice final: 45 multiple-choice questions.
window.EXAM = {
 "sections": [
  {
   "id": "A",
   "title": "The web (Lecture 1)",
   "questions": [
    {
     "n": 1,
     "stem": "Which part of this address is **never sent to the server**?\n```\nhttps://maps.ca/trails/knox?zoom=3#photos\n```",
     "options": [
      {
       "key": "A",
       "text": "`/trails/knox`"
      },
      {
       "key": "B",
       "text": "`?zoom=3`"
      },
      {
       "key": "C",
       "text": "`maps.ca`"
      },
      {
       "key": "D",
       "text": "`#photos`"
      }
     ],
     "answer": "D",
     "type": "Recall",
     "explanation": "The fragment (`#...`) stays in the browser: it only jumps to a part of the page. Host, path and query string are all sent in the request."
    },
    {
     "n": 2,
     "stem": "A `POST` request that adds a new trail succeeds. Which status code is the server most likely to send back?",
     "options": [
      {
       "key": "A",
       "text": "`201`"
      },
      {
       "key": "B",
       "text": "`404`"
      },
      {
       "key": "C",
       "text": "`301`"
      },
      {
       "key": "D",
       "text": "`500`"
      }
     ],
     "answer": "A",
     "type": "Recall",
     "explanation": "201 Created = it worked and a new resource was made (the usual answer to a POST). 3xx = moved, 4xx = client error, 5xx = server error."
    },
    {
     "n": 3,
     "stem": "A browser asks for an old address and gets status `301` back. What does that mean?",
     "options": [
      {
       "key": "A",
       "text": "The server crashed while handling the request"
      },
      {
       "key": "B",
       "text": "The address does not exist"
      },
      {
       "key": "C",
       "text": "The request worked and the page is in the body"
      },
      {
       "key": "D",
       "text": "The page has moved to a new address"
      }
     ],
     "answer": "D",
     "type": "Recall",
     "explanation": "3xx = redirect (moved). 2xx = it worked, 404 = doesn't exist, 5xx = the server failed."
    },
    {
     "n": 4,
     "stem": "Which of these is part of the HTTP **request**, not the response?",
     "options": [
      {
       "key": "A",
       "text": "The status code"
      },
      {
       "key": "B",
       "text": "The status text `Not Found`"
      },
      {
       "key": "C",
       "text": "The method, such as `GET` or `POST`"
      },
      {
       "key": "D",
       "text": "`200 OK`"
      }
     ],
     "answer": "C",
     "type": "Recall",
     "explanation": "Request = method + URL + headers (+ body). Response = status code + headers + body. Status codes (200, Not Found) only exist in the response."
    }
   ]
  },
  {
   "id": "B",
   "title": "HTML (Lectures 2–3)",
   "questions": [
    {
     "n": 5,
     "stem": "What is the `alt` attribute of `<img src=\"knox.jpg\" alt=\"View from Knox Mountain\">` for?",
     "options": [
      {
       "key": "A",
       "text": "It sets the file name used when saving the image"
      },
      {
       "key": "B",
       "text": "It describes the image for screen readers (and shows if the image can't load)"
      },
      {
       "key": "C",
       "text": "It makes the image load faster"
      },
      {
       "key": "D",
       "text": "It is the tooltip that always appears on hover"
      }
     ],
     "answer": "B",
     "type": "Recall",
     "explanation": "`alt` = alternative text: screen readers read it, and it shows when the image fails to load. The hover tooltip is `title`."
    },
    {
     "n": 6,
     "stem": "Which link opens `map.html` in a new tab?",
     "options": [
      {
       "key": "A",
       "text": "`<a href=\"map.html\" target=\"_blank\">Map</a>`"
      },
      {
       "key": "B",
       "text": "`<link href=\"map.html\" target=\"_blank\">`"
      },
      {
       "key": "C",
       "text": "`<a href=\"map.html\" open=\"_blank\">Map</a>`"
      },
      {
       "key": "D",
       "text": "`<a href=\"map.html\" tab=\"new\">Map</a>`"
      }
     ],
     "answer": "A",
     "type": "Recall",
     "explanation": "`target=\"_blank\"` on an `<a>` opens a new tab. `tab`/`open` don't exist; `<link>` is for CSS in the `<head>`, not a clickable link."
    },
    {
     "n": 7,
     "stem": "Which semantic element is meant for a block of site navigation links?",
     "options": [
      {
       "key": "A",
       "text": "`<header>`"
      },
      {
       "key": "B",
       "text": "`<div class=\"nav\">`"
      },
      {
       "key": "C",
       "text": "`<nav>`"
      },
      {
       "key": "D",
       "text": "`<section>`"
      }
     ],
     "answer": "C",
     "type": "Recall",
     "explanation": "Semantic elements say WHAT a part is: `<nav>` = navigation. `<div class=\"nav\">` looks the same but has no meaning."
    },
    {
     "n": 8,
     "stem": "Where does the `<title>` element (the text in the browser tab) go?",
     "options": [
      {
       "key": "A",
       "text": "Inside `<head>`"
      },
      {
       "key": "B",
       "text": "Before `<!DOCTYPE html>`"
      },
      {
       "key": "C",
       "text": "Inside `<body>`, before everything else"
      },
      {
       "key": "D",
       "text": "Inside `<header>`"
      }
     ],
     "answer": "A",
     "type": "Recall",
     "explanation": "`<head>` = title, meta, CSS links (things not shown on the page). Trap: `<header>` is a VISIBLE semantic element inside `<body>`."
    }
   ]
  },
  {
   "id": "C",
   "title": "CSS (Lectures 4–6)",
   "questions": [
    {
     "n": 9,
     "stem": "What colour is the text?\n```\n<p id=\"intro\" class=\"lead\">Hi</p>\n\n#intro { color: blue; }\np.lead { color: green; }\n.lead  { color: red; }\n```",
     "options": [
      {
       "key": "A",
       "text": "black"
      },
      {
       "key": "B",
       "text": "blue"
      },
      {
       "key": "C",
       "text": "red"
      },
      {
       "key": "D",
       "text": "green"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "id beats class beats tag. `#intro` has an id, so it wins over `p.lead` and `.lead`, whatever the order."
    },
    {
     "n": 10,
     "stem": "What colour is the text?\n```\n<p class=\"alert note\">Hi</p>\n\n.note  { color: green; }\n.alert { color: orange; }\n```",
     "options": [
      {
       "key": "A",
       "text": "green, because `note` is listed last in the `class` attribute"
      },
      {
       "key": "B",
       "text": "orange"
      },
      {
       "key": "C",
       "text": "green, because it is the first rule"
      },
      {
       "key": "D",
       "text": "black"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "Same specificity (one class each) → the rule that comes LATER in the CSS wins. The order of classes in the HTML attribute doesn't matter."
    },
    {
     "n": 11,
     "stem": "How wide is the **content area** (where the text goes)?\n```\n.card {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;\n  border: 5px solid black;\n}\n```",
     "options": [
      {
       "key": "A",
       "text": "260px"
      },
      {
       "key": "B",
       "text": "250px"
      },
      {
       "key": "C",
       "text": "300px"
      },
      {
       "key": "D",
       "text": "350px"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "border-box: the 300px already include padding and border. Content = 300 − 20 − 20 − 5 − 5 = 250px. (With content-box the box would be 350px.)"
    },
    {
     "n": 12,
     "stem": "A flex container has `flex-direction: column`. What does `justify-content: center` centre?",
     "options": [
      {
       "key": "A",
       "text": "The text inside each item"
      },
      {
       "key": "B",
       "text": "Nothing: `justify-content` only works in a row"
      },
      {
       "key": "C",
       "text": "Its items top-to-bottom (vertically)"
      },
      {
       "key": "D",
       "text": "Its items left-to-right (horizontally)"
      }
     ],
     "answer": "C",
     "type": "Recall",
     "explanation": "justify-content works on the MAIN axis. In a column the main axis is vertical; align-items works on the cross axis."
    },
    {
     "n": 13,
     "stem": "The grid is 800px wide and has no gap. How wide is the **middle** column?\n```\n.grid {\n  display: grid;\n  width: 800px;\n  grid-template-columns: 1fr 2fr 1fr;\n}\n```",
     "options": [
      {
       "key": "A",
       "text": "266px"
      },
      {
       "key": "B",
       "text": "200px"
      },
      {
       "key": "C",
       "text": "400px"
      },
      {
       "key": "D",
       "text": "800px"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "1fr + 2fr + 1fr = 4 parts. 800 / 4 = 200 per part; the middle one has 2 parts = 400px."
    },
    {
     "n": 14,
     "stem": "The phone's window is 600px wide. Is the menu shown?\n```\n.menu { display: none; }\n@media (min-width: 768px) {\n  .menu { display: block; }\n}\n```",
     "options": [
      {
       "key": "A",
       "text": "No: the CSS has an error"
      },
      {
       "key": "B",
       "text": "No: the media query only applies from 768px up"
      },
      {
       "key": "C",
       "text": "Yes: media queries always win"
      },
      {
       "key": "D",
       "text": "Yes, but only in portrait mode"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "Mobile first: the base rule applies to everyone; `min-width: 768px` only kicks in at 768px OR MORE. 600 < 768 → stays `none`."
    }
   ]
  },
  {
   "id": "D",
   "title": "JavaScript (Lectures 7–12)",
   "questions": [
    {
     "n": 15,
     "stem": "What does this print?\n```\nconsole.log(typeof null, typeof undefined);\n```",
     "options": [
      {
       "key": "A",
       "text": "`null undefined`"
      },
      {
       "key": "B",
       "text": "`object object`"
      },
      {
       "key": "C",
       "text": "`undefined undefined`"
      },
      {
       "key": "D",
       "text": "`object undefined`"
      }
     ],
     "answer": "D",
     "type": "Read the code",
     "explanation": "Classic trap: `typeof null` is \"object\" (a historical JS bug). `typeof undefined` is \"undefined\"."
    },
    {
     "n": 16,
     "stem": "What does this print?\n```\nconst items = [];\nconsole.log(items ? \"has list\" : \"no list\");\n```",
     "options": [
      {
       "key": "A",
       "text": "`undefined`"
      },
      {
       "key": "B",
       "text": "`TypeError`"
      },
      {
       "key": "C",
       "text": "`no list`"
      },
      {
       "key": "D",
       "text": "`has list`"
      }
     ],
     "answer": "D",
     "type": "Read the code",
     "explanation": "An empty array `[]` is TRUTHY (only false, 0, \"\", null, undefined, NaN are falsy). To test for empty, use `items.length`."
    },
    {
     "n": 17,
     "stem": "What does this print?\n```\nconsole.log(5 == \"5\", 5 === \"5\");\n```",
     "options": [
      {
       "key": "A",
       "text": "`true false`"
      },
      {
       "key": "B",
       "text": "`false false`"
      },
      {
       "key": "C",
       "text": "`true true`"
      },
      {
       "key": "D",
       "text": "`false true`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "`==` converts types before comparing (\"5\" becomes 5) → true. `===` needs the same type → false. That's why you should use `===`."
    },
    {
     "n": 18,
     "stem": "Why does this print `undefined` instead of `8`?\n```\nconst double = (x) => { x * 2 };\nconsole.log(double(4));\n```",
     "options": [
      {
       "key": "A",
       "text": "With `{ }` the arrow function needs `return`"
      },
      {
       "key": "B",
       "text": "`double` must be declared with `function`"
      },
      {
       "key": "C",
       "text": "`x` is a constant and can't be multiplied"
      },
      {
       "key": "D",
       "text": "Arrow functions can't take parameters"
      }
     ],
     "answer": "A",
     "type": "Find the bug",
     "explanation": "An arrow WITHOUT braces returns on its own: `(x) => x * 2`. WITH braces it's a block and needs `return x * 2;`."
    },
    {
     "n": 19,
     "stem": "What does this print?\n```\nconst km = [3, 12, 8, 20];\nconsole.log(km.filter((k) => k > 10).length);\n```",
     "options": [
      {
       "key": "A",
       "text": "`2`"
      },
      {
       "key": "B",
       "text": "`4`"
      },
      {
       "key": "C",
       "text": "`[12, 20]`"
      },
      {
       "key": "D",
       "text": "`32`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "`filter` returns a NEW array with only the items that pass: [12, 20]. `.length` = 2."
    },
    {
     "n": 20,
     "stem": "What does this print?\n```\nconsole.log([2, 4, 6].reduce((sum, n) => sum + n, 10));\n```",
     "options": [
      {
       "key": "A",
       "text": "`12`"
      },
      {
       "key": "B",
       "text": "`10246`"
      },
      {
       "key": "C",
       "text": "`22`"
      },
      {
       "key": "D",
       "text": "`10`"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "`reduce` folds everything into one value, starting from the initial value 10: 10 + 2 + 4 + 6 = 22."
    },
    {
     "n": 21,
     "stem": "What happens?\n```\nconst trail = { name: \"Knox\" };\ntrail.name = \"Myra\";\nconsole.log(trail.name);\n```",
     "options": [
      {
       "key": "A",
       "text": "It prints `Knox`"
      },
      {
       "key": "B",
       "text": "TypeError: Assignment to constant variable."
      },
      {
       "key": "C",
       "text": "It prints `undefined`"
      },
      {
       "key": "D",
       "text": "It prints `Myra`"
      }
     ],
     "answer": "D",
     "type": "Read the code",
     "explanation": "`const` only stops you REASSIGNING the name (`trail = ...`). The object's properties can still change."
    },
    {
     "n": 22,
     "stem": "What does this print?\n```\nconst a = { km: 1 };\nconst b = { ...a };\nb.km = 5;\nconsole.log(a.km, b.km);\n```",
     "options": [
      {
       "key": "A",
       "text": "`undefined 5`"
      },
      {
       "key": "B",
       "text": "`1 5`"
      },
      {
       "key": "C",
       "text": "`5 5`"
      },
      {
       "key": "D",
       "text": "`1 1`"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "`{...a}` makes a COPY (a new object). Changing `b` doesn't touch `a`. (With `b = a` both would be the same object → 5 5.)"
    },
    {
     "n": 23,
     "stem": "Why does this throw a `TypeError`?\n```\nclass Trail {\n  constructor(name, km) { this.name = name; this.km = km; }\n}\nconst t = Trail(\"Knox\", 3);\n```",
     "options": [
      {
       "key": "A",
       "text": "`this` can't be used inside a constructor"
      },
      {
       "key": "B",
       "text": "Classes can't have two parameters"
      },
      {
       "key": "C",
       "text": "The constructor must `return this`"
      },
      {
       "key": "D",
       "text": "A class must be called with `new`: `new Trail(\"Knox\", 3)`"
      }
     ],
     "answer": "D",
     "type": "Find the bug",
     "explanation": "The real error is \"Class constructor Trail cannot be invoked without 'new'\". Class objects are created with `new`."
    },
    {
     "n": 24,
     "stem": "What does this print?\n```\nconst r = [1, 2, 3].forEach((n) => n * 2);\nconsole.log(r);\n```",
     "options": [
      {
       "key": "A",
       "text": "`undefined`"
      },
      {
       "key": "B",
       "text": "`[1, 2, 3]`"
      },
      {
       "key": "C",
       "text": "`[2, 4, 6]`"
      },
      {
       "key": "D",
       "text": "`6`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "`forEach` only loops and returns nothing (undefined). `map` is the one that returns a new array of results."
    }
   ]
  },
  {
   "id": "E",
   "title": "DOM, events & storage (Lectures 13–15)",
   "questions": [
    {
     "n": 25,
     "stem": "The paragraph starts as `<p class=\"tip hidden\">`. What does this print?\n```\nconst p = document.querySelector(\".tip\");\np.classList.toggle(\"hidden\");\np.classList.toggle(\"hidden\");\np.classList.toggle(\"hidden\");\nconsole.log(p.className);\n```",
     "options": [
      {
       "key": "A",
       "text": "`tip`"
      },
      {
       "key": "B",
       "text": "`hidden`"
      },
      {
       "key": "C",
       "text": "`tip hidden hidden`"
      },
      {
       "key": "D",
       "text": "`tip hidden`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "`toggle` removes the class if present, adds it if not. Starts with hidden → remove → add → remove. Only `tip` is left."
    },
    {
     "n": 26,
     "stem": "A trail name comes from an API. Which line puts it on the page **safely**?",
     "options": [
      {
       "key": "A",
       "text": "`li.innerHTML = \"<span>\" + name + \"</span>\";`"
      },
      {
       "key": "B",
       "text": "`li.innerHTML = name;`"
      },
      {
       "key": "C",
       "text": "`li.outerHTML = name;`"
      },
      {
       "key": "D",
       "text": "`li.textContent = name;`"
      }
     ],
     "answer": "D",
     "type": "Recall",
     "explanation": "`textContent` never parses HTML → safe. Anything with innerHTML/outerHTML parses tags → XSS risk if the data comes from a user/API."
    },
    {
     "n": 27,
     "stem": "The page has `<span id=\"total\"></span>`. Why does this line throw `TypeError: Cannot read properties of null`?\n```\ndocument.querySelector(\".total\").textContent = 5;\n```",
     "options": [
      {
       "key": "A",
       "text": "The span is empty, so it can't be changed"
      },
      {
       "key": "B",
       "text": "`textContent` can't be a number"
      },
      {
       "key": "C",
       "text": "`querySelector` only works on classes, so the id is ignored"
      },
      {
       "key": "D",
       "text": "`.total` looks for a class; nothing matches, so `querySelector` returns `null`. Use `\"#total\"`"
      }
     ],
     "answer": "D",
     "type": "Find the bug",
     "explanation": "`#` = id, `.` = class. If nothing matches, `querySelector` returns `null`, and `null.textContent` throws a TypeError."
    },
    {
     "n": 28,
     "stem": "The user clicks the button. What is printed, in order?\n```\n<div id=\"card\"><button id=\"btn\">Go</button></div>\n\ndocument.querySelector(\"#card\").addEventListener(\"click\", () => console.log(\"card\"));\ndocument.querySelector(\"#btn\").addEventListener(\"click\", () => console.log(\"btn\"));\n```",
     "options": [
      {
       "key": "A",
       "text": "only `btn`"
      },
      {
       "key": "B",
       "text": "only `card`"
      },
      {
       "key": "C",
       "text": "`btn` then `card`"
      },
      {
       "key": "D",
       "text": "`card` then `btn`"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "Events BUBBLE: they fire first on the clicked element (the button) and then go up to its parents (the div)."
    },
    {
     "n": 29,
     "stem": "Why put **one** click listener on the `<ul>` instead of one on every `<li>` (event delegation)?",
     "options": [
      {
       "key": "A",
       "text": "Because `e.target` only exists on `<ul>` elements"
      },
      {
       "key": "B",
       "text": "Clicks bubble up to the `<ul>`, so it also works for `<li>` items added later"
      },
      {
       "key": "C",
       "text": "It makes the clicks run faster than the CPU"
      },
      {
       "key": "D",
       "text": "Listeners on `<li>` elements are not allowed"
      }
     ],
     "answer": "B",
     "type": "Recall",
     "explanation": "Delegation: the click bubbles up to the parent; one listener on the parent covers all children, even ones added later. Use `e.target` to see which one."
    },
    {
     "n": 30,
     "stem": "What does this print?\n```\n// <li id=\"t\" data-trail-id=\"7\">Knox</li>\nconst li = document.querySelector(\"#t\");\nconsole.log(li.dataset.trailId, typeof li.dataset.trailId);\n```",
     "options": [
      {
       "key": "A",
       "text": "`7 string`"
      },
      {
       "key": "B",
       "text": "`null object`"
      },
      {
       "key": "C",
       "text": "`undefined undefined`"
      },
      {
       "key": "D",
       "text": "`7 number`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "`data-trail-id` becomes `dataset.trailId` (kebab-case → camelCase). Attributes are ALWAYS text → \"7\" is a string."
    },
    {
     "n": 31,
     "stem": "What does this print?\n```\nlocalStorage.setItem(\"trail\", { name: \"Knox\" });\nconsole.log(localStorage.getItem(\"trail\"));\n```",
     "options": [
      {
       "key": "A",
       "text": "`Knox`"
      },
      {
       "key": "B",
       "text": "`[object Object]`"
      },
      {
       "key": "C",
       "text": "`{\"name\":\"Knox\"}`"
      },
      {
       "key": "D",
       "text": "`undefined`"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "localStorage only stores strings: the object becomes the text \"[object Object]\". Correct way: `JSON.stringify` when saving and `JSON.parse` when reading."
    },
    {
     "n": 32,
     "stem": "What does this print?\n```\nlocalStorage.setItem(\"trails\", JSON.stringify([\"Knox\", \"Myra\"]));\nconst t = JSON.parse(localStorage.getItem(\"trails\"));\nconsole.log(t.length);\n```",
     "options": [
      {
       "key": "A",
       "text": "`2`"
      },
      {
       "key": "B",
       "text": "`undefined`"
      },
      {
       "key": "C",
       "text": "`TypeError`"
      },
      {
       "key": "D",
       "text": "`15`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "stringify when saving + parse when reading = it's an array of 2 items again. (Without parse it would be the string `[\"Knox\",\"Myra\"]`, 15 characters.)"
    },
    {
     "n": 33,
     "stem": "In the browser DevTools, what does a **breakpoint** in the Sources panel do?",
     "options": [
      {
       "key": "A",
       "text": "Deletes that line from the file"
      },
      {
       "key": "B",
       "text": "Prints the line in the console every time it runs"
      },
      {
       "key": "C",
       "text": "Stops the page from loading CSS"
      },
      {
       "key": "D",
       "text": "Pauses the code on that line so you can inspect the values"
      }
     ],
     "answer": "D",
     "type": "Recall",
     "explanation": "A breakpoint pauses execution on that line so you can look at the variables. Messages and errors show up in the Console."
    }
   ]
  },
  {
   "id": "F",
   "title": "Bootstrap (Lecture 18)",
   "questions": [
    {
     "n": 34,
     "stem": "The window is 800px wide. How many cards fit in each row?\n```\n<div class=\"row\">\n  <div class=\"col-12 col-sm-6 col-lg-4\">Card</div>  <!-- ×6 -->\n</div>\n```",
     "options": [
      {
       "key": "A",
       "text": "4"
      },
      {
       "key": "B",
       "text": "1"
      },
      {
       "key": "C",
       "text": "2"
      },
      {
       "key": "D",
       "text": "3"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "At 800px: sm (≥576) applies, lg (≥992) doesn't yet. col-sm-6 = 6 of 12 columns → 2 per row."
    },
    {
     "n": 35,
     "stem": "What does the Bootstrap class `mb-4` do?",
     "options": [
      {
       "key": "A",
       "text": "Padding on the bottom, 4px"
      },
      {
       "key": "B",
       "text": "Margin on the bottom, size 4 (1.5rem)"
      },
      {
       "key": "C",
       "text": "Makes the element 4 columns wide"
      },
      {
       "key": "D",
       "text": "Margin on the left and right, size 4"
      }
     ],
     "answer": "B",
     "type": "Recall",
     "explanation": "m = margin, p = padding; t b s e x y = side (b = bottom); number 0–5 = size (4 = 1.5rem)."
    },
    {
     "n": 36,
     "stem": "Which class makes a wrapper that is **always** the full width of the window?",
     "options": [
      {
       "key": "A",
       "text": "`.container`"
      },
      {
       "key": "B",
       "text": "`.row`"
      },
      {
       "key": "C",
       "text": "`.col-12-full`"
      },
      {
       "key": "D",
       "text": "`.container-fluid`"
      }
     ],
     "answer": "D",
     "type": "Recall",
     "explanation": "`.container` has fixed max widths per breakpoint; `.container-fluid` is always 100%."
    },
    {
     "n": 37,
     "stem": "Clicking the button does nothing. Why?\n```\n<button data-bs-toggle=\"collapse\" data-bs-target=\"filters\">Filters</button>\n<div class=\"collapse\" id=\"filters\">...</div>\n```",
     "options": [
      {
       "key": "A",
       "text": "`.collapse` only works on links"
      },
      {
       "key": "B",
       "text": "The attribute must be `data-toggle`, not `data-bs-toggle`"
      },
      {
       "key": "C",
       "text": "A collapse needs `onclick` JavaScript"
      },
      {
       "key": "D",
       "text": "`data-bs-target` needs a selector: `\"#filters\"`"
      }
     ],
     "answer": "D",
     "type": "Find the bug",
     "explanation": "data-bs-target takes a CSS selector → `#filters`. Without the `#` Bootstrap looks for a `<filters>` element. No JS needed."
    }
   ]
  },
  {
   "id": "G",
   "title": "Asynchronous JavaScript (Lecture 19)",
   "questions": [
    {
     "n": 38,
     "stem": "What does this print, in order?\n```\nsetTimeout(() => console.log(\"a\"), 100);\nsetTimeout(() => console.log(\"b\"), 0);\nPromise.resolve().then(() => console.log(\"c\"));\nconsole.log(\"d\");\n```",
     "options": [
      {
       "key": "A",
       "text": "`a b c d`"
      },
      {
       "key": "B",
       "text": "`d b c a`"
      },
      {
       "key": "C",
       "text": "`d c b a`"
      },
      {
       "key": "D",
       "text": "`c d b a`"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "Order: 1) synchronous code (d) → 2) microtasks/promises (c) → 3) timers, the 0 ms one before the 100 ms one (b, a)."
    },
    {
     "n": 39,
     "stem": "What does this print?\n```\nPromise.resolve(2)\n  .then((n) => { n * 10; })\n  .then((v) => console.log(v));\n```",
     "options": [
      {
       "key": "A",
       "text": "`2`"
      },
      {
       "key": "B",
       "text": "`20`"
      },
      {
       "key": "C",
       "text": "`undefined`"
      },
      {
       "key": "D",
       "text": "`NaN`"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "The first `.then` has braces and no `return` → it passes `undefined` along."
    },
    {
     "n": 40,
     "stem": "A promise is still waiting for its result. What state is it in?",
     "options": [
      {
       "key": "A",
       "text": "rejected"
      },
      {
       "key": "B",
       "text": "resolved with `undefined`"
      },
      {
       "key": "C",
       "text": "pending"
      },
      {
       "key": "D",
       "text": "fulfilled"
      }
     ],
     "answer": "C",
     "type": "Recall",
     "explanation": "States: pending (waiting) → fulfilled (worked) or rejected (failed)."
    },
    {
     "n": 41,
     "stem": "What does this print?\n```\nasync function go() {\n  try {\n    await Promise.reject(new Error(\"offline\"));\n    console.log(\"A\");\n  } catch (e) {\n    console.log(\"B\", e.message);\n  } finally {\n    console.log(\"C\");\n  }\n}\ngo();\n```",
     "options": [
      {
       "key": "A",
       "text": "only `B offline`"
      },
      {
       "key": "B",
       "text": "`A` then `C`"
      },
      {
       "key": "C",
       "text": "`B offline` then `C`"
      },
      {
       "key": "D",
       "text": "`A`, `B offline`, `C`"
      }
     ],
     "answer": "C",
     "type": "Read the code",
     "explanation": "Awaiting a rejected promise jumps straight to catch (A never runs). finally always runs."
    }
   ]
  },
  {
   "id": "H",
   "title": "Fetch & JSON (Lecture 20)",
   "questions": [
    {
     "n": 42,
     "stem": "The server answers `/api/nope` with status 404. What does this print?\n```\ntry {\n  const res = await fetch(\"/api/nope\");\n  console.log(\"got\", res.status, res.ok);\n} catch (e) {\n  console.log(\"error\");\n}\n```",
     "options": [
      {
       "key": "A",
       "text": "`error`"
      },
      {
       "key": "B",
       "text": "`got 404 false`"
      },
      {
       "key": "C",
       "text": "`got 404 true`"
      },
      {
       "key": "D",
       "text": "`got undefined false`"
      }
     ],
     "answer": "B",
     "type": "Read the code",
     "explanation": "fetch only rejects when there's no response at all (network, CORS). A 404 RESOLVES normally with `ok === false` → that's why you check `if (!res.ok) throw ...`."
    },
    {
     "n": 43,
     "stem": "Which of these is valid JSON?",
     "options": [
      {
       "key": "A",
       "text": "`{'name': 'Knox', 'km': 3}`"
      },
      {
       "key": "B",
       "text": "`{\"name\": \"Knox\", \"km\": 3}`"
      },
      {
       "key": "C",
       "text": "`{name: \"Knox\", km: 3}`"
      },
      {
       "key": "D",
       "text": "`{\"name\": \"Knox\", \"km\": 3,}`"
      }
     ],
     "answer": "B",
     "type": "Recall",
     "explanation": "JSON: keys ALWAYS in DOUBLE quotes, strings in double quotes, no trailing comma."
    },
    {
     "n": 44,
     "stem": "Why does this print `undefined`?\n```\nconst res = await fetch(\"/api/trails\");   // a JSON array of 3 trails\nconst trails = res.json();\nconsole.log(trails.length);\n```",
     "options": [
      {
       "key": "A",
       "text": "`res.json()` returns a promise; it needs `await`"
      },
      {
       "key": "B",
       "text": "`fetch` needs a second argument"
      },
      {
       "key": "C",
       "text": "`res` must be parsed with `JSON.parse(res)`"
      },
      {
       "key": "D",
       "text": "JSON arrays don't have a `length`"
      }
     ],
     "answer": "A",
     "type": "Find the bug",
     "explanation": "There are TWO awaits: `await fetch(url)` and then `await res.json()`. Without the second, `trails` is a Promise (no `.length`)."
    },
    {
     "n": 45,
     "stem": "What does this print?\n```\nconsole.log(JSON.parse('{\"km\": 5}').km + 1);\n```",
     "options": [
      {
       "key": "A",
       "text": "`6`"
      },
      {
       "key": "B",
       "text": "`51`"
      },
      {
       "key": "C",
       "text": "`SyntaxError`"
      },
      {
       "key": "D",
       "text": "`NaN`"
      }
     ],
     "answer": "A",
     "type": "Read the code",
     "explanation": "JSON.parse turns text into an object: km is the NUMBER 5 (it's not quoted in the JSON). 5 + 1 = 6."
    }
   ]
  }
 ]
};
