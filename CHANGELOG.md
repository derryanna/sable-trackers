# Changelog

## 0.7.5 — 23 December 2026

### Исправления

**Размышления в теге `<thinking>` больше не уходят вспомогательной модели.** Раньше вырезался только `<think>`.

Запросы к вспомогательной модели, проверка профиля и список служебных блоков теперь берутся из общего ядра расширений Sable.

### Fixes

**Thoughts in a `<thinking>` tag no longer go to the side model.** Only `<think>` was cut out before.

Requests to the side model, the profile check and the list of helper blocks now come from the shared core of the Sable extensions.

## 0.7.4 — 23 December 2026

### Исправления

**Картинка больше не съедает обновление трекеров.** Если картинка дорисовывалась раньше, чем приходил ответ вспомогательной модели, трекеры считали сообщение изменённым и выбрасывали ответ.

**Список запретов из Sable Echo.** Трекеры теперь умеют принимать его вместо своего. Включается в настройках Echo (нужна версия 0.5.3 или новее).

### Fixes

**A picture no longer eats a tracker update.** When a picture finished before the side model answered, the trackers took the message for a changed one and threw the answer away.

**The ban list from Sable Echo.** The trackers can now take it in place of their own. Switch it on in Echo's settings (version 0.5.3 or newer).

## 0.7.3 — 23 December 2026

Для вас ничего не меняется. Мелкие общие части (проверка и сжатие фоновой картинки, цвет текста, файл темы, скачивание файла) теперь берутся из общего ядра расширений Sable: исправление делается один раз для всех. Настройки, темы и чаты остаются прежними.

Nothing changes for you. Small common parts (checking and shrinking the background picture, text colour, the theme file, file downloads) now come from the shared core of the Sable extensions, so a fix is made once for all of them. Settings, themes and chats stay as they are.

## 0.7.2 — 22 December 2026

### Исправления

**Незакрытый блок «Тайн сюжета» больше не съедает ответ.** Если модель открыла блок и не закрыла его, весь текст после тега пропадал из сообщения и из свайпа. Теперь вырезаются только закрытые блоки, незакрытый остаётся в тексте сообщения (на экране его может скрывать правило отображения, текст виден в правке).

**Длинная череда пробелов в ответе больше не подвешивает вкладку.** С включёнными «Тайнами сюжета» такой ответ разбирался несколько секунд.

**Потеря состояния при удалении ответов больше не проходит молча.** Хранятся состояния последних ответов (по умолчанию трёх). Если удалить их все, досье и связи пропадают вместе с ними; теперь трекеры об этом говорят и предлагают ⟳.

### Fixes

**An unclosed «Story secrets» block no longer eats the reply.** When the model opened the block and never closed it, everything after the tag was lost from the message and its swipe. Only closed blocks are cut now; an unclosed one stays in the message text (the display rule may still hide it on screen; the text is there when you edit the message).

**A long run of spaces in a reply no longer freezes the tab.** With «Story secrets» on, such a reply took seconds to process.

**Losing the state by deleting replies is no longer silent.** The states of the latest replies are kept (three by default). Delete all of those and the dossiers and bonds go with them; the trackers now say so and point to ⟳.

### Исправление 0.7.1

**«Тайны сюжета» снова собираются при стриминге.** В 0.7.1 блок тайн перестал вырезаться и записываться, если ответ приходил потоком, а также после «Перегенерировать» и «Продолжить» без стриминга: блок оставался виден в ответе. Исправлено; защита 0.7.1 (не трогать ответ при выключенных трекерах) осталась.

### A fix for 0.7.1

**«Story secrets» are collected again with streaming on.** In 0.7.1 the notebook block was no longer cut and recorded when the reply was streamed, and after Regenerate or a non-streamed Continue: the block stayed visible in the reply. Fixed; the 0.7.1 guard (leave the reply alone while the trackers are off) stays.

## 0.7.1 — 1 December 2026

### Исправления

**«Тайны сюжета» не трогают ответ, когда трекеры выключены.** Блок тайн вырезался из ответа до проверки, включено ли расширение: с выключенными трекерами, на паузе или в приветствии текст после тега мог пропасть. Теперь блок вырезается только из ответа, для которого тайны действительно запрашивались.

**Удаление свайпа больше не путает трекеры.** Оставшийся свайп получал состояние удалённого. Теперь записи сдвигаются вместе со свайпами.

