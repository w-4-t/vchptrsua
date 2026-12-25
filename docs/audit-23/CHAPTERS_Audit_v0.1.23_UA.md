# CHAPTERS Companion 0.1.23 · Аудит української версії

Перевірено всі 27 наборів Companion 0.1.22. Нових сюжетних матеріалів немає. Змінено 367 текстових блоків на 294 картках у 24 наборах. 176 із цих змін стосуються лише лапок. Кількість змінених блоків не дорівнює кількості механічних помилок.

## Що переглянути у своїй кампанії

Якщо ви нарахували нагороду кожному гравцеві, перерахуйте її один раз на всю котерію. Враховуйте лише ті гілки, які ви пройшли. Оновлення не змінює записи гравців.

| Де | Правило |
|---|---|
| Перша інтерлюдія, сторінка 1 | 5 BOONS загалом |
| Глава 6, №40 | 1 STATUS загалом. Раніше в інструкції зникла й назва ресурсу |
| Ancient Paths I, №2, 3, 4 | 1 STATUS за виконану команду |
| Banu Haqim II, №40, 41, 44 | 1 STATUS за виконану команду |
| Глава 13, №15 | 1 STATUS загалом |
| Banu Haqim I, №150 | Дозвіл зберегти понад три картки стосується отриманих ITEM. Вказівку щодо CLUE №3 та №4 збережено окремо |
| Banu Haqim I, №9 та Banu Haqim II, №29, 30, 49 | Умова залежить від поля зору NPC |

Номери взято з поля n картки. Для однозначного пошуку в журналі наведено також ID. Нагороди XP із EACH залишаються індивідуальними.

## Перевірки

- Зіставлено 2 265 карток з англійськими вебшаблонами архіву CHAPTERS_EN_DE_Interlude_II_PARTIAL.zip. Для кожного шаблону враховано лише змінні, які він показує. Збіглися порядок та ідентифікатори 12 096 вставок, а також 2 864 внутрішні переходи. Згадка про E.113 у примітці E.116 глави 12 лишається довідковою.
- Порівняно 19 468 текстових блоків EN та UK за розташуванням, абзацами й символами. Окремо перевірено числа в командах, назви навичок у перевірках, розподіл 85 нагород і 37 позицій інвентарю Алекса. Для часу використано 24-годинний формат.
- У Chromium перевірено кожну українську картку на ширинах 320, 420 та 1280 px. Перевірки охопили наявність текстових блоків і переходів, переповнення, рамки та випадки дуже низького контрасту на суцільному тлі. Після виправлень ці тести пройшли на всіх трьох ширинах.
- Відновлено три окремі вставки персонажів в інтерлюдії та вставку Енцо в Ancient Paths I. Виправлено оформлення 834 пунктирних рамок, вкладених умов у главі 9, модифікаторів у главах 12 і 13, нагороди BOONS, кнопки Алекса й блоку зі штрафом Тореадора.

## Межі перевірки

Темну тему й адаптивну верстку збережено. Автоматична перевірка всіх карток не охоплює ручного порівняння кожного речення чи кожного пікселя з оригінальним застосунком. Повну кампанію не розігрували. Окремі PDF правил і ще не додані до Companion набори не входили до аудиту. У вихідному комплекті відсутні сім ілюстрацій розділювачів і зображення Алекса. Перелік є в data/assets-missing.json. Раніше відтворені з координат схеми збережено.

## Повторна перевірка

У каталозі застосунку виконайте `python docs/audit-23/check.py` у Python 3.10+. Якщо додати шлях до початкового ZIP як аргумент, скрипт порівняє порядок вставок і переходи із сирими даними оригіналу. У docs/audit-23 є журнал changes.json і результати browser.json.

## Журнал за наборами

| Набір | Карток у наборі | Карток із правками тексту | Блоків із правками | Лише лапки |
|---|---:|---:|---:|---:|
| Brujah | 19 | 1 | 1 | 0 |
| Gangrel | 24 | 4 | 5 | 5 |
| Malkavian | 62 | 6 | 10 | 6 |
| Nosferatu | 27 | 13 | 18 | 9 |
| Toreador | 57 | 23 | 26 | 22 |
| Tremere | 83 | 17 | 22 | 22 |
| Ventrue | 79 | 22 | 29 | 26 |
| Caitiff | 45 | 6 | 7 | 6 |
| Campaign Introduction | 5 | 0 | 0 | 0 |
| Chapter 1 | 130 | 65 | 80 | 80 |
| Chapter 2 | 120 | 0 | 0 | 0 |
| Chapter 3 | 33 | 0 | 0 | 0 |
| Chapter 4 | 106 | 2 | 2 | 0 |
| Chapter 5 | 80 | 2 | 2 | 0 |
| Chapter 6 | 31 | 3 | 5 | 0 |
| Interlude I | 3 | 2 | 2 | 0 |
| Chapter 7 | 64 | 2 | 2 | 0 |
| Ancient Paths I | 116 | 8 | 8 | 0 |
| Ancient Paths II | 77 | 1 | 1 | 0 |
| Banu Haqim I | 77 | 12 | 14 | 0 |
| Banu Haqim II | 114 | 26 | 28 | 0 |
| Chapter 8 | 97 | 8 | 9 | 0 |
| Chapter 9 | 99 | 4 | 10 | 0 |
| Chapter 10 | 72 | 3 | 7 | 0 |
| Chapter 11 | 198 | 13 | 18 | 0 |
| Chapter 12 | 212 | 28 | 34 | 0 |
| Chapter 13 | 235 | 23 | 27 | 0 |

## Журнал змін зі спойлерами

### Brujah

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 10 | 6516d650838075da23be3e14 | DISCARD THE “PUNCH”  COMBAT CARD TO GAIN 2 MOVEMENT | СКИНЬ «УДАР КУЛАКОМ» — БОЙОВУ КАРТКУ, ЩОБ ОТРИМАТИ 2 ДО MOVEMENT | СКИНЬ «PUNCH» — БОЙОВУ КАРТКУ, ЩОБ ОТРИМАТИ 2 ДО MOVEMENT |

### Gangrel

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 651ef7d8838075da23c003e7 | MOVE YOUR CHARACTER TO A HEX ADJACENT TO “Uncanny Soldier” #1 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Uncanny Soldier” #1 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Uncanny Soldier» #1 |
| 2 | 651ef7ec838075da23c00415 | SET YOUR CHARACTER, AND “Uncanny Soldier” #1 ON THE DESIGNATED HEXES | ПОСТАВ СВОГО ПЕРСОНАЖА ТА «Uncanny Soldier” #1 НА ПОЗНАЧЕНІ ГЕКСИ | ПОСТАВ СВОГО ПЕРСОНАЖА ТА «Uncanny Soldier» #1 НА ПОЗНАЧЕНІ ГЕКСИ |
| 2 | 651ef7ec838075da23c00415 | TAKE THE “Kitchen Knife” #41 ITEM CARD | ВІЗЬМИ «Kitchen Knife” #41  — КАРТКУ ITEM | ВІЗЬМИ «Kitchen Knife» #41  — КАРТКУ ITEM |
| 3 | 651ef7fc838075da23c0043c | SET YOUR CHARACTER, AND “Uncanny Soldier” #1 ON THE DESIGNATED HEXES | ПОСТАВ СВОГО ПЕРСОНАЖА ТА «Uncanny Soldier” #1 НА ПОЗНАЧЕНІ ГЕКСИ | ПОСТАВ СВОГО ПЕРСОНАЖА ТА «Uncanny Soldier» #1 НА ПОЗНАЧЕНІ ГЕКСИ |
| 17 | 651ef955838075da23c006c1 | IF “Uncanny Soldier” #1 DAMAGE TRACKER IS 8+ | ЯКЩО ПОКАЗНИК «Uncanny Soldier” #1 DAMAGE СТАНОВИТЬ 8+ | ЯКЩО ПОКАЗНИК «Uncanny Soldier» #1 DAMAGE СТАНОВИТЬ 8+ |

### Malkavian

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 5 | 651c7998838075da23bf191f | TAKE THE “DISTRACTED” #16 EFFECT CARD | ВІЗЬМИ «DISTRACTED” #16  — КАРТКУ EFFECT | ВІЗЬМИ «DISTRACTED» #16  — КАРТКУ EFFECT |
| 4 | 65201492838075da23c0d302 | TAKE THE “GAUCHE” #11 EFFECT CARD | ВІЗЬМИ «GAUCHE” #11  — КАРТКУ EFFECT | ВІЗЬМИ «GAUCHE» #11  — КАРТКУ EFFECT |
| 4 | 65201492838075da23c0d302 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 5 | 65201494838075da23c0d354 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 6 | 65201495838075da23c0d39d | TAKE THE “SHREWD” #14 EFFECT CARD | ВІЗЬМИ «SHREWD” #14  — КАРТКУ EFFECT | ВІЗЬМИ «SHREWD» #14  — КАРТКУ EFFECT |
| 6 | 65201495838075da23c0d39d | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 7 | 65201496838075da23c0d3e6 | TAKE THE “BRILLIANT MIND” #15 EFFECT CARD | ВІЗЬМИ «BRILLIANT MIND” #15  — КАРТКУ EFFECT | ВІЗЬМИ «BRILLIANT MIND» #15  — КАРТКУ EFFECT |
| 7 | 65201496838075da23c0d3e6 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 2 | 652016be838075da23c0d948 | SET YOUR CHARACTER, AND “Lydia Moscato” #2 ON THE DESIGNATED HEXES | ПОСТАВ СВОГО ПЕРСОНАЖА ТА «Lydia Moscato” #2 НА ПОЗНАЧЕНІ ГЕКСИ | ПОСТАВ СВОГО ПЕРСОНАЖА ТА «Lydia Moscato» #2 НА ПОЗНАЧЕНІ ГЕКСИ |
| 2 | 652016be838075da23c0d948 | READ “LYDIA MOSCATO” DIALOGUE D.1 | ПРОЧИТАЙ “ЛІДІЯ МОСКАТО” — ДІАЛОГ D.1 | ПРОЧИТАЙ «ЛІДІЯ МОСКАТО» — ДІАЛОГ D.1 |

