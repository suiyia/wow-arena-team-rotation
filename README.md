# WoW Arena Browser · 2v2 team rotation

A standalone companion to [WoW Arena Browser](https://wowarenabrowser.com/).

Organize three rounds for four players so that every pair plays on the same side once.

![2v2 team rotation cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

In round one Ada teams up with Bo. She switches to Cy and then Di. The remaining two players form the opposing team each time. Every player has three teammates and faces each opponent twice. The schedule works locally with nicknames only.

| Input | Example |
| --- | --- |
| Four distinct player nicknames | `Ada, Bo, Cy, Di` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('Ada, Bo, Cy, Di');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.