**Ручная правка не обрезает длинные списки.** Если набралось больше 40 тайн или больше 50 персонажей, правка одной строки стирала всё сверх лимита. Лимиты остались только для ответов модели.

**Битый список от модели не стирает сохранённый.** Если вспомогательная модель прислала список без единой годной строки, прежний список остаётся. Пустой список по-прежнему очищает раздел.

**Выключенный «Другой ход» не работает вхолостую.** Он перебирал все сообщения чата при каждом ответе и свайпе, даже выключенный.

### Fixes

**«Story secrets» leaves the reply alone when the trackers are off.** The notebook block was cut from the reply before checking that the extension was on: with the trackers off, paused, or in a greeting, the text after the tag could vanish. The block is now cut only from a reply the notebook was really requested for.

**Deleting a swipe no longer mixes up the trackers.** The remaining swipe used to get the deleted swipe's state. Entries now shift together with the swipes.

**A manual edit no longer trims long lists.** With more than 40 truths or more than 50 characters saved, editing one row dropped everything over the limit. The limits now apply to model output only.

**A broken list from the model no longer wipes the saved one.** If the side model returns a list with no usable row, the previous list stays. An empty list still clears the section.

**«Another turn» does no work while it is off.** It used to scan every message of the chat on each reply and swipe, even when switched off.

## 0.7.0 — 16 November 2026

### Другой ход

**Новая кнопка «Другой ход» в панели трекеров**, под строкой заголовка; по умолчанию выключена (настройки, группа действий). Работает с последним ответом персонажа. Обычный свайп часто возвращает ту же сцену другими словами. Кнопка просит вспомогательную модель кратко пересказать ответ, который сейчас на экране, и отдаёт эту выжимку основной модели на один новый свайп с просьбой повести сцену иначе: другие решения, другое развитие или другой финал, без случайных событий ради отличия. Обычные свайпы не меняются, в пресет ничего не добавляется, трекеры выжимку не видят. Новый вариант подписан «Другой ход · от ответа №N», а кнопка «Что передали модели» показывает точную вставку последней попытки. Повторное нажатие во время работы отменяет запрос. В групповых чатах кнопки нет.

### Another turn

**A new «Another turn» button in the trackers panel**, under the title row; off by default (settings, actions group). It works on the last character reply. A plain swipe often returns the same scene in other words. The button asks the side model for a short digest of the reply you are looking at and gives it to the story model for one new swipe, with a request to take the scene somewhere else: other choices, another development or another ending, with no random events just to be different. Ordinary swipes do not change, nothing is added to the preset, and the trackers never see the digest. The new swipe is labelled «Another turn · from reply #N», and «What the model was given» shows the exact insert of the last attempt. Pressing the button again while it works cancels the request. Group chats do not get the button.

## 0.6.0 — 9 November 2026

### Мысли персоны

**Новая галочка «Мысли персоны тоже»** в настройках секций, по умолчанию выключена. Карточка «Мысли» вела только NPC: ваш персонаж не NPC, поэтому вспомогательная модель мысль за него не писала, а мысль, добавленная вручную, сохранялась, но не показывалась и стиралась следующим ходом. С галочкой модель пишет одну мысль и за вашего персонажа (только из того, что вы сами написали, ничего сверх), карточка «Мысли» показывает её под вашим именем, а в раскладке «по персонажам» появляется ваша карточка с этой мыслью. Без галочки всё как раньше.

### Persona thoughts

**A new checkbox, «The user's character's thoughts too»**, in the sections settings, off by default. The Thoughts card tracked NPCs only: your own character is not an NPC, so the side model wrote no thought for them, and a thought you added by hand was saved but never shown and was dropped by the next turn. With the checkbox on, the side model writes one thought for your character as well (only from what you wrote, nothing beyond), the Thoughts card shows it under your name, and the People layout gets a card for you with that thought. Off, nothing changes.

### Окно промптов: «Тайны сюжета» без «null»

**Строка «Тайны сюжета» в редакторе промптов показывала слово `null`** и после «По умолчанию» тоже. У этого раздела нет инструкции для вспомогательной модели, правила получает основная модель, и редактор брал пустое значение вместо них. Теперь строка показывает те самые правила на выбранном языке; сам промпт и раньше уходил правильный.

### Prompt editor: «Story secrets» without «null»

**The «Story secrets» row of the prompt editor showed the word `null`**, and «Default» left it there. The section has no side-model instructions, the story model gets the rules, and the editor took the empty value instead of them. The row now shows those rules in the chosen language; the prompt itself was already correct.