### Nosferatu

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 3 | 651d81ba838075da23bf393d | TAKE THE “HOPELESS” #51 EFFECT CARD | ВІЗЬМИ «HOPELESS” #51  — КАРТКУ EFFECT | ВІЗЬМИ «HOPELESS» #51  — КАРТКУ EFFECT |
| 3 | 651d81ba838075da23bf393d | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 4 | 651d9edd838075da23bf7528 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 5 | 651dbff3838075da23bfa3c7 | TAKE THE “HOPELESS” #51 EFFECT CARD | ВІЗЬМИ «HOPELESS” #51  — КАРТКУ EFFECT | ВІЗЬМИ «HOPELESS» #51  — КАРТКУ EFFECT |
| 5 | 651dbff3838075da23bfa3c7 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 7 | 65b3c24ec8178fd604399d79 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 8 | 651dcb5a838075da23bfa689 | TAKE THE “ON THE PATH” #76 EFFECT CARD | ВІЗЬМИ «ON THE PATH” #76  — КАРТКУ EFFECT | ВІЗЬМИ «ON THE PATH» #76  — КАРТКУ EFFECT |
| 8 | 651dcb5a838075da23bfa689 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 9 | 651dccd8838075da23bfa703 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 10 | 651dcd68838075da23bfa76c | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 1 | 651ed049838075da23bfc96c | TAKE THE “MISTRUSTED” #28 EFFECT CARD | ВІЗЬМИ «MISTRUSTED” #28  — КАРТКУ EFFECT | ВІЗЬМИ «MISTRUSTED» #28  — КАРТКУ EFFECT |
| 1 | 651ed0fe838075da23bfca5f | WHEN YOU ARE ADJACENT TO “Homeless Man” #6 | КОЛИ ТИ ПОРУЧ ІЗ «Homeless Man” #6 | КОЛИ ТИ ПОРУЧ ІЗ «Homeless Man» #6 |
| 3 | 65b3de6ac8178fd6043b4d38 | START OVER FROM THE BEGINNING | START OVER FROM THE BEGINNING | ПОЧНІТЬ СПОЧАТКУ |
| 4 | 651ed113838075da23bfcad4 | REMOVE “Homeless Man” #6 FROM THE TILE | ПРИБЕРИ «Homeless Man” #6 З ТАЙЛА | ПРИБЕРИ «Homeless Man» #6 З ТАЙЛА |
| 4 | 651ed113838075da23bfcad4 | SET “Well Dressed Couple” #7 ON THE DESIGNATED HEX | ПОСТАВ «Well Dressed Couple” #7 НА ПОЗНАЧЕНИЙ ГЕКС | ПОСТАВ «Well Dressed Couple» #7 НА ПОЗНАЧЕНИЙ ГЕКС |
| 5 | 651ed11d838075da23bfcb11 | IF YOU ARE IN “Well Dressed Couple” #7 LINE OF SIGHT WITHOUT A STEALTH TOKEN | ЯКЩО ТИ ПЕРЕБУВАЄШ У ПОЛІ ЗОРУ «Well Dressed Couple” #7   БЕЗ ЖЕТОНА STEALTH | ЯКЩО ТИ ПЕРЕБУВАЄШ У ПОЛІ ЗОРУ «Well Dressed Couple» #7   БЕЗ ЖЕТОНА STEALTH |
| 6 | 651ed128838075da23bfcb4d | TAKE THE “POKER FACE” #31 EFFECT CARD | ВІЗЬМИ «POKER FACE” #31  — КАРТКУ EFFECT | ВІЗЬМИ «POKER FACE» #31  — КАРТКУ EFFECT |
| 6 | 651ed128838075da23bfcb4d | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |

### Toreador

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 15 | 652ff710779575d19d074a51 | GAIN 3 BOONS READ EVENT E.1 | ОТРИМАЙ 3 ПОСЛУГИ ПРОЧИТАЙ ПОДІЮ E.1 | ОТРИМАЙТЕ 3 BOONS ПРОЧИТАЙ ПОДІЮ E.1 |
| 5 | 651db0c6838075da23bf8432 | REMOVE “Ghoul” #8 FROM THE TILE | ПРИБЕРИ «Ghoul” #8 З ТАЙЛА | ПРИБЕРИ «Ghoul» #8 З ТАЙЛА |
| 7 | 651db0d4838075da23bf846b | REMOVE “Ghoul” #8 FROM THE TILE | ПРИБЕРИ «Ghoul” #8 З ТАЙЛА | ПРИБЕРИ «Ghoul» #8 З ТАЙЛА |
| 9 | 651db0ed838075da23bf84b0 | REMOVE “Ghoul” #8 FROM THE TILE | ПРИБЕРИ «Ghoul” #8 З ТАЙЛА | ПРИБЕРИ «Ghoul» #8 З ТАЙЛА |
| 10 | 651db0f4838075da23bf84d0 | REMOVE “Ghoul” #8 FROM THE TILE | ПРИБЕРИ «Ghoul” #8 З ТАЙЛА | ПРИБЕРИ «Ghoul» #8 З ТАЙЛА |
| 4 | 651db193838075da23bf865c | TAKE THE “RUDE” #10 EFFECT CARD | ВІЗЬМИ «RUDE” #10  — КАРТКУ EFFECT | ВІЗЬМИ «RUDE» #10  — КАРТКУ EFFECT |
| 6 | 651db195838075da23bf8699 | TAKE THE “RISIBLE” #34 EFFECT CARD | ВІЗЬМИ «RISIBLE” #34  — КАРТКУ EFFECT | ВІЗЬМИ «RISIBLE» #34  — КАРТКУ EFFECT |
| 7 | 651db196838075da23bf86b9 | TAKE THE “Blood Vial” #10 ITEM CARD | ВІЗЬМИ «Blood Vial” #10  — КАРТКУ ITEM | ВІЗЬМИ «Blood Vial» #10  — КАРТКУ ITEM |
| 7 | 651db196838075da23bf86b9 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 3 | 651db1f2838075da23bf87c2 | TAKE THE “Blood Vial” #10 ITEM CARD | ВІЗЬМИ «Blood Vial” #10  — КАРТКУ ITEM | ВІЗЬМИ «Blood Vial» #10  — КАРТКУ ITEM |
| 3 | 651db1f2838075da23bf87c2 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 5 | 651db71c838075da23bf882c | IF YOU HAVE THE “Hairpin” #62 ITEM CARD | ЯКЩО МАЄШ “Hairpin” #62 — КАРТКУ ITEM | ЯКЩО МАЄШ «Hairpin» #62 — КАРТКУ ITEM |
| 1 | 651db793838075da23bf89ae | IF “Ghoul” #8 IS ON THE TILE | ЯКЩО “Ghoul” #8 НА ТАЙЛІ | ЯКЩО «Ghoul» #8 НА ТАЙЛІ |
| 2 | 651db7fb838075da23bf8aca | TAKE THE “CLUMSY” #24 EFFECT CARD | ВІЗЬМИ «CLUMSY” #24  — КАРТКУ EFFECT | ВІЗЬМИ «CLUMSY» #24  — КАРТКУ EFFECT |
| 2 | 651db7fb838075da23bf8aca | DISCARD THE “Hairpin” #62 ITEM CARD | СКИНЬ “Hairpin” #62 КАРТКУ ITEM | СКИНЬ «Hairpin» #62 КАРТКУ ITEM |
| 4 | 651db7fe838075da23bf8b21 | DISCARD THE “Hairpin” #62 ITEM CARD | СКИНЬ “Hairpin” #62 КАРТКУ ITEM | СКИНЬ «Hairpin» #62 КАРТКУ ITEM |
| 6 | 651db800838075da23bf8b7c | READ “Alex Simard and his client” DIALOGUE D.1 | ПРОЧИТАЙ “Алекс Сімар і його клієнт” — ДІАЛОГ D.1 | ПРОЧИТАЙ «Алекс Сімар і його клієнт» — ДІАЛОГ D.1 |
| 9 | 651db804838075da23bf8c0c | REMOVE “Ghoul” #8 FROM THE TILE | ПРИБЕРИ «Ghoul” #8 З ТАЙЛА | ПРИБЕРИ «Ghoul» #8 З ТАЙЛА |
| 10 | 651db806838075da23bf8c3e | READ “Alex Simard” DIALOGUE D.1 | ПРОЧИТАЙ “Алекс Сімар” — ДІАЛОГ D.1 | ПРОЧИТАЙ «Алекс Сімар» — ДІАЛОГ D.1 |
| 1 | 651db956838075da23bf8da6 | TAKE THE “Hairpin” #62 ITEM CARD | ВІЗЬМИ «Hairpin” #62  — КАРТКУ ITEM | ВІЗЬМИ «Hairpin» #62  — КАРТКУ ITEM |
| 2 | 651db963838075da23bf8de5 | TAKE THE “Hairpin” #62 ITEM CARD | ВІЗЬМИ «Hairpin” #62  — КАРТКУ ITEM | ВІЗЬМИ «Hairpin» #62  — КАРТКУ ITEM |
| 4 | 651dbaf4838075da23bf925c | REMOVE “Ghoul” #8 FROM THE TILE | ПРИБЕРИ «Ghoul” #8 З ТАЙЛА | ПРИБЕРИ «Ghoul» #8 З ТАЙЛА |
| 5 | 651dbb01838075da23bf92b0 | IF “Ghoul” #8 IS NOT ON THE TILE | ЯКЩО “Ghoul” #8 НЕ НА ТАЙЛІ | ЯКЩО «Ghoul» #8 НЕ НА ТАЙЛІ |
| 7 | 651dbb15838075da23bf9346 | TAKE THE “ANALOG” #42 EFFECT CARD | ВІЗЬМИ «ANALOG” #42  — КАРТКУ EFFECT | ВІЗЬМИ «ANALOG» #42  — КАРТКУ EFFECT |
| 9 | 651dbb19838075da23bf945c | READ “Alex Simard and his client” DIALOGUE D.1 | ПРОЧИТАЙ “Алекс Сімар і його клієнт” — ДІАЛОГ D.1 | ПРОЧИТАЙ «Алекс Сімар і його клієнт» — ДІАЛОГ D.1 |
| 10 | 67017d4939261b501d6b8fb1 | START OVER FROM THE BEGINNING | START OVER FROM THE BEGINNING | ПОЧНІТЬ СПОЧАТКУ |

