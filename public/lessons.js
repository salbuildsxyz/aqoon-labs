// Course content. Every text is a [Somali, English] pair.
// T teach   Q question   B build the line from tiles   W write code
const T = (x, code) => ({ k: 'T', x, code });
const Q = (x, code, o, a, why) => ({ k: 'Q', x, code, o, a, why });
const B = (x, ans, extra, why) => ({ k: 'B', x, ans, extra, why });
const W = (x, start, want, sol, must) => ({ k: 'W', x, start, want, sol, must });

const UNITS = [
{ t: ['Setahay', 'Hello'], d: ['Kombiyuutarka u sheeg waxa uu muujiyo.', 'Tell the computer what to show.'], l: [
  { t: ['Koodhkaaga koowaad', 'Your first code'], s: [
    T(['Kombiyuutarku wuxuu sameeyaa waxa aad u sheegto. `print` waa eray Ingiriis ah oo ku leh: qoraalkan shaashadda ku tus.', 'A computer does what you tell it. `print` means: show this on the screen.'], 'print("Setahay!")'),
    Q(['Maxaa shaashadda ka soo muuqanaya?', 'What appears on the screen?'], 'print("Hodan")', ['Hodan', 'print', '"Hodan"'], 0, ['Calaamadaha "" waxay muujiyaan halka qoraalku ka bilaabmo iyo halka uu ku dhammaado. Shaashadda kama muuqdaan.', 'The quotes mark where the text starts and ends. They are not shown.']),
    B(['Dhis sadar muujinaya erayga Setahay.', 'Build a line that shows the word Setahay.'], ['print', '(', '"Setahay"', ')'], ['show'], ['Marka hore `print`, kadib waxa la muujinayo oo ku jira qaansooyin.', 'First `print`, then what to show inside brackets.']),
    W(['Hadda adigu qor. Muuji: Setahay Soomaaliya', 'Now you write it. Show: Setahay Soomaaliya'], 'print("")', 'Setahay Soomaaliya', 'print("Setahay Soomaaliya")'),
  ] },
  { t: ['Qoraalka', 'Text'], s: [
    T(['Qoraalku wuxuu had iyo jeer ku jiraa calaamadaha "". La\'aantood, Python wuxuu u malaynayaa inuu yahay amar.', 'Text always sits inside quotes "". Without them, Python thinks it is a command.'], 'print("Shaah iyo canjeero")'),
    Q(['Sadarkee sax ah?', 'Which line is correct?'], '', ['print(Shaah)', 'print("Shaah")', 'print("Shaah)'], 1, ['Labada dhinacba calaamad geli.', 'Put a quote mark on both sides.']),
    T(['Waxaad laba qoraal ku xiri kartaa `+`. Meesha bannaan adigu waa inaad gelisaa.', 'You can join two texts with `+`. You have to add the space yourself.'], 'print("Subax " + "wanaagsan")'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'print("bad" + "da")', ['bad da', 'badda', 'bad+da'], 1, ['`+` wuxuu isku dhejiyaa qoraalka, meel bannaanna ma geliyo.', '`+` sticks the texts together and adds no space.']),
    W(['Koodhkan qalad baa ku jira. Sax si uu u muujiyo: Shaah kulul', 'This code has a mistake. Fix it so it shows: Shaah kulul'], 'print("Shaah kulul)', 'Shaah kulul', 'print("Shaah kulul")'),
  ] },
  { t: ['Kala horreynta', 'Order'], s: [
    T(['Python wuxuu koodhka u akhriyaa sadar sadar, kor ilaa hoos. `print` kastaa wuxuu bilaabaa sadar cusub.', 'Python reads code line by line, from top to bottom. Each `print` starts a new line.'], 'print("Kow")\nprint("Laba")\nprint("Saddex")'),
    Q(['Erayga ugu dambeeya ee soo baxa waa kee?', 'Which word comes out last?'], 'print("Berbera")\nprint("Muqdisho")\nprint("Kismaayo")', ['Berbera', 'Muqdisho', 'Kismaayo'], 2, ['Sadarka ugu hooseeya ayaa ugu dambeeya.', 'The bottom line runs last.']),
    T(['Wixii ka dambeeya `#` waa faallo. Dadka ayaa loo qoraa, Python-na wuu iska dhaafaa.', 'Anything after `#` is a comment. It is for people, and Python skips it.'], '# Tani waa faallo\nprint("Galab wanaagsan")'),
    Q(['Immisa sadar ayaa soo baxaya?', 'How many lines come out?'], 'print("Geel")\n# print("Lo")\nprint("Ari")', ['1', '2', '3'], 1, ['Sadarka `#` ku bilaabma ma shaqeeyo.', 'The line that starts with `#` does not run.']),
    W(['Laba sadar muuji: marka hore Kow, kadib Laba.', 'Show two lines: first Kow, then Laba.'], '', 'Kow\nLaba', 'print("Kow")\nprint("Laba")'),
  ] },
] },
{ t: ['Doorsoomayaal', 'Variables'], d: ['Xusuusta kombiyuutarka wax ku kaydi.', "Save things in the computer's memory."], l: [
  { t: ['Sanduuq magac leh', 'A box with a name'], s: [
    T(['Doorsoome (`variable`) waa sida sanduuq magac leh. Wax baad ku riddaa, kadibna magaca ayaad ku soo qaadataa.', 'A `variable` is like a box with a name. You put something in, then use the name to get it back.'], 'magac = "Caasha"\nprint(magac)'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'magaalo = "Hargeysa"\nprint(magaalo)', ['magaalo', 'Hargeysa', '"magaalo"'], 1, ['`magaalo` calaamado kuma jiro, markaa Python wuxuu soo qaadayaa waxa ku jira.', '`magaalo` has no quotes, so Python fetches what is inside it.']),
    B(['Doorsoome `da` la yiraahdo geli tirada 12.', 'Put the number 12 in a variable called `da`.'], ['da', '=', '12'], ['==', '"da"'], ['Magacu wuu horreeyaa, kadib `=`, kadib qiimaha.', 'Name first, then `=`, then the value.']),
    Q(['Hadda maxaa soo baxaya?', 'What comes out now?'], 'qiimo = 5\nqiimo = 8\nprint(qiimo)', ['5', '8', '13'], 1, ['Qiimaha cusub ayaa kii hore beddela.', 'The new value replaces the old one.']),
    W(['Samee doorsoome `cunto` la yiraahdo oo ay ku jirto Bariis, kadibna muuji.', 'Create a variable called `cunto` that holds Bariis, then show it.'], 'cunto = \n', 'Bariis', 'cunto = "Bariis"\nprint(cunto)', 'cunto\\s*=[\\s\\S]*print\\(\\s*cunto\\s*\\)'),
  ] },
  { t: ['Xisaab', 'Maths'], s: [
    T(['Tirooyinku calaamado uma baahna. `+` waa isku dar, `-` waa ka jar, `*` waa ku dhufo, `/` waana u qaybi.', 'Numbers need no quotes. `+` adds, `-` subtracts, `*` multiplies and `/` divides.'], 'print(6 * 4)\nprint(10 / 4)'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'print("2" + "3")', ['5', '23', '2 + 3'], 1, ['Kuwani waa qoraal maadaama ay calaamado ku jiraan. Waa la isku dhejiyaa.', 'These are text because they are in quotes, so they get stuck together.']),
    Q(['Waa immisa?', 'How much is it?'], 'print(2 + 3 * 4)', ['20', '14', '24'], 1, ['Ku dhufashadu way horraysaa: 3 × 4 = 12, kadib + 2.', 'Multiplication goes first: 3 × 4 = 12, then + 2.']),
    B(['Xisaabi qiimaha guud: 3 koob oo shaah ah, midkiiba waa `qiimo`.', 'Work out the total: 3 cups of tea, each costing `qiimo`.'], ['guud', '=', '3', '*', 'qiimo'], ['x', '+'], ['Ku dhufashada waxaa loo qoraa `*`, maaha x.', 'Multiply is written `*`, not x.']),
    W(['Geel 7 ah ayaa jiray, 5 kale ayaa yimid. Python ha xisaabiyo, muujina wadarta.', 'There were 7 camels and 5 more came. Let Python do the sum and show the total.'], 'geel = 7\n', '12', 'geel = 7\nprint(geel + 5)', '\\+'),
  ] },
  { t: ['Qoraal iyo tiro', 'Text and numbers together'], s: [
    T(['Haddii aad `f` ka hor geliso calaamadda, waxaad doorsoome dhex gelin kartaa qoraalka adigoo isticmaalaya `{}`.', 'Put an `f` before the quotes and you can place a variable inside the text with `{}`.'], 'magac = "Axmed"\nda = 14\nprint(f"{magac} waa {da} jir")'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'x = 3\nprint(f"Waxaan hayaa {x} buug")', ['Waxaan hayaa {x} buug', 'Waxaan hayaa 3 buug', 'Waxaan hayaa x buug'], 1, ['`{x}` waxaa lagu beddelayaa waxa ku jira x.', '`{x}` is replaced by what x holds.']),
    Q(['Maxaa ka maqan?', 'What is missing here?'], 'magac = "Hodan"\nprint("Setahay {magac}")', [['Xarafka f', 'The letter f'], ['Qaanso', 'A bracket'], ['Waxba', 'Nothing']], 0, ['`f` la\'aanteed, `{magac}` sidiisa ayuu u soo baxayaa.', 'Without `f`, it prints `{magac}` exactly as written.']),
    W(['Isticmaal f"..." si aad u muujiso: Hodan waxay jirtaa 11', 'Use f"..." to show: Hodan waxay jirtaa 11'], 'magac = "Hodan"\nda = 11\n', 'Hodan waxay jirtaa 11', 'magac = "Hodan"\nda = 11\nprint(f"{magac} waxay jirtaa {da}")', 'f["\'].*\\{'),
  ] },
] },
{ t: ['Go’aan', 'Decisions'], d: ['Koodhku ha doorto waxa xiga.', 'Let the code choose what happens next.'], l: [
  { t: ['Run ama been', 'True or false'], s: [
    T(['Python su\'aalo waad weydiin kartaa. Jawaabtu waa `True` (run) ama `False` (been).', 'You can ask Python questions. The answer is `True` or `False`.'], 'print(10 > 3)\nprint(2 > 8)'),
    Q(['Waa run mise waa been?', 'True or false?'], 'print(5 == 5)', ['True', 'False'], 0, ['`==` wuxuu weydiinayaa: labadu ma isku mid baa?', '`==` asks: are these two the same?']),
    Q(['Maxay ku kala duwan yihiin `=` iyo `==`?', 'What is the difference between `=` and `==`?'], '', [['Isku mid', 'They are the same'], ['`=` wuu kaydiyaa, `==` wuu isbarbardhigaa', '`=` saves, `==` compares'], ['`==` waa xisaab', '`==` is maths']], 1, ['`da = 12` wuu kaydiyaa. `da == 12` waa su\'aal.', '`da = 12` saves. `da == 12` is a question.']),
    B(['Weydii: `da` ma ka weyn yahay ama ma la mid yahay 18?', 'Ask: is `da` greater than or equal to 18?'], ['da', '>=', '18'], ['=>', '='], ['Marka hore `>`, kadib `=`.', 'First `>`, then `=`.']),
    W(['Samee `dhibco = 7`, kadib muuji jawaabta: dhibco ma ka badan yihiin 5?', 'Make `dhibco = 7`, then show the answer to: is dhibco more than 5?'], 'dhibco = 7\n', 'True', 'dhibco = 7\nprint(dhibco > 5)', '>'),
  ] },
  { t: ['Haddii', 'If'], s: [
    T(['`if` waa "haddii". `else` waa "haddii kale". Sadarka hoose waxaa gudaha loo riixaa 4 meel oo bannaan.', '`if` runs code only when something is true. `else` covers every other case. The line below is indented by 4 spaces.'], 'roob = True\nif roob:\n    print("Dallad qaado")\nelse:\n    print("Dibadda ku ciyaar")'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'lacag = 3\nif lacag >= 5:\n    print("Iibso")\nelse:\n    print("Sug")', ['Iibso', 'Sug', ['Labadaba', 'Both']], 1, ['3 kama weyna 5, markaa `else` ayaa shaqeeya.', '3 is not 5 or more, so `else` runs.']),
    B(['Dhis sadarka: haddii da ka yar yahay 10', 'Build the line: if da is less than 10'], ['if', 'da', '<', '10', ':'], ['>', 'else'], ['Sadarka `if` wuxuu had iyo jeer ku dhammaadaa `:`.', 'An `if` line always ends with `:`.']),
    Q(['Maxaa qaldan?', 'What is wrong?'], 'if 5 > 2:\nprint("Haa")', [['Sadarka 2 gudaha looma riixin', 'Line 2 is not indented'], ['5 kama weyna 2', '5 is not more than 2'], ['Waxba', 'Nothing']], 0, ['Python wuxuu meelaha bannaan ku gartaa waxa hoos yimaada `if`.', 'Python uses the spaces to know what belongs to the `if`.']),
    W(['Haddii `da` ay tahay 13 ama ka badan, muuji Haa. Haddii kale, muuji Maya.', 'If `da` is 13 or more, show Haa. Otherwise show Maya.'], 'da = 15\n', 'Haa', 'da = 15\nif da >= 13:\n    print("Haa")\nelse:\n    print("Maya")', 'if[\\s\\S]*else'),
  ] },
  { t: ['Doorashooyin badan', 'More choices'], s: [
    T(['`elif` waa "haddii kale oo..." Waxaad ku dari kartaa inta aad rabto. Kan ugu horreeya ee run ah kaliya ayaa shaqeeya.', '`elif` means "or else, if...". Add as many as you like. Only the first true one runs.'], 'saac = 14\nif saac < 12:\n    print("Subax wanaagsan")\nelif saac < 18:\n    print("Galab wanaagsan")\nelse:\n    print("Habeen wanaagsan")'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'x = 95\nif x > 50:\n    print("A")\nelif x > 90:\n    print("B")', ['A', 'B', 'A B'], 0, ['95 > 50 waa run, markaa halkaas ayuu ku istaagaa.', '95 > 50 is true, so it stops there.']),
    T(['`and` waa "iyo": labaduba run waa inay noqdaan. `or` waa "ama": mid keliya ayaa ku filan.', '`and` needs both to be true. `or` needs only one.'], 'da = 12\nprint(da > 10 and da < 15)\nprint(da > 20 or da == 12)'),
    W(['`heerkul` waa 35. Ka badan 30: muuji Kulayl. Ka badan 20: muuji Fiican. Haddii kale: Qabow.', '`heerkul` is 35. Over 30: show Kulayl. Over 20: show Fiican. Otherwise: Qabow.'], 'heerkul = 35\n', 'Kulayl', 'heerkul = 35\nif heerkul > 30:\n    print("Kulayl")\nelif heerkul > 20:\n    print("Fiican")\nelse:\n    print("Qabow")', 'if[\\s\\S]*elif[\\s\\S]*else'),
  ] },
] },
{ t: ['Ku celcelin', 'Repeating'], d: ['Shaqada badan kombiyuutarka u daa.', 'Leave the repeated work to the computer.'], l: [
  { t: ['Wareegga for', 'The for loop'], s: [
    T(['`for` wuxuu koodhka ku celiyaa. `range(3)` wuxuu bixiyaa 0, 1, 2. Tirintu waxay ka bilaabataa eber.', '`for` repeats code. `range(3)` gives 0, 1, 2. Counting starts at zero.'], 'for i in range(3):\n    print(i)'),
    Q(['Immisa jeer ayay Setahay soo baxaysaa?', 'How many times does Setahay come out?'], 'for i in range(4):\n    print("Setahay")', ['3', '4', '5'], 1, ['0, 1, 2, 3 waa afar jeer.', '0, 1, 2, 3 is four times.']),
    B(['Dhis sadar 10 jeer wax ku celinaya.', 'Build a line that repeats something 10 times.'], ['for', 'i', 'in', 'range(10)', ':'], ['if', 'range(9)'], ['`for i in range(10):` waa 10 jeer.', '`for i in range(10):` runs 10 times.']),
    T(['Tirada bilowga waad dooran kartaa. Tirada dambe kuma jirto.', 'You can choose where to start. The last number is not included.'], 'for i in range(1, 4):\n    print(i)'),
    W(['Isticmaal `for` si aad 3 jeer u muujiso Xiddig.', 'Use `for` to show Xiddig 3 times.'], '', 'Xiddig\nXiddig\nXiddig', 'for i in range(3):\n    print("Xiddig")', 'for'),
  ] },
  { t: ['Liisas', 'Lists'], s: [
    T(['Liisku wuxuu hal doorsoome ku hayaa waxyaabo badan. Shayga koowaad waa lambarka `0`.', 'A list holds many things in one variable. The first item is number `0`.'], 'miro = ["muus", "cambe", "babaay"]\nprint(miro[0])\nprint(len(miro))'),
    Q(['Maxaa soo baxaya?', 'What comes out?'], 'maalmo = ["Sabti", "Axad", "Isniin"]\nprint(maalmo[1])', ['Sabti', 'Axad', 'Isniin'], 1, ['0 waa Sabti, 1 waa Axad.', '0 is Sabti, 1 is Axad.']),
    T(['`for` wuxuu mid mid u mari karaa liiska. `append` shay cusub ayuu ku daraa.', '`for` can go through a list one by one. `append` adds a new item.'], 'saaxiibo = ["Hodan", "Axmed"]\nsaaxiibo.append("Caasha")\nfor s in saaxiibo:\n    print("Setahay", s)'),
    Q(['Shayga labaad sidee loo helaa?', 'How do you get the second item?'], '', ['miro[2]', 'miro[1]', 'miro(1)'], 1, ['Tirintu waxay ka bilaabataa 0, markaa kan labaad waa 1.', 'Counting starts at 0, so the second is 1.']),
    W(['Isticmaal `for` si aad shay kasta sadar gaar ah ugu muujiso.', 'Use `for` to show each item on its own line.'], 'suuq = ["hilib", "caano", "bariis"]\n', 'hilib\ncaano\nbariis', 'suuq = ["hilib", "caano", "bariis"]\nfor s in suuq:\n    print(s)', 'for'),
  ] },
  { t: ['Hawlo', 'Functions'], s: [
    T(['Hawl (`function`) waa koodh magac leh oo aad mar kasta wici karto. `def` ayaa lagu sameeyaa.', 'A `function` is code with a name that you can call any time. `def` creates one.'], 'def setahay(magac):\n    print("Setahay", magac)\n\nsetahay("Hodan")\nsetahay("Axmed")'),
    Q(['Immisa sadar ayaa soo baxaya?', 'How many lines come out?'], 'def cod():\n    print("Mooh")\n\ncod()\ncod()', ['1', '2', '3'], 1, ['Hawsha laba jeer ayaa la wacay.', 'The function is called twice.']),
    T(['`return` jawaab ayuu kuu soo celiyaa, si aad meel kale ugu isticmaasho.', '`return` hands an answer back so you can use it somewhere else.'], 'def labanlaab(x):\n    return x * 2\n\nprint(labanlaab(6))'),
    B(['Dhis sadarka bilaabaya hawl `wadar` la yiraahdo.', 'Build the line that starts a function called `wadar`.'], ['def', 'wadar', '(', 'a', ',', 'b', ')', ':'], ['for'], ['`def`, magaca, qaansooyinka, kadib `:`.', '`def`, the name, the brackets, then `:`.']),
    W(['Dhammee hawsha si ay u soo celiso a + b.', 'Finish the function so it returns a + b.'], 'def wadar(a, b):\n    \n\nprint(wadar(4, 9))', '13', 'def wadar(a, b):\n    return a + b\n\nprint(wadar(4, 9))', 'return'),
  ] },
] },
{ t: ['AI', 'AI'], d: ['Faham AI, si fiican u weydii, jawaabtana hubi.', 'Understand AI, ask it well and check its answers.'], l: [
  { t: ['AI maxay tahay?', 'What is AI?'], s: [
    T(['AI waa barnaamij tusaalooyin badan wax ka bartay. Aaladda qoraalka ee AI waxay malayso ereyga xiga ee ku habboon, iyadoo ku salaynaysa wixii ay hore u aragtay.', 'AI is a program that learned from many examples. A text AI predicts which word fits next, based on what it has seen before.']),
    Q(['Sidee AI wax u baratay?', 'How did AI learn?'], '', [['Tusaalooyin badan', 'From many examples'], ['Waa qof dhab ah', 'It is a real person'], ['Internet-ka ayay aragtaa oo keliya', 'It only looks things up online']], 0, ['Tusaalooyin ayay qaabab ka baratay.', 'It learned patterns from examples.']),
    T(['Tani waa malayn yar oo fudud. Koodhku wuxuu eegayaa ereyga ugu badan ee hore u soo baxay. AI-da dhabta ahi aad bay uga weyn tahay, laakiin fikraddu waa isku dhow.', 'Here is a tiny prediction. The code picks the word it has seen most often. Real AI is far bigger, but the idea is related.'], 'arag = ["wanaagsan", "wanaagsan", "hore"]\nif arag.count("wanaagsan") > arag.count("hore"):\n    print("Subax wanaagsan")\nelse:\n    print("Subax hore")'),
    Q(['Maxaa dhacaya haddii tusaalooyinku khaldan yihiin?', 'What happens if the examples are wrong?'], '', [['Waxba', 'Nothing'], ['AI sidoo kale way khaldami kartaa', 'The AI can be wrong too'], ['AI way is saxdaa', 'The AI corrects itself']], 1, ['AI waxay la mid tahay waxa ay ka baratay.', 'An AI is shaped by what it learned from.']),
  ] },
  { t: ['Si fiican u weydii', 'Ask it well'], s: [
    T(['Waxa aad AI u qorto waxaa la yiraahdaa `prompt`. Prompt fiican wuxuu sheegaa: waxa aad rabto, cidda ay tahay, iyo sida ay jawaabtu u ekaato.', 'What you write to an AI is called a `prompt`. A good one says what you want, who it is for, and what the answer should look like.']),
    Q(['Kee baa ugu fiican?', 'Which one is best?'], '', [['Python', 'Python'], ['I caawi', 'Help me'], ['Ii sharax for loop. Waxaan ahay bilow, Af-Soomaali ku qor, hal tusaale oo gaaban sii.', 'Explain a for loop. I am a beginner, write in Somali, give one short example.']], 2, ['Wuxuu sheegayaa mowduuca, heerka, luqadda iyo qaabka.', 'It gives the topic, the level, the language and the format.']),
    Q(['Koodhkaagu wuu qaldan yahay. Maxaad AI u dirtaa?', 'Your code is broken. What do you send the AI?'], '', [['"Ma shaqaynayo"', '"It does not work"'], ['Koodhka, qaladka, iyo waxa aad filaysay', 'The code, the error, and what you expected'], ['Sawir kombiyuutarka', 'A photo of the computer']], 1, ['Saddexdaas ayaa AI siiya wax ay ku shaqayso.', 'Those three give the AI something to work with.']),
    W(['Koodhkan prompt ayuu dhisayaa. Beddel `mowduuc` si uu u noqdo liis, kadib socodsii.', 'This code builds a prompt. Change `mowduuc` to liis, then run it.'], 'mowduuc = "..."\nprint(f"Ii sharax {mowduuc} si fudud, hal tusaale sii.")', 'Ii sharax liis si fudud, hal tusaale sii.', 'mowduuc = "liis"\nprint(f"Ii sharax {mowduuc} si fudud, hal tusaale sii.")'),
  ] },
  { t: ['Hubi jawaabta', 'Check the answer'], s: [
    T(['AI waxay si kalsooni leh u oran kartaa wax aan sax ahayn. Koodhka ay ku siiso socodsii, xaqiiqadana meel kale ka hubi.', 'AI can say wrong things with confidence. Run the code it gives you, and check facts somewhere else.']),
    Q(['AI waxay sheegtay in koodhkani muujinayo 1, 2, 3. Ma saxan tahay?', 'An AI says this code shows 1, 2, 3. Is it right?'], 'for i in range(3):\n    print(i)', [['Haa', 'Yes'], ['Maya, waa 0, 1, 2', 'No, it is 0, 1, 2']], 1, ['`range(3)` wuxuu ka bilaabmaa 0. Adigaa ka saxay AI-da!', '`range(3)` starts at 0. You just corrected an AI!']),
    Q(['Maxaan AI marna la wadaagin?', 'What should you never share with an AI?'], '', [['Su\'aal xisaab ah', 'A maths question'], ['Furaha sirta ah iyo cinwaanka guriga', 'Your password and home address'], ['Koodhka casharka', 'Code from a lesson']], 1, ['Xogta gaarka ah adiga ayay kuu gaar tahay.', 'Private information stays with you.']),
    W(['AI ayaa koodhkan qortay si ay 1 ilaa 3 u muujiso, laakiin waa qalad. Sax.', 'An AI wrote this to show 1 to 3, but it is wrong. Fix it.'], 'for i in range(3):\n    print(i)', '1\n2\n3', 'for i in range(1, 4):\n    print(i)', 'for'),
  ] },
] },
];
if (typeof module !== 'undefined') module.exports = UNITS;