## 0.5.1 — 22 October 2026

### Трекеры не сочиняют

**Жёстче правило «только со страницы».** Вспомогательная модель иногда дописывала то, чего в чате не было: намёк превращался в факт, «кто-то с причала» в «смотрителя гавани, который был должен», догадка в «новую зацепку», а планировщик придумывал предметы и мотивы. Общее правило теперь требует, чтобы каждая запись сводилась к словам на странице: чат, карточка, лор или прошлое состояние; расплывчатое записывается расплывчато, а чего никто не говорил, в состояние не попадает. Нити держат только то, что персонажи сами подняли, без дедукций и «зацепок»; семена записываются как случились, без расширений; секрет NPC заполняется только из уже показанного, иначе остаётся пустым; план предлагает ходы только из существующих нитей, таймеров и присутствующих NPC, без новых предметов, мест, травм, персонажей и мотивов.

**Заметки больше не спорят с чатом.** Шапка вставки говорит основной модели прямо: здесь только то, что уже было в чате, новых фактов нет, а при расхождении прав чат.

### Trackers stop making things up

**A harder «page only» rule.** The side model sometimes wrote what the chat had not: a hint became a fact, «someone from the docks» became «the harbour master who owed a debt», a guess became «a new lead», and the planner invented objects and motives. The common rule now requires every recorded item to trace to words on the page (chat, card, lore or previous state); vague lines stay vague, and what nobody said stays out. Threads keep only what characters themselves raised, with no deductions or leads; seeds are recorded as they happened, never extended; an NPC's secret is filled only from what the chat already showed, otherwise left empty; the planner proposes beats only from existing threads, timers and present NPCs, with no new objects, places, injuries, characters or motives.

**The notes no longer argue with the chat.** The injection header tells the story model plainly: this records what the chat has shown, adds no facts, and where it differs from the chat, the chat wins.

## 0.5.0 — 18 October 2026

### Тайны сюжета

**Новая карточка «Тайны сюжета».** Основная модель ведёт авторский блокнот: две-три скрытые правды, от кого скрыты, при каком условии выйдут и какие подсказки посеяны. В режиме «в промпт» она каждый ход получает живые тайны и короткие правила, а в конце ответа, который создал тайну, дал подсказку, кого-то посвятил или раскрыл её, дописывает маленький блок `<sable_secrets>`. Расширение вырезает блок из сообщения в момент прихода и хранит блокнот рядом с остальным состоянием чата: в тексте чата, у вспомогательной модели, в векторах и саммари его нет. По умолчанию карточка выключена.

**Правила держит код, а не только промпт.** Живых тайн не больше трёх, одинаковая правда второй раз не создаётся, модель не может переписать тайну (только вы из карточки), подсказка сверяется со словами ответа и помечается «в тексте не найдена», если её там нет. Свайпы и перегенерации откатывают ровно то, что записал тот ответ.

**Спойлеров нет.** Блокнот в ящике спрятан за нажатием, вышедшие тайны лежат в «Отыграно», их можно вернуть в игру. При первом включении ставится одно правило отображения, чтобы блок не мелькал во время стриминга.

### Story secrets

**A new card, «Story secrets».** The story model keeps an author's notebook: two or three hidden truths, who they are hidden from, the condition that brings each one out and the clues it has planted. In **inject** mode it gets the live truths and a short rule set every turn, and a reply that creates, hints at, teaches or reveals a truth ends with a small `<sable_secrets>` block. The extension cuts that block out of the message the moment it arrives and keeps the notebook with the rest of the chat state: nothing of it stays in the chat text or reaches the side model, the vectors or the summaries. The card is off by default.

**The rules live in code, not only in the prompt.** At most three truths are live, the same truth is never created twice, the model cannot rewrite a truth (you can, from the card), and every clue is checked against the words of the reply and marked «not found in the reply» when it is missing. Swipes and regenerations undo exactly what that reply recorded.

**No spoilers.** The notebook sits behind a tap in the drawer, revealed truths move to «Revealed» and can be put back into play. The first switch-on adds one display-only regex rule so the block does not flash while the reply streams.

## 0.4.5 — 17 October 2026

### Починка битого JSON и честная подпись ошибки

**Ответ с опечатками больше не пропадает.** Некоторые вспомогательные модели дописывают ответ до конца, но ошибаются в синтаксисе JSON: лишняя кавычка перед персонажем, незакрытая кавычка в значении, незакрытая скобка. Раньше такой прогон падал целиком, и панель оставалась на прошлом состоянии. Теперь ответ чинится, а если починить целиком нельзя, разделы спасаются по одному: что удалось разобрать, сохраняется, остальное остаётся с прошлого раза и запрашивается снова. В журнале видно, что именно починено или отброшено.