### Tremere

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 4 | 6528360b838075da23c26bab | SET “Detective” #10 ON THE DESIGNATED HEX | ПОСТАВ «Detective” #10 НА ПОЗНАЧЕНИЙ ГЕКС | ПОСТАВ «Detective» #10 НА ПОЗНАЧЕНИЙ ГЕКС |
| 3 | 65367775caf6418cb0ed2fbd | TAKE THE “SOCIABLE” #7 EFFECT CARD | ВІЗЬМИ «SOCIABLE” #7  — КАРТКУ EFFECT | ВІЗЬМИ «SOCIABLE» #7  — КАРТКУ EFFECT |
| 3 | 65367775caf6418cb0ed2fbd | READ “Gabe” DIALOGUE D.1 | ПРОЧИТАЙ “Ґейб” — ДІАЛОГ D.1 | ПРОЧИТАЙ «Ґейб» — ДІАЛОГ D.1 |
| 3 | 65367775caf6418cb0ed2fbd | READ “Gabe” DIALOGUE D.2 | ПРОЧИТАЙ “Ґейб” — ДІАЛОГ D.2 | ПРОЧИТАЙ «Ґейб» — ДІАЛОГ D.2 |
| 4 | 653678dccaf6418cb0ed31b6 | TAKE THE “DISTRACTED” #16 EFFECT CARD | ВІЗЬМИ «DISTRACTED” #16  — КАРТКУ EFFECT | ВІЗЬМИ «DISTRACTED» #16  — КАРТКУ EFFECT |
| 6 | 65367af9caf6418cb0ed4478 | TAKE THE “VIGILANT” #37 EFFECT CARD | ВІЗЬМИ «VIGILANT” #37  — КАРТКУ EFFECT | ВІЗЬМИ «VIGILANT» #37  — КАРТКУ EFFECT |
| 3 | 6536b7a0caf6418cb0ef1170 | TAKE THE “DISTRACTED” #16 EFFECT CARD | ВІЗЬМИ «DISTRACTED” #16  — КАРТКУ EFFECT | ВІЗЬМИ «DISTRACTED» #16  — КАРТКУ EFFECT |
| 4 | 6536b834caf6418cb0ef1218 | TAKE THE “SHREWD” #14 EFFECT CARD | ВІЗЬМИ «SHREWD” #14  — КАРТКУ EFFECT | ВІЗЬМИ «SHREWD» #14  — КАРТКУ EFFECT |
| 1 | 6536b97ccaf6418cb0ef13dd | MOVE YOUR CHARACTER TO A HEX ADJACENT TO “Detective” #10 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Detective” #10 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Detective» #10 |
| 2 | 6536bb76caf6418cb0ef1700 | MOVE YOUR CHARACTER TO A HEX ADJACENT TO “Detective” #10 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Detective” #10 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Detective» #10 |
| 3 | 6536bbe7caf6418cb0ef17bd | MOVE YOUR CHARACTER TO A HEX ADJACENT TO “Detective” #10 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Detective” #10 | ПЕРЕМІСТИ СВОГО ПЕРСОНАЖА НА ГЕКС ПОРУЧ ІЗ «Detective» #10 |
| 5 | 65396ea0caf6418cb0f7663b | TAKE THE “CALL THE HERD” #65 EFFECT CARD | ВІЗЬМИ «CALL THE HERD” #65  — КАРТКУ EFFECT | ВІЗЬМИ «CALL THE HERD» #65  — КАРТКУ EFFECT |
| 2 | 653ab1afcaf6418cb0fa3b19 | READ “DETECTIVE” DIALOGUE D.1 | ПРОЧИТАЙ “ДЕТЕКТИВ” — ДІАЛОГ D.1 | ПРОЧИТАЙ «ДЕТЕКТИВ» — ДІАЛОГ D.1 |
| 4 | 653ab329caf6418cb0fa46c3 | READ “CALEB” DIALOGUE D.1 | ПРОЧИТАЙ “КАЛЕБ” — ДІАЛОГ D.1 | ПРОЧИТАЙ «КАЛЕБ» — ДІАЛОГ D.1 |
| 4 | 653ab329caf6418cb0fa46c3 | READ “CALEB” DIALOGUE D.2 | ПРОЧИТАЙ “КАЛЕБ” — ДІАЛОГ D.2 | ПРОЧИТАЙ «КАЛЕБ» — ДІАЛОГ D.2 |
| 5 | 653ab8b5caf6418cb0fa868a | READ “CALEB” DIALOGUE D.3 | ПРОЧИТАЙ “КАЛЕБ” — ДІАЛОГ D.3 | ПРОЧИТАЙ «КАЛЕБ» — ДІАЛОГ D.3 |
| 5 | 653ab8b5caf6418cb0fa868a | READ “CALEB” DIALOGUE D.1 | ПРОЧИТАЙ “КАЛЕБ” — ДІАЛОГ D.1 | ПРОЧИТАЙ «КАЛЕБ» — ДІАЛОГ D.1 |
| 7 | 653abe2ecaf6418cb0fac92d | TAKE THE “DISTRACTED” #16 EFFECT CARD | ВІЗЬМИ «DISTRACTED” #16  — КАРТКУ EFFECT | ВІЗЬМИ «DISTRACTED» #16  — КАРТКУ EFFECT |
| 7 | 653abe2ecaf6418cb0fac92d | TAKE THE “ID Card” #42 ITEM CARD | ВІЗЬМИ «ID Card” #42  — КАРТКУ ITEM | ВІЗЬМИ «ID Card» #42  — КАРТКУ ITEM |
| 8 | 653abeefcaf6418cb0fad3c4 | TAKE THE “ID Card” #42 ITEM CARD | ВІЗЬМИ «ID Card” #42  — КАРТКУ ITEM | ВІЗЬМИ «ID Card» #42  — КАРТКУ ITEM |
| 9 | 653abf47caf6418cb0fae7bb | READ “DETECTIVE” DIALOGUE D.6 | ПРОЧИТАЙ “ДЕТЕКТИВ” — ДІАЛОГ D.6 | ПРОЧИТАЙ «ДЕТЕКТИВ» — ДІАЛОГ D.6 |
| 11 | 653ac96dcaf6418cb0fb4fa7 | SET “Gabe Tremblay” #5 ON THE DESIGNATED HEX | ПОСТАВ “Gabe Tremblay” #5 НА ПОЗНАЧЕНИЙ ГЕКС | ПОСТАВ «Gabe Tremblay» #5 НА ПОЗНАЧЕНИЙ ГЕКС |

### Ventrue

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 2 | 652d4e77838075da23c3c868 | TAKE THE “CHARISMATIC” #8 EFFECT CARD | ВІЗЬМИ «CHARISMATIC” #8  — КАРТКУ EFFECT | ВІЗЬМИ «CHARISMATIC» #8  — КАРТКУ EFFECT |
| 5 | 652d4ea7838075da23c3ca0b | TAKE THE “SOCIABLE” #7 EFFECT CARD | ВІЗЬМИ «SOCIABLE” #7  — КАРТКУ EFFECT | ВІЗЬМИ «SOCIABLE» #7  — КАРТКУ EFFECT |
| 6 | 652d4ea7838075da23c3ca1f | TAKE THE “A BEAST I AM...” #77 EFFECT CARD | ВІЗЬМИ «A BEAST I AM...” #77  — КАРТКУ EFFECT | ВІЗЬМИ «A BEAST I AM...» #77  — КАРТКУ EFFECT |
| 7 | 652d4ea8838075da23c3ca34 | TAKE THE “SOCIABLE” #7 EFFECT CARD | ВІЗЬМИ «SOCIABLE” #7  — КАРТКУ EFFECT | ВІЗЬМИ «SOCIABLE» #7  — КАРТКУ EFFECT |
| 31 | 652d4eae838075da23c3cd78 | TAKE THE “SHREWD” #14 EFFECT CARD | ВІЗЬМИ «SHREWD” #14  — КАРТКУ EFFECT | ВІЗЬМИ «SHREWD» #14  — КАРТКУ EFFECT |
| 37 | 652d4eaf838075da23c3ce9d | TAKE THE “CHARISMATIC” #8 EFFECT CARD | ВІЗЬМИ «CHARISMATIC” #8  — КАРТКУ EFFECT | ВІЗЬМИ «CHARISMATIC» #8  — КАРТКУ EFFECT |
| 39 | 652d4eb6838075da23c3cf1a | TAKE THE “GAUCHE” #11 EFFECT CARD | ВІЗЬМИ «GAUCHE” #11  — КАРТКУ EFFECT | ВІЗЬМИ «GAUCHE» #11  — КАРТКУ EFFECT |
| 41 | 652d4eb6838075da23c3cf87 | TAKE THE “SOCIABLE” #7 EFFECT CARD | ВІЗЬМИ «SOCIABLE” #7  — КАРТКУ EFFECT | ВІЗЬМИ «SOCIABLE» #7  — КАРТКУ EFFECT |
| 43 | 652d4eb6838075da23c3cff8 | TAKE THE “GAUCHE” #11 EFFECT CARD | ВІЗЬМИ «GAUCHE” #11  — КАРТКУ EFFECT | ВІЗЬМИ «GAUCHE» #11  — КАРТКУ EFFECT |
| 49 | 652d4eb7838075da23c3d16b | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 56 | 652d4eb9838075da23c3d341 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 57 | 652d4eb9838075da23c3d39d | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 59 | 652d4eb9838075da23c3d42e | TAKE THE “HAUNTED” #12 EFFECT CARD | ВІЗЬМИ «HAUNTED” #12  — КАРТКУ EFFECT | ВІЗЬМИ «HAUNTED» #12  — КАРТКУ EFFECT |
| 2 | 652d4ee0838075da23c3d6b4 | READ “Thomas & Antonio” DIALOGUE D.1 | ПРОЧИТАЙ “Томас і Антоніо” — ДІАЛОГ D.1 | ПРОЧИТАЙ «Томас і Антоніо» — ДІАЛОГ D.1 |
| 3 | 652d4f0a838075da23c3d8de | READ “Thomas & Antonio” DIALOGUE D.6 | ПРОЧИТАЙ “Томас і Антоніо” — ДІАЛОГ D.6 | ПРОЧИТАЙ «Томас і Антоніо» — ДІАЛОГ D.6 |
| 3 | 652d4f0a838075da23c3d8de | READ “Thomas & Antonio” DIALOGUE D.5 | ПРОЧИТАЙ “Томас і Антоніо” — ДІАЛОГ D.5 | ПРОЧИТАЙ «Томас і Антоніо» — ДІАЛОГ D.5 |
| 4 | 652d4f0b838075da23c3d92f | TAKE THE “HAUNTED” #12 EFFECT CARD | ВІЗЬМИ «HAUNTED” #12  — КАРТКУ EFFECT | ВІЗЬМИ «HAUNTED» #12  — КАРТКУ EFFECT |
| 5 | 652d4f0b838075da23c3d987 | READ “THOMAS & ANTONIO” DIALOGUE D.4 | ПРОЧИТАЙ “ТОМАС І АНТОНІО” — ДІАЛОГ D.4 | ПРОЧИТАЙ «ТОМАС І АНТОНІО» — ДІАЛОГ D.4 |
| 5 | 652d4f0b838075da23c3d987 | READ “THOMAS & ANTONIO” DIALOGUE D.2 | ПРОЧИТАЙ “ТОМАС І АНТОНІО” — ДІАЛОГ D.2 | ПРОЧИТАЙ «ТОМАС І АНТОНІО» — ДІАЛОГ D.2 |
| 5 | 652d4f0b838075da23c3d987 | READ “THOMAS & ANTONIO” DIALOGUE D.3 | ПРОЧИТАЙ “ТОМАС І АНТОНІО” — ДІАЛОГ D.3 | ПРОЧИТАЙ «ТОМАС І АНТОНІО» — ДІАЛОГ D.3 |
| 6 | 652d4f0c838075da23c3d9da | READ “THOMAS & ANTONIO” DIALOGUE D.7 | ПРОЧИТАЙ “ТОМАС І АНТОНІО” — ДІАЛОГ D.7 | ПРОЧИТАЙ «ТОМАС І АНТОНІО» — ДІАЛОГ D.7 |
| 6 | 652d4f0c838075da23c3d9da | READ “THOMAS & ANTONIO” DIALOGUE D.8 | ПРОЧИТАЙ “ТОМАС І АНТОНІО” — ДІАЛОГ D.8 | ПРОЧИТАЙ «ТОМАС І АНТОНІО» — ДІАЛОГ D.8 |
| 8 | 652d4f11838075da23c3da91 | TAKE THE “RUDE” #10 EFFECT CARD | ВІЗЬМИ «RUDE” #10  — КАРТКУ EFFECT | ВІЗЬМИ «RUDE» #10  — КАРТКУ EFFECT |
| 9 | 652d4f12838075da23c3daed | TAKE THE “LICK” #59 EFFECT CARD | ВІЗЬМИ «LICK” #59  — КАРТКУ EFFECT | ВІЗЬМИ «LICK» #59  — КАРТКУ EFFECT |
| 9 | 652d4f12838075da23c3daed | IF YOU DO NOT HAVE THE “HAUNTED” #12 EFFECT CARD | ЯКЩО ТИ НЕ МАЄШ “HAUNTED” #12 КАРТКИ EFFECT | ЯКЩО ТИ НЕ МАЄШ «HAUNTED» #12 КАРТКИ EFFECT |
| 9 | 652d4f12838075da23c3daed | TAKE THE “HAUNTED” #12 EFFECT CARD | ВІЗЬМИ «HAUNTED” #12  — КАРТКУ EFFECT | ВІЗЬМИ «HAUNTED» #12  — КАРТКУ EFFECT |
| 10 | 652d4f13838075da23c3db47 | TAKE THE “LICK” #59 EFFECT CARD | ВІЗЬМИ «LICK” #59  — КАРТКУ EFFECT | ВІЗЬМИ «LICK» #59  — КАРТКУ EFFECT |
| 11 | 652d4f15838075da23c3dba0 | TAKE THE “RUDE” #10 EFFECT CARD | ВІЗЬМИ «RUDE” #10  — КАРТКУ EFFECT | ВІЗЬМИ «RUDE» #10  — КАРТКУ EFFECT |
| 11 | 652d4f15838075da23c3dba0 | TAKE THE “RISIBLE” #34 EFFECT CARD | ВІЗЬМИ «RISIBLE” #34  — КАРТКУ EFFECT | ВІЗЬМИ «RISIBLE» #34  — КАРТКУ EFFECT |

