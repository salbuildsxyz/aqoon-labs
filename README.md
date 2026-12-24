# Aqoon Labs

**Free, playful coding and AI lessons for Somalis everywhere, at any age.**

*Aqoon* means knowledge in Somali. Not enough Somalis know how to use AI yet, and most ways to learn assume you already read English well. Aqoon Labs teaches beginner Python and AI basics in Somali and English, led by Geeley, a Somali giraffe who teaches.

![Aqoon Labs](public/og.png)

## What it does

- 15 short lessons in five units, from a first `print` to checking an AI's answers
- Lessons in Somali and English, with menus also in Arabic, Swedish, Italian and Finnish
- A playground that runs beginner Python and explains mistakes in Somali or English
- Installs on a phone and works offline after the first visit
- No accounts, no ads and no tracking. Progress stays on the learner's device

## How it works

Plain HTML, CSS and JavaScript, with no framework.

| File | What's in it |
|---|---|
| `public/lessons.js` | Every lesson, as `[Somali, English]` pairs |
| `public/i18n.js` | Menus and code words in six languages |
| `public/py.js` | A small Python interpreter: lexer, parser, evaluator and bilingual errors |
| `public/app.js` | The lesson player, Geeley's animations, the water and the night sky |
| `public/sw.js` | Offline support |
| `build.mjs` | Fills in the site address and the offline file list |

`py.js` covers what the lessons teach (variables, maths, f-strings, `if`, loops, lists, dictionaries and functions). It isn't full Python.

## Run it

Needs Node 20.12 or newer. There are no packages to install.

```
node test.mjs     # checks every example and solution
node build.mjs    # builds the site into dist/
npx serve dist    # opens it on your computer
```

## Who made it

Created by **Salman Abdullahi**, a computer science student.

## Credits

Fonts: Gabarito, Atkinson Hyperlegible Next and Mono, Baloo Bhaijaan 2 (SIL Open Font License). Smooth scrolling: [Lenis](https://github.com/darkroomengineering/lenis) (MIT).