**«Ответ обрезан» только когда он обрезан.** Раньше любой неразобранный ответ подписывался «обрезан, увеличьте Макс. токенов», даже если модель дописала его до конца и лимит ни при чём. Теперь это сообщение остаётся за обрезанными ответами без закрывающего тега, а некорректный JSON, который не удалось починить, называется своим именем с советом сменить модель трекеров.

### Broken JSON repair and an honest failure message

**A reply with slips is no longer lost.** Some side models finish the reply and still slip in the JSON: a stray quote before a character, an unclosed quote in a value, an unclosed bracket. Such a run used to fail as a whole and the drawer stayed on the previous state. The reply is now repaired, and when it cannot be repaired as a whole, its sections are salvaged one by one: what parses is stored, the rest keeps its previous value and is requested again. The log shows what was repaired or dropped.

**"The reply was cut" only when it was cut.** Any unparsed reply used to be labelled "cut, raise Max tokens", even when the model had finished it and the limit had nothing to do with it. That message now stays with truncated replies that lack the closing tag; broken JSON that could not be repaired is named as such, with a hint to pick another model for the trackers.

## 0.4.4 — 15 October 2026

### Длинные метки и подписи показателей

**Метки до 80 символов.** Метка (например, в карточках «Кинки» и «Антикинки» пака Интим+) обрезалась на 40 символах: фраза вроде «Имя · тесный телесный контакт и тренировки» теряла хвост, а редактор не давал ввести больше. Теперь потолок 80 символов, редактор подтягивает его сам.

**Подписи показателей переносятся.** Ключ вида «Имя · arousal» в строках «Возбуждение», «Счётчики» и других карточках-показателях на телефоне прятался за многоточием. Теперь подпись переносится на вторую строку, и многоточие ставится только после неё; колонка подписи на узких экранах той же ширины, что и на широких.

### Longer tags and wrapped stat keys

**Tags up to 80 characters.** A tag (for example in the Intimacy+ «Kinks» and «Dislikes» cards) was cut at 40 characters: a phrase like «Name · close physical contact and training» lost its tail, and the editor refused longer input. The cap is now 80 and the editor follows it.

**Stat keys wrap.** A «Name · arousal» key in «Arousal», «Counters» and other stat cards hid behind an ellipsis on a phone. The key now wraps to a second line before the ellipsis, and the key column on narrow screens is as wide as on wide ones.

## 0.4.3 — 5 October 2026

### Сворачивание персонажей в «Отношениях»

В раскладке по темам каждого персонажа в карточке «Отношения» можно свернуть тапом по строке «Имя → цель» или по стрелке справа: остаётся одна строка, шкалы прячутся. Состояние запоминается для каждого персонажа. NPC, которых нет в сцене, по умолчанию свёрнуты; если у свёрнутого персонажа в последнем ответе сдвинулась шкала, рядом с именем горит точка.

### Fold a character in Bonds

In the topics layout each character in the Bonds card folds by tapping its "Name → target" line or the chevron at the right: one line stays, the scales hide. The state is remembered per character. NPCs who are away start folded; a folded character whose scale moved in the latest reply shows a dot next to the name.

## 0.4.2 — 4 October 2026

### Исправления по независимому аудиту

**Зарезервированные имена.** Ответ вспомогательной модели с id бонда или ключом стата `__proto__`, `constructor` или `prototype` раньше записывал историю статов в общий прототип объектов всей вкладки SillyTavern и мог сломать таверну и соседние расширения до перезагрузки страницы. Теперь парсер отбрасывает такие строки, а история пишет только собственные свойства.

**Черновики принадлежат чату.** Открытый редактор секции, пилюля «Вернуть» после удаления персонажа и заметка о броске закрываются при смене чата; «Сохранить» и «Вернуть» из прошлого чата больше не могут записать его данные в новый.

**Знаковые шкалы.** Редактор в раскладке по темам сохранял отрицательное значение знаковой шкалы как 0; теперь границы берутся из схемы.

**Запятые внутри строк.** Починка висячих запятых применяется, только если JSON не читается как есть; строка вроде «A note , ] intact» больше не портится.

**Сохранение во время сохранения.** Изменение, сделанное, пока предыдущее сохранение метаданных ещё в полёте, теперь досохраняется одним дополнительным запросом.