### Caitiff

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 12 | 651c30c0838075da23becfd3 | YOU CAN NOW READ ITS CONCLUSION | YOU CAN NOW READ ITS CONCLUSION | ТЕПЕР МОЖНА ПРОЧИТАТИ ЇЇ ЗАВЕРШЕННЯ |
| 1 | 651c33ab838075da23bed2d7 | READ “Caleb & Betty” DIALOGUE D.1 | ПРОЧИТАЙ “Калеб і Бетті” — ДІАЛОГ D.1 | ПРОЧИТАЙ «Калеб і Бетті» — ДІАЛОГ D.1 |
| 14 | 651c501e838075da23bedf9c | READ “Caleb & Betty” DIALOGUE D.10 | ПРОЧИТАЙ “Калеб і Бетті” — ДІАЛОГ D.10 | ПРОЧИТАЙ «Калеб і Бетті» — ДІАЛОГ D.10 |
| 16 | 651c50a1838075da23bee08f | TAKE THE “WEAK-WILLED” #50 EFFECT CARD | ВІЗЬМИ «WEAK-WILLED” #50  — КАРТКУ EFFECT | ВІЗЬМИ «WEAK-WILLED» #50  — КАРТКУ EFFECT |
| 16 | 651c50a1838075da23bee08f | READ “Caleb & Betty” DIALOGUE D.10 | ПРОЧИТАЙ “Калеб і Бетті” — ДІАЛОГ D.10 | ПРОЧИТАЙ «Калеб і Бетті» — ДІАЛОГ D.10 |
| 22 | 651c5760838075da23bef221 | READ “Caleb & Betty” DIALOGUE D.10 | ПРОЧИТАЙ “Калеб і Бетті” — ДІАЛОГ D.10 | ПРОЧИТАЙ «Калеб і Бетті» — ДІАЛОГ D.10 |
| 24 | 651c6566838075da23bf0674 | READ “Caleb & Betty” DIALOGUE D.10 | ПРОЧИТАЙ “Калеб і Бетті” — ДІАЛОГ D.10 | ПРОЧИТАЙ «Калеб і Бетті» — ДІАЛОГ D.10 |

### Chapter 1

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 3 | 652d5481838075da23c406db | TAKE THE “LIKABLE” #27 EFFECT CARD | ВІЗЬМИ «LIKABLE” #27  — КАРТКУ EFFECT | ВІЗЬМИ «LIKABLE» #27  — КАРТКУ EFFECT |
| 5 | 653139d3779575d19d09cdbc | TAKE THE “RUDE” #10 EFFECT CARD | ВІЗЬМИ «RUDE” #10  — КАРТКУ EFFECT | ВІЗЬМИ «RUDE» #10  — КАРТКУ EFFECT |
| 11 | 6531488f779575d19d0a2180 | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 13 | 653149d4779575d19d0a242a | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 18 | 653154bb779575d19d0a491d | TAKE THE “LIKABLE” #27 EFFECT CARD | ВІЗЬМИ «LIKABLE” #27  — КАРТКУ EFFECT | ВІЗЬМИ «LIKABLE» #27  — КАРТКУ EFFECT |
| 19 | 6531553f779575d19d0a49a6 | TAKE THE “DISTRACTED” #16 EFFECT CARD | ВІЗЬМИ «DISTRACTED” #16  — КАРТКУ EFFECT | ВІЗЬМИ «DISTRACTED» #16  — КАРТКУ EFFECT |
| 20 | 65315595779575d19d0a4a1f | TAKE THE “RISIBLE” #34 EFFECT CARD | ВІЗЬМИ «RISIBLE” #34  — КАРТКУ EFFECT | ВІЗЬМИ «RISIBLE» #34  — КАРТКУ EFFECT |
| 20 | 65315595779575d19d0a4a1f | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 21 | 6531563f779575d19d0a4ab4 | TAKE THE “VIGOROUS” #2 EFFECT CARD | ВІЗЬМИ «VIGOROUS” #2  — КАРТКУ EFFECT | ВІЗЬМИ «VIGOROUS» #2  — КАРТКУ EFFECT |
| 26 | 653157eb779575d19d0a4d2a | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 27 | 653157ee779575d19d0a4d53 | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 28 | 653157f0779575d19d0a4d7d | TAKE THE “Bowie Knife” #5 ITEM CARD | ВІЗЬМИ «Bowie Knife” #5  — КАРТКУ ITEM | ВІЗЬМИ «Bowie Knife» #5  — КАРТКУ ITEM |
| 28 | 653157f0779575d19d0a4d7d | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 29 | 653157f4779575d19d0a4da8 | REMOVE “Yuma McKenzie” #16, “Punk Teenagers” #11, “Park Warden” #12 AND “Young Couple” #13 FROM THE TILE | ПРИБЕРІТЬ «Yuma McKenzie” #16, “Punk Teenagers” #11, “Park Warden” #12 І «Young Couple” #13 З ТАЙЛА | ПРИБЕРІТЬ «Yuma McKenzie» #16, «Punk Teenagers» #11, «Park Warden» #12 І «Young Couple» #13 З ТАЙЛА |
| 30 | 653157f6779575d19d0a4dd4 | TAKE THE “VIGOROUS” #2 EFFECT CARD | ВІЗЬМИ «VIGOROUS” #2  — КАРТКУ EFFECT | ВІЗЬМИ «VIGOROUS» #2  — КАРТКУ EFFECT |
| 30 | 653157f6779575d19d0a4dd4 | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 1 | 65316fc0779575d19d0addef | IF YOU HAVE THE “Set Of Keys” #38 ITEM CARD | ЯКЩО МАЄШ “Set Of Keys” #38 — КАРТКУ ITEM | ЯКЩО МАЄШ «Set Of Keys» #38 — КАРТКУ ITEM |
| 2 | 65316fd8779575d19d0ade4b | IF “Park Warden” #12 IS ON THE TILE | ЯКЩО “Park Warden” #12 НА ТАЙЛІ | ЯКЩО «Park Warden» #12 НА ТАЙЛІ |
| 6 | 65316fde779575d19d0adf15 | TAKE THE “CALL THE HERD” #65 EFFECT CARD | ВІЗЬМИ «CALL THE HERD” #65  — КАРТКУ EFFECT | ВІЗЬМИ «CALL THE HERD» #65  — КАРТКУ EFFECT |
| 6 | 65316fde779575d19d0adf15 | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 6 | 65316fde779575d19d0adf15 | DISCARD THE “Set Of Keys” #38 ITEM CARD | СКИНЬ “Set Of Keys” #38 КАРТКУ ITEM | СКИНЬ «Set Of Keys» #38 КАРТКУ ITEM |
| 7 | 65316fdf779575d19d0adf51 | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 11 | 65316fe4779575d19d0ae02f | TAKE THE “Brass Knuckles” #3 ITEM CARD | ВІЗЬМИ «Brass Knuckles” #3  — КАРТКУ ITEM | ВІЗЬМИ «Brass Knuckles» #3  — КАРТКУ ITEM |
| 11 | 65316fe4779575d19d0ae02f | TAKE THE “Bag Of Dope” #39 ITEM CARD | ВІЗЬМИ «Bag Of Dope” #39  — КАРТКУ ITEM | ВІЗЬМИ «Bag Of Dope» #39  — КАРТКУ ITEM |
| 11 | 65316fe4779575d19d0ae02f | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 12 | 65316fe5779575d19d0ae069 | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 13 | 65316fe6779575d19d0ae0a5 | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 14 | 65316fe8779575d19d0ae0e8 | TAKE THE “Set Of Keys” #38 ITEM CARD | ВІЗЬМИ «Set Of Keys” #38  — КАРТКУ ITEM | ВІЗЬМИ «Set Of Keys» #38  — КАРТКУ ITEM |
| 14 | 65316fe8779575d19d0ae0e8 | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 15 | 65316fe9779575d19d0ae127 | TAKE THE “CALL THE HERD” #65 EFFECT CARD | ВІЗЬМИ «CALL THE HERD” #65  — КАРТКУ EFFECT | ВІЗЬМИ «CALL THE HERD» #65  — КАРТКУ EFFECT |
| 15 | 65316fe9779575d19d0ae127 | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 17 | 65316fec779575d19d0ae1ab | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 17 | 65316fec779575d19d0ae1ab | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 19 | 65316fee779575d19d0ae22d | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 20 | 65316fef779575d19d0ae270 | IF YOU HAVE THE “Set Of Keys” #38 ITEM CARD | ЯКЩО МАЄШ “Set Of Keys” #38 — КАРТКУ ITEM | ЯКЩО МАЄШ «Set Of Keys» #38 — КАРТКУ ITEM |
| 21 | 65316ff5779575d19d0ae2bb | REMOVE “Punk Teenagers” #11 FROM THE TILE | ПРИБЕРИ «Punk Teenagers” #11 З ТАЙЛА | ПРИБЕРИ «Punk Teenagers» #11 З ТАЙЛА |
| 3 | 65318572779575d19d0b63be | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 5 | 65318576779575d19d0b6457 | TAKE THE “Set Of Keys” #38 ITEM CARD | ВІЗЬМИ «Set Of Keys” #38  — КАРТКУ ITEM | ВІЗЬМИ «Set Of Keys» #38  — КАРТКУ ITEM |
| 5 | 65318576779575d19d0b6457 | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 8 | 6531857c779575d19d0b653b | IF YOU HAVE THE “Molotov Cocktail” #1 ITEM CARD | ЯКЩО МАЄШ “Molotov Cocktail” #1 — КАРТКУ ITEM | ЯКЩО МАЄШ «Molotov Cocktail» #1 — КАРТКУ ITEM |
| 10 | 6531857f779575d19d0b65e9 | TAKE THE “Set Of Keys” #38 ITEM CARD | ВІЗЬМИ «Set Of Keys” #38  — КАРТКУ ITEM | ВІЗЬМИ «Set Of Keys» #38  — КАРТКУ ITEM |
| 10 | 6531857f779575d19d0b65e9 | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 11 | 65318581779575d19d0b6639 | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 12 | 65318584779575d19d0b668a | DISCARD THE “Molotov Cocktail” #1 ITEM CARD | СКИНЬ “Molotov Cocktail” #1 КАРТКУ ITEM | СКИНЬ «Molotov Cocktail» #1 КАРТКУ ITEM |
| 13 | 65318585779575d19d0b66dc | TAKE THE “Set Of Keys” #38 ITEM CARD | ВІЗЬМИ «Set Of Keys” #38  — КАРТКУ ITEM | ВІЗЬМИ «Set Of Keys» #38  — КАРТКУ ITEM |
| 13 | 65318585779575d19d0b66dc | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 14 | 6531858a779575d19d0b6730 | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 15 | 6531858c779575d19d0b678a | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 16 | 6531858d779575d19d0b67e1 | REMOVE “Park Warden” #12 FROM THE TILE | ПРИБЕРИ «Park Warden” #12 З ТАЙЛА | ПРИБЕРИ «Park Warden» #12 З ТАЙЛА |
| 11 | 6531a15d779575d19d0bad20 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 12 | 6531a15e779575d19d0bad84 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 13 | 6531a160779575d19d0bade9 | TAKE THE “Dog Whistle” #2 ITEM CARD | ВІЗЬМИ «Dog Whistle” #2  — КАРТКУ ITEM | ВІЗЬМИ «Dog Whistle» #2  — КАРТКУ ITEM |
| 13 | 6531a160779575d19d0bade9 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 14 | 6531a161779575d19d0bae4f | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 15 | 6531a162779575d19d0baeb6 | IF YOU HAVE THE “Bag Of Dope” #39 ITEM CARD | ЯКЩО МАЄШ “Bag Of Dope” #39 — КАРТКУ ITEM | ЯКЩО МАЄШ «Bag Of Dope» #39 — КАРТКУ ITEM |
| 18 | 6531a166779575d19d0baff1 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 19 | 6531a168779575d19d0bb05c | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 20 | 6531a169779575d19d0bb0c8 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 21 | 6531a16b779575d19d0bb135 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 22 | 6531a16c779575d19d0bb1a3 | TAKE THE “Dog Whistle” #2 ITEM CARD | ВІЗЬМИ «Dog Whistle” #2  — КАРТКУ ITEM | ВІЗЬМИ «Dog Whistle» #2  — КАРТКУ ITEM |
| 22 | 6531a16c779575d19d0bb1a3 | REMOVE “Young Couple” #13 FROM THE TILE | ПРИБЕРИ «Young Couple” #13 З ТАЙЛА | ПРИБЕРИ «Young Couple» #13 З ТАЙЛА |
| 2 | 6531b36f779575d19d0bfffd | TAKE THE “Molotov Cocktail” #1 ITEM CARD | ВІЗЬМИ «Molotov Cocktail” #1  — КАРТКУ ITEM | ВІЗЬМИ «Molotov Cocktail» #1  — КАРТКУ ITEM |
| 1 | 6531b43b779575d19d0c01e7 | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 2 | 6531b49c779575d19d0c05c4 | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 3 | 6531b4af779575d19d0c064d | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 4 | 6531b4bb779575d19d0c06cd | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 5 | 6531b4bd779575d19d0c074d | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 6 | 6531b4c2779575d19d0c07ce | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 7 | 6531b4c3779575d19d0c0850 | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 8 | 6531b4c6779575d19d0c08d3 | READ “YUMA MCKENZIE” DIALOGUE D.1 | ПРОЧИТАЙ “YUMA MCKENZIE” — ДІАЛОГ D.1 | ПРОЧИТАЙ «YUMA MCKENZIE» — ДІАЛОГ D.1 |
| 10 | 6531b535779575d19d0c129c | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 12 | 6531b539779575d19d0c13a9 | TAKE THE “GAUCHE” #11 EFFECT CARD | ВІЗЬМИ «GAUCHE” #11  — КАРТКУ EFFECT | ВІЗЬМИ «GAUCHE» #11  — КАРТКУ EFFECT |
| 13 | 6531b53b779575d19d0c1431 | REMOVE “Yuma McKenzie” #16 FROM THE TILE | ПРИБЕРИ «Yuma McKenzie” #16 З ТАЙЛА | ПРИБЕРИ «Yuma McKenzie» #16 З ТАЙЛА |
| 15 | 6531b53e779575d19d0c1544 | REMOVE “Sabbat Priest” #18 FROM THE TILE | ПРИБЕРИ «Sabbat Priest” #18 З ТАЙЛА | ПРИБЕРИ «Sabbat Priest» #18 З ТАЙЛА |
| 16 | 6531b540779575d19d0c15cf | REMOVE “Sabbat Priest” #18 FROM THE TILE | ПРИБЕРИ «Sabbat Priest” #18 З ТАЙЛА | ПРИБЕРИ «Sabbat Priest» #18 З ТАЙЛА |
| 17 | 6531b542779575d19d0c165b | REMOVE “Park Warden” #12, “Punk Teenagers” #11 AND “Young Couple” #13 FROM THE TILE | ПРИБЕРІТЬ «Park Warden” #12, “Punk Teenagers” #11 І «Young Couple” #13 З ТАЙЛА | ПРИБЕРІТЬ «Park Warden» #12, «Punk Teenagers» #11 І «Young Couple» #13 З ТАЙЛА |
| 18 | 6531b544779575d19d0c16e8 | IF YOU HAVE THE “Set Of Keys” #38 ITEM CARD | ЯКЩО МАЄШ “Set Of Keys” #38 — КАРТКУ ITEM | ЯКЩО МАЄШ «Set Of Keys» #38 — КАРТКУ ITEM |
| 19 | 6531b546779575d19d0c1776 | IF YOU HAVE THE “Set Of Keys” #38 ITEM CARD | ЯКЩО МАЄШ “Set Of Keys” #38 — КАРТКУ ITEM | ЯКЩО МАЄШ «Set Of Keys» #38 — КАРТКУ ITEM |
| 21 | 6531b549779575d19d0c1895 | REMOVE “Sabbat Priest” #18 FROM THE TILE | ПРИБЕРИ «Sabbat Priest” #18 З ТАЙЛА | ПРИБЕРИ «Sabbat Priest» #18 З ТАЙЛА |
| 23 | 6531b54d779575d19d0c19b8 | REMOVE “Punk Teenagers” #11, “Park Warden” #12 AND “Young Couple” #13 FROM THE TILE | ПРИБЕРІТЬ «Punk Teenagers” #11, “Park Warden” #12 І «Young Couple” #13 З ТАЙЛА | ПРИБЕРІТЬ «Punk Teenagers» #11, «Park Warden» #12 І «Young Couple» #13 З ТАЙЛА |

### Chapter 4

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 65316c0d779575d19d0ab0b5 | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #1 |
| 2 | 65316c0d779575d19d0ab126 | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #1 |

### Chapter 5

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 5 | 65381381caf6418cb0f484f5 | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #3 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #3 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #3 |
| 12 | 65393a7ecaf6418cb0f62e47 | IF THE ACTION TOKEN #3 IS ON THE TILE | ЯКЩО ACTION #3 НА ТАЙЛІ | ЯКЩО ЖЕТОН ACTION #3 НА ТАЙЛІ |

### Chapter 6

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 2 | 653a8851caf6418cb0f8bd92 | MOVE ALL PLAYER CHARACTERS TO HEXES ADJACENT TO INVESTIGATION AREA TOKEN #1 AND READ THE CORRESPONDING PAGE | ПЕРЕМІСТИ ВСІХ ПЕРСОНАЖІВ ГРАВЦІВ НА ГЕКСИ, СУМІЖНІ З INVESTIGATION AREA #1 І ПРОЧИТАЙ ВІДПОВІДНУ СТОРІНКУ | ПЕРЕМІСТИ ВСІХ ПЕРСОНАЖІВ ГРАВЦІВ НА ГЕКСИ, СУМІЖНІ З ЖЕТОНОМ INVESTIGATION AREA #1 І ПРОЧИТАЙ ВІДПОВІДНУ СТОРІНКУ |
| 2 | 653a8851caf6418cb0f8bd92 | MOVE ALL PLAYER CHARACTERS TO HEXES ADJACENT TO INVESTIGATION AREA TOKEN #2 AND READ THE CORRESPONDING PAGE | ПЕРЕМІСТИ ВСІХ ПЕРСОНАЖІВ ГРАВЦІВ НА ГЕКСИ, СУМІЖНІ З INVESTIGATION AREA #2 І ПРОЧИТАЙ ВІДПОВІДНУ СТОРІНКУ | ПЕРЕМІСТИ ВСІХ ПЕРСОНАЖІВ ГРАВЦІВ НА ГЕКСИ, СУМІЖНІ З ЖЕТОНОМ INVESTIGATION AREA #2 І ПРОЧИТАЙ ВІДПОВІДНУ СТОРІНКУ |
| 2 | 653a8851caf6418cb0f8bd92 | MOVE ALL PLAYER CHARACTERS TO HEXES ADJACENT TO INVESTIGATION AREA TOKEN #3 AND READ THE CORRESPONDING PAGE | ПЕРЕМІСТИ ВСІХ ПЕРСОНАЖІВ ГРАВЦІВ НА ГЕКСИ, СУМІЖНІ З INVESTIGATION AREA #3 І ПРОЧИТАЙ ВІДПОВІДНУ СТОРІНКУ | ПЕРЕМІСТИ ВСІХ ПЕРСОНАЖІВ ГРАВЦІВ НА ГЕКСИ, СУМІЖНІ З ЖЕТОНОМ INVESTIGATION AREA #3 І ПРОЧИТАЙ ВІДПОВІДНУ СТОРІНКУ |
| 7 | 653a8859caf6418cb0f8be46 | DISCARD THE "Silver Shells" #48 AND THE "Silver Bullets" #49 ITEM CARDS IF YOU HAVE THEM | СКИНЬ КАРТИ «Silver Shells» #48 І «Silver Bullets» #49  ЗА НАЯВНОСТІ | СКИНЬ КАРТКИ ITEM «Silver Shells» #48 І «Silver Bullets» #49  ЗА НАЯВНОСТІ |
| 40 | 653140f7779575d19d09ecd5 | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 | ОТРИМАЙТЕ 1 STATUS |

### Interlude I

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 68acd3dfd372150b837754b9 | GAIN 5 BOONS | ОТРИМАЙТЕ ПО 5 BOONS | ОТРИМАЙТЕ 5 BOONS |
| 2 | 68acd5f3d372150b8377562f | TAKE THE "Werewolf Fang Dagger" #58 ITEM CARD | ВІЗЬМИ ПРЕДМЕТ «Werewolf Fang Dagger» #58 | ВІЗЬМИ КАРТКУ ITEM «Werewolf Fang Dagger» #58 |

### Chapter 7

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 4 | 653bdef2b7a06f9fe85a7d5f | AND INVESTIGATION AREA TOKEN #2 IS ON THE TILE | І INVESTIGATION AREA #2 НА ТАЙЛІ | І ЖЕТОН INVESTIGATION AREA #2 НА ТАЙЛІ |
| 5 | 653be03db7a06f9fe85a7e87 | AND INVESTIGATION AREA TOKEN #2 IS ON THE TILE | І INVESTIGATION AREA #2 НА ТАЙЛІ | І ЖЕТОН INVESTIGATION AREA #2 НА ТАЙЛІ |

### Ancient Paths I

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 2 | 6564ed1453dea95754376ae2 | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 3 | 6564ed1753dea95754376ba7 | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 4 | 6564ed1953dea95754376be7 | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 3 | 6564edf853dea957543779aa | DISCARD CLUE TOKEN #2 | СКИНЬ CLUE #2 | СКИНЬ ЖЕТОН CLUE #2 |
| 6 | 6564efa453dea95754378d1f | DISCARD CLUE TOKEN #2 | СКИНЬ CLUE #2 | СКИНЬ ЖЕТОН CLUE #2 |
| 5 | 6564eff353dea957543792b7 | DISCARD CLUE TOKEN #2 | СКИНЬ CLUE #2 | СКИНЬ ЖЕТОН CLUE #2 |
| 36 | 6564f03f53dea9575437ab28 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 3 |
| 37 | 6564f04353dea9575437ad10 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 3 |