**Рост состояния.** Накопленные NPC и бонды ограничены 80 записями, досье 150: лишними уходят самые старые, которых нет в свежем ответе; присутствующие NPC не удаляются.

**Инъекция в одну строку.** Переводы строк и управляющие символы внутри значений состояния схлопываются в пробел перед вставкой в промпт основной модели.

**Формулировки.** Подсказки шкал для вспомогательной модели говорят «toward the target» вместо «toward toward».

### Fixes from the independent audit

**Reserved names.** A side-model reply whose bond id or stat key was `__proto__`, `constructor` or `prototype` used to write the stat history onto the shared object prototype of the whole SillyTavern tab, able to break the tavern and other extensions until a reload. The parser now drops such rows and the history writes own properties only.

**Drafts belong to a chat.** An open section editor, the Undo pill after a person delete and the roll note close on a chat switch; Save and Undo from the previous chat can no longer write its data into the new one.

**Signed scales.** The editor in the topics layout saved a negative signed score as 0; bounds now come from the schema.

**Commas inside strings.** Trailing-comma repair runs only when the JSON does not parse as is; a string like "A note , ] intact" is no longer damaged.

**A save during a save.** A change made while the previous metadata save is still in flight is now saved by exactly one follow-up request.

**State growth.** Accumulated NPCs and bonds are capped at 80, dossiers at 150: the oldest ones missing from the fresh reply go first; present NPCs are never dropped.

**One-line injection.** Newlines and control characters inside state values collapse to a space before the text enters the main model's prompt.

**Wording.** Scale hints for the side model say "toward the target" instead of "toward toward".

## 0.4.1 — 4 October 2026

### Какое состояние уходит в промпт; устойчивость запросов

**Свайп, реген, продолжение.** При свайпе, регенерации или продолжении последнего ответа в промпт уходит состояние **до** этого ответа, а не пересказ того, что вы переписываете. Инжект ставится в момент старта генерации, а не только по событиям сообщений.

**Отставание.** Если состояние отстаёт от чата на один ответ (запуск ещё идёт или упал один раз), оно уходит с пометкой «на момент ответа #N, новые сообщения главнее». Если отстаёт на два и больше, в промпт не уходит ничего, а в статусе и на карточках видно «Состояние отстаёт на M ответов» с кнопкой ⟳.

**Запрос к вспомогательной модели.** Если провайдер отвергает параметры «Размышления модели» (HTTP 400 «unsupported parameters», так ведёт себя лейн Gemini на некоторых прокси), запрос один раз повторяется без них, и профиль запоминается до перезагрузки. Обрезанный ответ даёт сообщение «Ответ обрезан: модель не дописала JSON. Увеличьте «Макс. токенов» (сейчас N) или уменьшите размышления», пустой — «Модель вернула пустой ответ (фильтр содержимого?)». Лимит токенов по умолчанию для новых установок 8000; токены размышлений считаются в него.

**Запрос подписан по именам.** Блоки карточки и персоны в запросе названы: кто персонаж ИИ, кто персонаж пользователя.

### Which state is injected; request resilience

**Swipe, regenerate, continue.** When the last reply is swiped, regenerated or continued, the prompt carries the state **before** that reply, not a retelling of what you are rewriting. The injection is set when generation starts, not only on message events.

**Lag.** When the state is one reply behind the chat (a run still going, or one failure), it is injected with a note "as of reply #N; newer messages take precedence". Two or more replies behind: nothing is injected, and the status and the cards show "State is M replies behind" with the ⟳ control.

**Side-model request.** If the provider rejects the "Model reasoning" parameters (HTTP 400 "unsupported parameters", the behaviour of Gemini lanes on some proxies), the request is retried once without them and the profile is remembered until reload. A cut reply reports "The reply was cut: the model did not finish the JSON. Raise Max tokens (now N) or reduce reasoning"; an empty one "The model returned nothing (content filter?)". The default token limit for new installs is 8000; reasoning tokens count against it.

**Request labelled by name.** The card and persona blocks say who is the AI's character and who is the user's.

## 0.4.0 — 3 October 2026

### Перенос пальцем, карандаш у персонажа, история статов, подсказки, настройки в один этаж