### Ancient Paths II

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 3 | 6565fb29b7d785d3ba691d1f | IF YOU DO NOT HAVE THE “SIX FEET UNDER” #90 EFFECT CARD | ЯКЩО ТИ НЕ МАЄШ «SIX FEET UNDER» #90 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «SIX FEET UNDER» #90 |

### Banu Haqim I

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 6568a3e1b7d785d3ba8af151 | IF ACTION TOKEN #2 IS NOT ON THE TILE | ЯКЩО ACTION #2 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН ACTION #2 НЕ НА ТАЙЛІ |
| 9 | 6568b4d6b7d785d3ba8f953c | IF YOU ENTER ANY “GUARD” NPC'S LINE OF SIGHT WITHOUT A STEALTH TOKEN | ЯКЩО ПОТРАПИШ У ЗОНУ «ОХОРОНЕЦЬ» БЕЗ ЖЕТОНА STEALTH | ЯКЩО ТИ ПОТРАПИШ У ПОЛЕ ЗОРУ БУДЬ-ЯКОГО NPC «GUARD» БЕЗ ЖЕТОНА STEALTH |
| 15 | 6568b4f1b7d785d3ba8f97e6 | IF YOU HAVE CLUE TOKEN #1, AND YOU DO NOT HAVE THE “TRAIN TICKET” #74 ITEM CARD | ЯКЩО В ТЕБЕ Є CLUE #1, І ТИ НЕ МАЄШ «TRAIN TICKET» #74 | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #1, І ТИ НЕ МАЄШ КАРТКУ ITEM «TRAIN TICKET» #74 |
| 17 | 6568e6d0b7d785d3ba9c19b2 | IF ACTION TOKEN #2 IS NOT ON THE TILE | ЯКЩО ACTION #2 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН ACTION #2 НЕ НА ТАЙЛІ |
| 25 | 6568b50ab7d785d3ba8f9ca6 | IF YOU HAVE THE "TRAIN TICKET" #74 ITEM CARD AND CLUE TOKEN #1 | ЯКЩО МАЄШ «TRAIN TICKET» #74  І CLUE #1 | ЯКЩО МАЄШ КАРТКУ ITEM «TRAIN TICKET» #74  І ЖЕТОН CLUE #1 |
| 25 | 6568b50ab7d785d3ba8f9ca6 | IF YOU HAVE CLUE TOKEN #1 AND "Guard #2" #9 IS ON THE TILE | ЯКЩО В ТЕБЕ Є CLUE #1 І «Guard #2» #9 НА ТАЙЛІ | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #1 І «Guard #2» #9 НА ТАЙЛІ |
| 25 | 6568b50ab7d785d3ba8f9ca6 | IF YOU HAVE CLUE TOKEN #1 AND "Guard #2" #9 IS NOT ON THE TILE | ЯКЩО В ТЕБЕ Є CLUE #1 І «Guard #2» #9 НЕ НА ТАЙЛІ | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #1 І «Guard #2» #9 НЕ НА ТАЙЛІ |
| 26 | 6568b50cb7d785d3ba8f9cfa | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 4 |
| 27 | 6568b50fb7d785d3ba8f9d4e | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 4 |
| 30 | 6568b517b7d785d3ba8f9e59 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 4 |
| 31 | 6568b5a5b7d785d3ba8fa0fb | IF YOU DO NOT HAVE THE “WANTED” #55 EFFECT CARD | ЯКЩО ТИ НЕ МАЄШ «WANTED» #55 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «WANTED» #55 |
| 32 | 6568b5a7b7d785d3ba8fa1fb | IF YOU DO NOT HAVE THE “WANTED” #55 EFFECT CARD | ЯКЩО ТИ НЕ МАЄШ «WANTED» #55 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «WANTED» #55 |
| 36 | 6568b5b4b7d785d3ba8fa3c9 | YOU MUST MAKE A PHYSICAL + ATHLETICS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ATHLETICS  СКЛАДНІСТЬ 3 | ОБОВ’ЯЗКОВО ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ATHLETICS  СКЛАДНІСТЬ 3 |
| 150 | 656a366489231f88c3e31ce0 | DO NOT REGAIN YOUR HUNGER OR WILLPOWER, NOR MEND YOUR DAMAGE.YOU CANNOT CHANGE YOUR ALLIES, NOR VISIT ALEX SIMARD, NOR UNDERTAKE A FEEDING EVENT.RETAIN ANY ITEM CARD YOU GAINED FOR THE NEXT CHAPTER, EVEN IF YOU START WITH MORE THAN 3 ITEM CARDS.IF YOU HAVE CLUE TOKEN #3 AND / OR #4, YOU MUST KEEP THEM. | НЕ ВІДНОВЛЮЙ HUNGER АБО WILLPOWER, НЕ ЗЦІЛЮЙ DAMAGE.НЕ ЗМІНЮЙ СОЮЗНИКІВ, НЕ ВІДВІДУЙ ALEX SIMARD, НЕ РОЗІГРУЙ FEEDING EVENT.ЗБЕРЕЖИ ВСІ ОТРИМАНІ КАРТИ ДЛЯ НАСТУПНОЇ ГЛАВИ, НАВІТЬ ЯКЩО НА ПОЧАТКУ МАТИМЕШ БІЛЬШЕ НІЖ 3 КАРТКИ ITEM.ЯКЩО В ТЕБЕ Є CLUE  #3 ТА/АБО #4, ОБОВ’ЯЗКОВО ЗБЕРЕЖИ ЇХ. | НЕ ВІДНОВЛЮЙ HUNGER АБО WILLPOWER, НЕ ЗЦІЛЮЙ DAMAGE.НЕ ЗМІНЮЙ СОЮЗНИКІВ, НЕ ВІДВІДУЙ ALEX SIMARD, НЕ РОЗІГРУЙ FEEDING EVENT.ЗБЕРЕЖИ ВСІ ОТРИМАНІ КАРТКИ ITEM ДЛЯ НАСТУПНОЇ ГЛАВИ, НАВІТЬ ЯКЩО НА ПОЧАТКУ МАТИМЕШ БІЛЬШЕ НІЖ 3 КАРТКИ ITEM.ЯКЩО В ТЕБЕ Є ЖЕТОНИ CLUE #3 ТА/АБО #4, ОБОВ’ЯЗКОВО ЗБЕРЕЖИ ЇХ. |

### Banu Haqim II

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 4 | 656df74589231f88c3053a73 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 4 |
| 5 | 656df74889231f88c3053ab3 | IF IT IS NOT ON THE TILE, SET INVESTIGATION AREA TOKEN #3 ON THE DESIGNATED HEX | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ ЖЕТОН INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС |
| 6 | 656df74a89231f88c3053aec | IF IT IS NOT ON THE TILE, SET INVESTIGATION AREA TOKEN #3 ON THE DESIGNATED HEX | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ ЖЕТОН INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС |
| 7 | 656df74c89231f88c3053b33 | IF IT IS NOT ON THE TILE, SET INVESTIGATION AREA TOKEN #3 ON THE DESIGNATED HEX | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ ЖЕТОН INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС |
| 8 | 656df74e89231f88c3053b6e | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 9 | 656df75089231f88c3053bab | IF IT IS NOT ON THE TILE, SET INVESTIGATION AREA TOKEN #3 ON THE DESIGNATED HEX | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ ЖЕТОН INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС |
| 10 | 656df75689231f88c3053c3a | REMOVE ALL “PASSENGER” NPCS FROM THE TILE | ПРИБЕРИ УСІХ ПАСАЖИРІВ З ТАЙЛА | ПРИБЕРИ ВСІХ NPC «PASSENGER» З ТАЙЛА |
| 11 | 656df75289231f88c3053bf9 | IF IT IS NOT ON THE TILE, SET INVESTIGATION AREA TOKEN #3 ON THE DESIGNATED HEX | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС | ЯКЩО ЙОГО НЕМАЄ НА ТАЙЛІ, ПОСТАВ ЖЕТОН INVESTIGATION AREA #3 НА ПОЗНАЧЕНИЙ ГЕКС |
| 11 | 656df75289231f88c3053bf9 | REMOVE ALL “PASSENGER” NPCS FROM THE TILE | ПРИБЕРИ УСІХ ПАСАЖИРІВ З ТАЙЛА | ПРИБЕРИ ВСІХ NPC «PASSENGER» З ТАЙЛА |
| 2 | 656df78789231f88c30540db | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 5 | 656df78d89231f88c305417a | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 9 | 66be9f9439261b501d5099d0 | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 10 | 656df9ff89231f88c30555b7 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 3 |
| 22 | 656dfa2489231f88c3055de5 | IF YOU HAVE USED A DISCIPLINE CARD DURING THIS COMBAT | ЯКЩО ТИ ВИКОРИСТАВ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | ЯКЩО ТИ ВИКОРИСТАВ КАРТКУ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 22 | 656dfa2489231f88c3055de5 | REMOVE ALL “PASSENGER” NPCS FROM THE TILE | ПРИБЕРИ УСІХ ПАСАЖИРІВ З ТАЙЛА | ПРИБЕРИ ВСІХ NPC «PASSENGER» З ТАЙЛА |
| 24 | 656dfa1f89231f88c3055d0c | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ  СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS  СКЛАДНІСТЬ 4 |
| 25 | 656dfa3989231f88c3056239 | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 26 | 656dfa3689231f88c30561c5 | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 28 | 656dfa3189231f88c30560e0 | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 29 | 656dfa2d89231f88c305606f | IF YOU OR “Passenger #6” #134 IS IN ANY OTHER NPC'S LINE OF SIGHT | ЯКЩО ТИ АБО «Passenger #6» #134 ПЕРЕБУВАЄ В ЗОНІ ІНШОГО NPC | ЯКЩО ТИ АБО «Passenger #6» #134 У ПОЛІ ЗОРУ БУДЬ-ЯКОГО ІНШОГО NPC |
| 30 | 656dfa1b89231f88c3055ca1 | IF YOU OR “Passenger #6” #134 IS IN ANY OTHER NPC'S LINE OF SIGHT | ЯКЩО ТИ АБО «Passenger #6» #134 ПЕРЕБУВАЄ В ЗОНІ ІНШОГО NPC | ЯКЩО ТИ АБО «Passenger #6» #134 У ПОЛІ ЗОРУ БУДЬ-ЯКОГО ІНШОГО NPC |
| 37 | 656dfa4189231f88c3056324 | IF YOU HAVE 1 INVESTIGATION SUCCESS TOKEN | ЯКЩО В ТЕБЕ Є 1 INVESTIGATION SUCCESS | ЯКЩО В ТЕБЕ Є 1 ЖЕТОН INVESTIGATION SUCCESS |
| 40 | 656dfa4e89231f88c3056506 | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 41 | 656dfa4a89231f88c305648c | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 44 | 66be49df39261b501d3d05fc | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 45 | 66be8bca39261b501d4f20b0 | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #2 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #2 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #2 |
| 47 | 66be9c5c39261b501d508392 | YOU CAN NOT USE ANY DISCIPLINE CARD DURING THIS COMBAT | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ | НЕ МОЖНА ВИКОРИСТОВУВАТИ ЖОДНОЇ КАРТКИ DISCIPLINE ПІД ЧАС ЦЬОГО БОЮ |
| 49 | 66bed3a439261b501d530dbe | IF YOU OR “Passenger #6” #134 IS IN ANY OTHER NPC'S LINE OF SIGHT | ЯКЩО ТИ АБО «Passenger #6» #134 ПЕРЕБУВАЄ В ЗОНІ ІНШОГО NPC | ЯКЩО ТИ АБО «Passenger #6» #134 У ПОЛІ ЗОРУ БУДЬ-ЯКОГО ІНШОГО NPC |

### Chapter 8

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 654547d0b7a06f9fe86daae1 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 2 | 654547d0b7a06f9fe86dab09 | IF YOU DO NOT HAVE CLUE TOKEN #3 | ЯКЩО ТИ НЕ МАЄШ CLUE #3 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #3 |
| 7 | 654547d7b7a06f9fe86dabe0 | IF YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #1 |
| 5 | 65454863b7a06f9fe86dd246 | IF YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #1 |
| 19 | 65454866b7a06f9fe86dd6f3 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 3 |
| 33 | 6545486fb7a06f9fe86ddc64 | IF YOU HAVE THE "Northshield Uniforms" #66 ITEM CARD AND CLUE TOKEN #4 | ЯКЩО МАЄШ «Northshield Uniforms» #66 І CLUE #4 | ЯКЩО МАЄШ КАРТКУ ITEM «Northshield Uniforms» #66 І ЖЕТОН CLUE #4 |
| 37 | 65454870b7a06f9fe86dde16 | IF YOU HAVE THE "Northshield Uniforms" #66 ITEM CARD AND ALL PLAYERS ARE ON THEIR STARTING HEXES | ЯКЩО МАЄШ «Northshield Uniforms» #66 І ВСІ ГРАВЦІ НА СВОЇХ ПОЧАТКОВИХ ГЕКСАХ | ЯКЩО МАЄШ КАРТКУ ITEM «Northshield Uniforms» #66 І ВСІ ГРАВЦІ НА СВОЇХ ПОЧАТКОВИХ ГЕКСАХ |
| 41 | 663a4755b95fd0ec1c637103 | IF INVESTIGATION AREA TOKEN #2 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #2 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #2 НЕ НА ТАЙЛІ |
| 41 | 663a4755b95fd0ec1c637103 | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #4 |

### Chapter 9

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 5 | 6549158ab7a06f9fe870fa98 | IF INVESTIGATION AREA TOKEN #1 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #1 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #1 НЕ НА ТАЙЛІ |
| 5 | 6549158ab7a06f9fe870fa98 | IF INVESTIGATION AREA TOKEN #2 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #2 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #2 НЕ НА ТАЙЛІ |
| 5 | 6549158ab7a06f9fe870fa98 | IF INVESTIGATION AREA TOKEN #3 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #3 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #3 НЕ НА ТАЙЛІ |
| 5 | 6549158ab7a06f9fe870fa98 | IF INVESTIGATION AREA TOKEN #4 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #4 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #4 НЕ НА ТАЙЛІ |
| 1 | 65491648b7a06f9fe870ff7e | IF INVESTIGATION AREA TOKEN #1 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #1 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #1 НЕ НА ТАЙЛІ |
| 1 | 65491648b7a06f9fe870ff7e | IF INVESTIGATION AREA TOKEN #2 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #2 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #2 НЕ НА ТАЙЛІ |
| 1 | 65491648b7a06f9fe870ff7e | IF INVESTIGATION AREA TOKEN #3 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #3 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #3 НЕ НА ТАЙЛІ |
| 1 | 65491648b7a06f9fe870ff7e | IF INVESTIGATION AREA TOKEN #4 IS NOT ON THE TILE | ЯКЩО INVESTIGATION AREA #4 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН INVESTIGATION AREA #4 НЕ НА ТАЙЛІ |
| 9 | 654919e1b7a06f9fe871253a | IF YOU HAVE CLUE TOKEN #2 | ЯКЩО В ТЕБЕ Є CLUE #2 | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #2 |
| 12 | 654919e3b7a06f9fe8712693 | IF YOU HAVE CLUE TOKEN #2 OR #3 OR THE “FRIENDS IN THE RIGHT PLACES” #74 EFFECT CARD | ЯКЩО В ТЕБЕ Є CLUE #2 АБО #3 АБО КАРТКА EFFECT «FRIENDS IN THE RIGHT PLACES» #74 | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #2 АБО #3 АБО КАРТКА EFFECT «FRIENDS IN THE RIGHT PLACES» #74 |

### Chapter 10

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 6 | 654bc1d4451d7e555c8d06a9 | YOU MUST READ FINAL DEDUCTION FD.1 | ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.1 | ОБОВ’ЯЗКОВО ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.1 |
| 6 | 654bc1d4451d7e555c8d06a9 | YOU MUST READ FINAL DEDUCTION FD.2 | ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.2 | ОБОВ’ЯЗКОВО ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.2 |
| 6 | 654bc1d4451d7e555c8d06a9 | YOU MUST READ FINAL DEDUCTION FD.3 | ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.3 | ОБОВ’ЯЗКОВО ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.3 |
| 9 | 654bc1db451d7e555c8d071a | YOU MUST READ FINAL DEDUCTION FD.1 | ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.1 | ОБОВ’ЯЗКОВО ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.1 |
| 9 | 654bc1db451d7e555c8d071a | YOU MUST READ FINAL DEDUCTION FD.2 | ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.2 | ОБОВ’ЯЗКОВО ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.2 |
| 9 | 654bc1db451d7e555c8d071a | YOU MUST READ FINAL DEDUCTION FD.3 | ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.3 | ОБОВ’ЯЗКОВО ПРОЧИТАЙ ОСТАТОЧНИЙ ВИСНОВОК FD.3 |
| 10 | 654be119451d7e555c8d78ed | DISCARD CLUE TOKEN #2 | СКИНЬ CLUE #2 | СКИНЬ ЖЕТОН CLUE #2 |

### Chapter 11

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 654d0ead451d7e555c91905d | IF ANY CHARACTER HAS THE “EXIT STRATEGY” #72 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «EXIT STRATEGY» #72 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 6 | 654d0edb451d7e555c91954e | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #1 |
| 6 | 654d0edb451d7e555c91954e | IF IT IS ON THE TILE, REMOVE ACTION TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ACTION #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН ACTION #4 |
| 8 | 654d0ee2451d7e555c9196bb | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #1 |
| 9 | 654d0ee4451d7e555c91974a | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #1 |
| 9 | 654d0ee4451d7e555c91974a | IF IT IS ON THE TILE, REMOVE ACTION TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ACTION #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН ACTION #4 |
| 19 | 654d0efd451d7e555c919ea7 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 20 | 654d0eff451d7e555c919f4a | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 41 | 654d0f36451d7e555c91af74 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 41 | 654d0f36451d7e555c91af74 | IF YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #1 |
| 48 | 654d0f48451d7e555c91b5aa | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 3 |
| 50 | 654d0f4e451d7e555c91c510 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 4 |
| 66 | 654d0f7a451d7e555c91e462 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 66 | 654d0f7a451d7e555c91e462 | IF YOU DO NOT HAVE THE "RUDE" #10 EFFECT CARD, AND YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ «RUDE» #10 І НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «RUDE» #10 І НЕ МАЄШ ЖЕТОН CLUE #1 |
| 67 | 654d0f7d451d7e555c91e51e | IF THE Action Token 2 IS ON THE TILE, AND YOU HAVE THE "Second Key Fragment" #55 ITEM CARD | ЯКЩО ЖЕТОН ACTION #2 НА ТАЙЛІ Й ТИ МАЄШ «Second Key Fragment» #55 | ЯКЩО ЖЕТОН ACTION #2 НА ТАЙЛІ Й ТИ МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 |
| 81 | 654d0fab451d7e555c91f767 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 103 | 654d0ff6451d7e555c921a3a | IF IT IS ON THE TILE, REMOVE ACTION TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ACTION #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН ACTION #4 |
| 103 | 654d0ff6451d7e555c921a3a | IF IT IS ON THE TILE, REMOVE INVESTIGATION AREA TOKEN #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ INVESTIGATION AREA #1 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН INVESTIGATION AREA #1 |