**Перенос карточек между группами.** Карточку можно взять за ручку и унести в другую группу, вытащить из группы или положить в пустую: там, где она ляжет, появляется пунктирный слот «сюда». Паки и группа «Люди» карточки не принимают и приглушаются. Внизу панели на пять секунд всплывает пилюля **«Вернуть»**; она же откатывает удаление группы (теперь в один тап) и «Разложить по группам». Меню «В группу…» осталось.

<p>
<img src="docs/screenshots/drag-slot.png" width="260" alt="Карточка в полёте и слот «сюда» в группе «Мир»">
<img src="docs/screenshots/undo-pill.png" width="260" alt="Пилюля «Вернуть» после переноса">
</p>

**Карандаш на карточке человека.** В раскладке «по персонажам» у каждой карточки человека карандаш в шапке: **«Редактировать»** открывает форму прямо в карточке (персонаж, тайна и «на самом деле», мысль, отношения, досье; недостающие части добавляются кнопками «+»), **«Удалить»** убирает человека из всех четырёх секций с пилюлей «Удалено: … · Вернуть». В подвале группы «Люди» — **«+ Человек»**. Всё пишется одним сохранением: либо целиком, либо ничего. Модель может вернуть удалённого персонажа, пока он есть в тексте.

<p>
<img src="docs/screenshots/person-menu.png" width="260" alt="Меню карандаша на карточке человека">
<img src="docs/screenshots/person-form.png" width="260" alt="Форма человека внутри карточки">
</p>

**История статов паков.** Полоски паков (HP, выносливость, возбуждение, оргазм) получили те же мини-графики, что шкалы отношений. Тап по столбику любого мини-графика показывает «ответ #N · значение» и прокручивает чат к этому сообщению, если оно загружено. Счётчики без максимума истории не ведут. Галочка теперь называется «Мини-графики под полосками».

**Подсказки и статус.** При первом открытии панели четыре короткие подсказки: «Проверь соединение» с выбором профиля прямо в ней, «Выбери, что нравится», «Всё меняется в карточках», «Наслаждайся»; у каждой галочка «Больше не показывать», в настройках кнопка «Показать подсказки снова». Пока профиль не выбран, в статусе кнопка «Нет профиля модели → настроить». Галочка «Пересчитать после правки ответа» убрана: после правки статус показывает «Состояние устарело · ⟳ Пересчитать». Каждое меню режима заканчивается легендой: в промпт — модель это видит, показ — только тебе, выкл — не обновляется.

<p>
<img src="docs/screenshots/hints.png" width="260" alt="Третья подсказка «Всё меняется в карточках»">
<img src="docs/screenshots/spark-tap.png" width="260" alt="Тап по мини-графику: ответ и значение">
<img src="docs/screenshots/menu-period.png" width="260" alt="Меню режима с периодом и легендой">
</p>

**Настройки в один этаж.** У свёрнутой группы настроек под названием перечислено, что внутри; наверху одна строка: что меняется в карточках, а что здесь. Период — в меню чипа режима («Раз в N ответов»). Цвет карточки — последней строкой в её редакторе, цвет группы — в «Редактировать группу»; оба применяются сразу. Импорт из старого Sable стал плашкой в панели, которая появляется только когда в чате есть старые данные.

<p>
<img src="docs/screenshots/editor-colour.png" width="260" alt="Строка «Цвет карточки» в редакторе">
<img src="docs/screenshots/folder-editor.png" width="260" alt="Редактор группы с цветом">
</p>

**Интим+.** Две новые карточки, обе в промпт: **«Влажность»** (шкала 0–100 по описанным признакам) и **«Семя»** (куда, сколько раз и объём, накопительно в пределах сцены). Взрослый гард тот же.

**Запрос к вспомогательной модели.** Блоки карточки и персоны подписаны по именам: кто персонаж ИИ, кто персонаж пользователя. Дешёвая модель больше не путает, чьи глаза какого цвета.

### Finger drag, a pencil on the person card, stat history, hints, settings on one level

**Drag between groups.** Take a card by its handle and carry it into another group, out of a group, or into an empty one: a dashed "here" slot shows where it lands. Packs and the People group do not accept cards and dim. An **Undo** pill appears at the bottom of the panel for five seconds; it also reverts a group delete (now one tap) and Suggested groups. The Group… menu stays.

**A pencil on the person card.** In the people layout every person card has a pencil in its header: **Edit** opens a form inside the card (character, secret and deep down, thought, bonds, dossier; missing parts are added with "+" buttons), **Delete** removes the person from all four sections with a "Deleted: … · Undo" pill. The People group footer gains **+ Person**. Everything is written in one save: all or nothing. The side model may add a deleted character back while the text still mentions them.

**Stat history.** Pack bars (HP, stamina, arousal, climax) get the same sparklines as bond scales. Tapping a bar on any sparkline shows "reply #N · value" and scrolls the chat to that message when it is loaded. Counters without a maximum keep no history. The checkbox is now "History sparklines under bars".

**Hints and status.** On the first opening of the panel, four short hints: "Check the connection" with the profile select inside, "Pick what you like", "Everything changes in the cards", "Enjoy"; each has "Don't show again", and Settings → Actions has "Show the hints again". While no profile is selected the status shows "No model profile → set up". The "Recompute after editing a reply" checkbox is gone: after an edit the status shows "State is stale · ⟳ Recompute". Every mode menu ends with a legend: inject — the model sees it, show — only you, off — not updated.

**Settings on one level.** A folded settings group lists what it holds under its title; one line at the top says what is changed in the cards and what is here. The period lives in the mode chip menu ("Every N replies"). The card colour is the last row of the card editor, the group colour is in "Edit group"; both apply immediately. The legacy import became a banner in the drawer that appears only when the chat has old Sable data.

**Intimacy+.** Two new cards, both injected: **Wetness** (a 0–100 scale from described signs) and **Cum** (where, how many times and how much, cumulative within the scene). The same adult guard.

**Side-model request.** The card and persona blocks are labelled by name: who is the AI's character and who is the user's. A cheap model no longer mixes up whose eyes are which colour.

## 0.3.0 — 3 October 2026

### Шкалы по выбору, раскладка по персонажам, визуал отношений, «Интим+»

**Шкалы отношений** (Настройки → «Шкалы отношений»). Десять встроенных шкал включаются и выключаются по одной, с подписью, что каждая меряет; до шести своих шкал с ключом, названием, фразой для вспомогательной модели и флажком «Высокое значение = трение». Выключенная шкала исчезает из панели, промпта и схемы; инструкция по умолчанию пересобирается из включённых, а своя инструкция в «Опасной зоне» заменяет её целиком.

<p>
<img src="docs/screenshots/bond-scales.png" width="260" alt="Группа «Шкалы отношений» в настройках">
<img src="docs/screenshots/bond-visuals.png" width="260" alt="Карточка отношений с мини-графиками и знаковой шкалой">
</p>

**Визуал отношений.** Под каждой шкалой мини-график за последние двенадцать ответов (Внешний вид → Карточки → «Мини-графики под шкалами»). У любой шкалы, встроенной или своей, галочка «−100…+100»: полоска идёт от центра, влево тёплым, вправо акцентом, число со знаком; модели дописывается, что минус означает противоположное чувство. Сохранённые значения при переключении не меняются.

**Раскладка «по персонажам»** (Настройки → Секции → «Раскладка панели»). Вместо карточек «Персонажи», «Мысли», «Отношения» и «Досье» одна группа «Люди», а внутри по карточке на каждого NPC: присутствие, настроение, «Собирается» и поля, «Тайна» за спойлером, мысль, полоски отношений, досье. Остальные карточки, паки и папки как были. Редактирование пока в раскладке по темам.

<p>
<img src="docs/screenshots/layout-people.png" width="260" alt="Раскладка по персонажам: группа «Люди»">
<img src="docs/screenshots/intimacy-plus.png" width="260" alt="Карточки пака «Интим+»">
<img src="docs/screenshots/packs-sheet.png" width="260" alt="Лист паков с тремя паками">
</p>

**Пак «Интим+ (18+)».** Второй, более откровенный пак, включается отдельно или вместе с «Интимом»: «Оргазм» шкалой накопления, «Контакт» (проникновение, финал), «Зоны» по отдельности, «Кинки» и «Антикинки» только из показанного опыта, «Опыт» как журнал, «После» как состояние после акта. Взрослый гард и охват «кроме меня» те же.

### Scales by choice, layout by people, bond visuals, Intimacy+

**Bond scales** (Settings → Bond scales). The ten built-in scales switch on and off one by one, each with a one-line description; up to six custom scales with a key, a title, a sentence for the side model and a "High value = friction" flag. A switched-off scale leaves the drawer, the prompt and the schema; the default instruction is rebuilt from the enabled scales, while an override in the Danger zone replaces it whole.

**Bond visuals.** A small history line under each scale for the last twelve replies (Appearance → Cards → "History sparklines under scales"). Any scale, built-in or custom, can be signed with a "−100…+100" checkbox: the bar grows from the centre, warm to the left and accent to the right, the number signed; the side model is told that negative means the opposite feeling. Stored values are not rewritten.