### Chapter 12

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 2 | 6581c322b9565bc56685f379 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 1 | 6581bcdfb9565bc56685e503 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 10 | 6581c35eb9565bc56685f859 | IF YOU HAVE CLUE TOKEN #1 AND YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО В ТЕБЕ Є CLUE #1 І ТИ НЕ МАЄШ CLUE #2 | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #1 І ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 10 | 6581c35eb9565bc56685f859 | IF YOU HAVE CLUE TOKEN #2 AND YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО В ТЕБЕ Є CLUE #2 І ТИ НЕ МАЄШ CLUE #1 | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #2 І ТИ НЕ МАЄШ ЖЕТОН CLUE #1 |
| 2 | 6581c3e1b9565bc566860dca | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 4 | 6581c3dcb9565bc566860ced | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 5 | 6581c3dab9565bc566860c80 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 6 | 6581c3d8b9565bc566860c14 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 7 | 6581c3d5b9565bc566860ba9 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 17 | 6581bd30b9565bc56685e645 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 3 | 65830016b9565bc566974f81 | IF YOU HAVE THE "Second Key Fragment" #55 ITEM CARD, AND YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО МАЄШ «Second Key Fragment» #55 І НЕ МАЄШ CLUE #2 | ЯКЩО МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І НЕ МАЄШ ЖЕТОН CLUE #2 |
| 3 | 65830016b9565bc566974f81 | IF YOU HAVE THE "Second Key Fragment" #55 ITEM CARD AND CLUE TOKEN #2 | ЯКЩО МАЄШ «Second Key Fragment» #55 І CLUE #2 | ЯКЩО МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І ЖЕТОН CLUE #2 |
| 6 | 6583004cb9565bc566975012 | IF ANY CHARACTER HAS THE “MORE THAN YOU BARGAINED FOR” #78 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «MORE THAN YOU BARGAINED FOR» #78 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «MORE THAN YOU BARGAINED FOR» #78 |
| 7 | 658300adb9565bc566977941 | IF YOU HAVE CLUE TOKEN #4 AND ACTION TOKEN #4 IS NOT ON THE TILE | ЯКЩО В ТЕБЕ Є CLUE #4 І ACTION #4 НЕ НА ТАЙЛІ | ЯКЩО В ТЕБЕ Є ЖЕТОН CLUE #4 І ЖЕТОН ACTION #4 НЕ НА ТАЙЛІ |
| 8 | 658300b1b9565bc5669779c1 | AND ANY CHARACTER HAS THE "EXIT STRATEGY" #72 EFFECT CARD | І ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «EXIT STRATEGY» #72 | І ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 8 | 658300b1b9565bc5669779c1 | IF ANY CHARACTER HAS THE “EXIT STRATEGY” #72 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «EXIT STRATEGY» #72 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 13 | 658300c1b9565bc566977c50 | AND DO NOT HAVE THE "SIX FEET UNDER" #90 EFFECT CARD | І НЕ МАЄШ «SIX FEET UNDER» #90 | І НЕ МАЄШ КАРТКУ EFFECT «SIX FEET UNDER» #90 |
| 15 | 658300bbb9565bc566977b47 | IF YOU DO NOT HAVE THE  "EXIT STRATEGY" #72 EFFECT CARD | ЯКЩО ТИ НЕ МАЄШ «EXIT STRATEGY» #72 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 22 | 658317d5b9565bc56698a7b8 | IF YOU HAVE THE "Second Key Fragment" #55 ITEM CARD, AND YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО МАЄШ «Second Key Fragment» #55 І НЕ МАЄШ CLUE #2 | ЯКЩО МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І НЕ МАЄШ ЖЕТОН CLUE #2 |
| 22 | 658317d5b9565bc56698a7b8 | IF YOU HAVE THE "Second Key Fragment" #55 ITEM CARD AND CLUE TOKEN #2 | ЯКЩО МАЄШ «Second Key Fragment» #55 І CLUE #2 | ЯКЩО МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І ЖЕТОН CLUE #2 |
| 43 | 658323d8b9565bc56699359a | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 43 | 658323d8b9565bc56699359a | IF YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #1 |
| 50 | 658323cbb9565bc5669933ab | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 3 |
| 52 | 658342a9b9565bc56699bbcb | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 4 |
| 68 | 658348b9b9565bc56699fd81 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 68 | 658348b9b9565bc56699fd81 | IF YOU DO NOT HAVE THE "RUDE" #10 EFFECT CARD, AND YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ «RUDE» #10 І НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «RUDE» #10 І НЕ МАЄШ ЖЕТОН CLUE #1 |
| 69 | 658348b3b9565bc56699fcbb | IF THE Action Token #1 (Phase II) IS ON THE TILE, AND YOU HAVE THE "Second Key Fragment" #55 ITEM CARD | ЯКЩО ЖЕТОН ACTION #1 (ФАЗА II) НА ТАЙЛІ Й ТИ МАЄШ «Second Key Fragment» #55 | ЯКЩО ЖЕТОН ACTION #1 (ФАЗА II) НА ТАЙЛІ Й ТИ МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 |
| 83 | 65834c73b9565bc5669a3867 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 107 | 65835a4db9565bc5669a5ce3 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 110 | 65835a3db9565bc5669a5a2b | IF YOU DO NOT HAVE THE  "Second Key Fragment" #55 ITEM CARD AND YOU DO NOT HAVE THE "EXIT STRATEGY" #72 EFFECT CARD | ЯКЩО ТИ НЕ МАЄШ «Second Key Fragment» #55 І НЕ МАЄШ «EXIT STRATEGY» #72 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І НЕ МАЄШ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 111 | 65835a38b9565bc5669a5945 | DISCARD CLUE TOKEN #1 | СКИНЬ CLUE #1 | СКИНЬ ЖЕТОН CLUE #1 |
| 112 | 65835a32b9565bc5669a5860 | SET "Curator" #41 AND INVESTIGATION AREA TOKEN #1 ON THE DESIGNATED HEXES | ПОСТАВ «Curator» #41 І INVESTIGATION AREA #1 НА ПОЗНАЧЕНІ ГЕКСИ | ПОСТАВ «Curator» #41 І ЖЕТОН INVESTIGATION AREA #1 НА ПОЗНАЧЕНІ ГЕКСИ |
| 113 | 65835a2db9565bc5669a577c | IF ANY CHARACTER HAS THE “EXIT STRATEGY” #72 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «EXIT STRATEGY» #72 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 116 | 65835a61b9565bc5669a5fa4 | Reminder: The speech bubbles in the setup image are solely meant to distinguish Dialogue NPCs from other NPCs. If it is stated that a Dialogue NPC can no longer be interacted with, you cannot engage in Dialogue with them anymore, even if they are moved.This supercedes the note on Event E.113. | Нагадування. Репліки на схемі розстановки слугують лише для того, щоб відрізнити NPC з діалогами від решти NPC. Якщо вказано, що з NPC з діалогами взаємодіяти більше не можна, то з ним заборонено починати діалог навіть після його переміщення.Це правило має перевагу над приміткою на Подія E.113. | Нагадування. Позначки діалогу на схемі розстановки слугують лише для того, щоб відрізнити NPC з діалогами від решти NPC. Якщо вказано, що з NPC з діалогами взаємодіяти більше не можна, то з ним заборонено починати діалог навіть після його переміщення.Це правило має перевагу над приміткою до події E.113. |

### Chapter 13

| № | ID картки | EN | Було | Стало |
|---|---|---|---|---|
| 1 | 65943e80e5509159c898c2cf | IF ACTION TOKEN #4 IS NOT ON THE TILE | ЯКЩО ACTION #4 НЕ НА ТАЙЛІ | ЯКЩО ЖЕТОН ACTION #4 НЕ НА ТАЙЛІ |
| 18 | 6594403de5509159c898ceb2 | IF ANY CHARACTER HAS THE “FORCED LOYALTY” #75 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «FORCED LOYALTY» #75 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «FORCED LOYALTY» #75 |
| 12 | 65944129e5509159c898d7fa | IF “Older Guard” #48 IS ADJACENT TO ACTION TOKEN #4 | ЯКЩО «Older Guard» #48 ПЕРЕБУВАЄ НА ГЕКСІ ПОРУЧ ІЗ ACTION #4 | ЯКЩО «Older Guard» #48 ПЕРЕБУВАЄ НА ГЕКСІ ПОРУЧ ІЗ ЖЕТОНОМ ACTION #4 |
| 15 | 65944122e5509159c898d710 | GAIN 1 STATUS | ОТРИМАЙТЕ ПО 1 STATUS | ОТРИМАЙТЕ 1 STATUS |
| 22 | 65944306e5509159c898ee6c | IF YOU HAVE 2+ WILLPOWER | ЯКЩО В ТЕБЕ Є 2+ СИЛА ВОЛІ | ЯКЩО В ТЕБЕ Є 2+ ОД. СИЛИ ВОЛІ |
| 23 | 65944302e5509159c898edf6 | IF YOU HAVE 3+ WILLPOWER | ЯКЩО В ТЕБЕ Є 3+ СИЛА ВОЛІ | ЯКЩО В ТЕБЕ Є 3+ ОД. СИЛИ ВОЛІ |
| 25 | 659442fee5509159c898ed0d | IF IT IS ON THE TILE, REMOVE ACTION TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ACTION #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН ACTION #4 |
| 26 | 6595d625e5509159c8a6fce3 | IF IT IS ON THE TILE, REMOVE ACTION TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ACTION #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН ACTION #4 |
| 28 | 6594434be5509159c898efde | IF IT IS ON THE TILE, REMOVE ACTION TOKEN #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ACTION #4 | ЯКЩО ЖЕТОН Є НА ТАЙЛІ, ПРИБЕРИ ЖЕТОН ACTION #4 |
| 4 | 675e46e3ea740a1b13e77a87 | IF ANY CHARACTER HAS THE “Second Key Fragment” #55 ITEM CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «Second Key Fragment» #55 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ ITEM «Second Key Fragment» #55 |
| 1 | 65944847e5509159c8990866 | IF ANY CHARACTER HAS THE “EXIT STRATEGY” #72 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «EXIT STRATEGY» #72 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «EXIT STRATEGY» #72 |
| 4 | 659448cfe5509159c8990927 | IF ANY CHARACTER HAS THE “WEAK-WILLED” #50 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «WEAK-WILLED» #50 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «WEAK-WILLED» #50 |
| 5 | 659448d2e5509159c89909bd | IF ANY CHARACTER HAS THE “WEAK-WILLED” #50 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «WEAK-WILLED» #50 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «WEAK-WILLED» #50 |
| 27 | 65944907e5509159c8991597 | IF YOU HAVE THE "Second Key Fragment" #55 ITEM CARD, AND YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО МАЄШ «Second Key Fragment» #55 І НЕ МАЄШ CLUE #2 | ЯКЩО МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І НЕ МАЄШ ЖЕТОН CLUE #2 |
| 27 | 65944907e5509159c8991597 | IF YOU HAVE THE "Second Key Fragment" #55 ITEM CARD AND CLUE TOKEN #2 | ЯКЩО МАЄШ «Second Key Fragment» #55 І CLUE #2 | ЯКЩО МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 І ЖЕТОН CLUE #2 |
| 28 | 6594492ce5509159c8991e02 | IF ANY CHARACTER HAS THE “WEAK-WILLED” #50 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «WEAK-WILLED» #50 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «WEAK-WILLED» #50 |
| 29 | 65944930e5509159c8991eae | IF ANY CHARACTER HAS THE “WEAK-WILLED” #50 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «WEAK-WILLED» #50 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «WEAK-WILLED» #50 |
| 30 | 65944951e5509159c89924e7 | IF “Older Guard” #48 IS ADJACENT TO ACTION TOKEN #4 | ЯКЩО «Older Guard» #48 ПЕРЕБУВАЄ НА ГЕКСІ ПОРУЧ ІЗ ACTION #4 | ЯКЩО «Older Guard» #48 ПЕРЕБУВАЄ НА ГЕКСІ ПОРУЧ ІЗ ЖЕТОНОМ ACTION #4 |
| 48 | 65944987e5509159c8993157 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 48 | 65944987e5509159c8993157 | IF YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #1 |
| 55 | 659449b4e5509159c8993c51 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 3 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 3 |
| 57 | 659449bee5509159c8993df0 | MAKE A PHYSICAL + WEAPONS CHECK DIFFICULTY 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + ЗБРОЮ — СКЛАДНІСТЬ 4 | ВИКОНАЙ ПЕРЕВІРКУ PHYSICAL + WEAPONS — СКЛАДНІСТЬ 4 |
| 73 | 65944a0fe5509159c899514c | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 73 | 65944a0fe5509159c899514c | IF YOU DO NOT HAVE THE "RUDE" #10 EFFECT CARD, AND YOU DO NOT HAVE CLUE TOKEN #1 | ЯКЩО ТИ НЕ МАЄШ «RUDE» #10 І НЕ МАЄШ CLUE #1 | ЯКЩО ТИ НЕ МАЄШ КАРТКУ EFFECT «RUDE» #10 І НЕ МАЄШ ЖЕТОН CLUE #1 |
| 74 | 65944a0be5509159c899506b | IF ACTION TOKEN #3 IS ON THE TILE AND YOU HAVE THE "Second Key Fragment" #55 ITEM CARD | ЯКЩО ACTION #3 НА ТАЙЛІ Й ТИ МАЄШ «Second Key Fragment» #55 | ЯКЩО ЖЕТОН ACTION #3 НА ТАЙЛІ Й ТИ МАЄШ КАРТКУ ITEM «Second Key Fragment» #55 |
| 88 | 65944a66e5509159c8995e03 | IF YOU DO NOT HAVE CLUE TOKEN #2 | ЯКЩО ТИ НЕ МАЄШ CLUE #2 | ЯКЩО ТИ НЕ МАЄШ ЖЕТОН CLUE #2 |
| 88 | 65944a66e5509159c8995e03 | IF ANY CHARACTER HAS THE “WEAK-WILLED” #50 EFFECT CARD | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ «WEAK-WILLED» #50 | ЯКЩО ХОЧА Б ОДИН ПЕРСОНАЖ МАЄ КАРТКУ EFFECT «WEAK-WILLED» #50 |