**Layout by people** (Settings → Sections → "Drawer layout"). Instead of the NPCs, NPC Inner Chatter, Bonds and New NPC Dossiers cards, one "People" group with a card per NPC: presence, mood, About to and the fields, the Secret spoiler, the thought, the bond bars, the dossier. Everything else renders as before. Editing stays in the topics layout for now.

**Intimacy+ pack (18+).** A second, more explicit pack that works alone or with Intimacy: Climax as a build-up scale, Contact (penetration, release), Zones one by one, Kinks and Dislikes only from shown experience, Experience as a log, Afterglow as the state after the act. The same adult guard and "everyone but me" scope.

## 0.2.0 — 3 October 2026

### Группы, тайны и инструкции по пакам

**Группы.** Карточки можно складывать в свои группы, как категории в Discord. Под карточкой появилась кнопка **«В группу…»**: список ваших групп, «Без группы», «Новая группа…». У группы та же шапка, что у пака: ручка, значок с названием, общая плашка режима (один тап переключает все карточки внутри), сворачивание. Внизу группы **«Редактировать группу»**: название, значок, удаление в два тапа (карточки возвращаются в список). Группы общие для всех чатов. **Настройки → Секции → «Разложить по группам»** создаёт «Мир», «Люди» и «Сюжет» одним тапом.

<p>
<img src="docs/screenshots/folders.png" width="260" alt="Группы в панели">
<img src="docs/screenshots/folder-menu.png" width="260" alt="Меню «В группу…» под карточкой">
<img src="docs/screenshots/folder-editor.png" width="260" alt="Редактор группы">
</p>

**Тайна и «На самом деле».** В строке персонажа первым идёт **«Собирается»** (что NPC собирается сделать прямо сейчас), а тайна и новое поле **«На самом деле»** (одна фраза о том, что он правда чувствует под тем, что показывает) спрятаны за кнопкой **«Тайна»**. Новый ответ персонажа или смена чата закрывают спойлеры обратно. В основной промпт эти поля не попадают. Галочка **Настройки → Секции → «Тайны и «на самом деле» за спойлером»** выключает прятки.

<p>
<img src="docs/screenshots/secret-closed.png" width="260" alt="Строка NPC со свёрнутой тайной">
<img src="docs/screenshots/secret-open.png" width="260" alt="Строка NPC с открытой тайной">
</p>

**Инструкции по пакам.** В «Опасной зоне» инструкции встроенных паков сгруппированы: правила набора первой строкой, затем карточки пака, с пометкой «изменено» на шапке, если что-то внутри отличается от умолчания.

<p>
<img src="docs/screenshots/instructions-by-pack.png" width="260" alt="Инструкции модели, сгруппированные по пакам">
</p>

**Интим: две весёлые карточки.** **«Ачивки»** (значки в духе игровых достижений за явные события в тексте) и **«Комментатор»** (одна-две ехидные фразы голосом спортивного комментатора, документалки о природе, таблоида или телешоу). По умолчанию только показ, в промпт не идут, взрослый гард тот же.

### Groups, secrets and instructions by pack

**Groups.** Cards can be put into your own groups, like Discord categories. A card's footer gained **Group…**: your groups, **No group**, **New group…**. A group has the same header as a pack: handle, icon and title, a shared mode chip (one tap switches every card inside), fold. The group ends with **Edit group**: title, icon, a two-tap delete (the cards return to the list). Groups are global across chats. **Settings → Sections → Suggested groups** creates World, People and Story in one tap.

**Secret and Deep down.** The NPC row starts with **About to** (what the NPC is about to do), while the secret and the new **Deep down** field (one phrase of what the NPC really feels beneath the shown behaviour) sit behind a **Secret** button. A new reply or a chat change hides them again. Neither field enters the main prompt. **Settings → Sections → Secrets and truths behind a tap** turns the hiding off.

**Instructions by pack.** In the Danger zone the built-in packs' instructions are grouped: the pack rules first, then the pack's cards, with a "changed" badge on the group while anything inside differs from the default.

**Intimacy: two playful cards.** **Achievements** (video-game style badges for explicit events) and **Commentator** (a tongue-in-cheek line or two in the voice of a sports commentator, a nature documentary, a tabloid or a dating show). Shown by default, not injected, the same adult guard.

## 0.1.0 — 30 September 2026

Initial public release.
