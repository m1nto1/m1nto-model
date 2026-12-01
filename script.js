<!DOCTYPE html>
<html lang="ru"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="m1nto — психология, философия и практики мышления.">
<title>m1nto — психология и философия</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Manrope:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="style.css">
<link rel="icon" href="images/favicon.svg" type="image/svg+xml"></head><body>
<header><div class="wrap nav"><a class="logo" href="#home">m<b>1</b>nto</a><button class="burger" id="bg">Меню</button>
<nav id="nav"><a href="#home">Главная</a><a href="#psychology">Психология</a><a href="#philosophy">Философия</a><a href="#practice">Практика</a><a href="#library">Библиотека</a><a href="#suggest">Предложить идею</a></nav></div></header>
<main class="wrap">
<section class="view" id="v-home">
<div class="hero"><div><div class="kick">Журнал о мышлении</div><h1>Знай себя — <em style="color:var(--terra)">и свой разум</em></h1><p class="lead">Психология и философия без псевдонауки: от античных мыслителей до современных исследований. Не учим жить — учимся понимать.</p></div><div class="pic" id="heroArt"></div></div>
<div class="quote"><p id="q"></p><span id="qa"></span></div>
<div class="kick">С чего начать</div><div class="steps"><a class="step" href="#a-feelings"><b>I</b><h3>Чувства — не факты</h3><p>Отличаем эмоцию от вывода.</p></a><a class="step" href="#a-control"><b>II</b><h3>Что в моей власти?</h3><p>Стоическое различение.</p></a><a class="step" href="#a-pause"><b>III</b><h3>Пауза перед ответом</h3><p>Простой навык на каждый день.</p></a></div>
<h2>Все материалы</h2>
<div class="tools"><input id="s" type="search" placeholder="Поиск по статьям…" aria-label="Поиск"><span id="chips" style="display:contents"></span></div>
<div class="grid" id="all"></div><p class="empty" id="none">Ничего не найдено.</p>
</section>
<section class="view" id="v-psychology"></section><section class="view" id="v-philosophy"></section>
<section class="view" id="v-practice"><div class="head"><div class="art" id="pa"></div><div><div class="kick">Практика</div><h2>Упражнения для мышления</h2></div></div>
<div class="list"><div class="item"><b>Факты — интерпретации — альтернативы</b><p>Выпиши тревожную мысль в три колонки: что известно, что я предполагаю, какие ещё объяснения возможны.</p></div><div class="item"><b>Дихотомия контроля</b><p>Раздели ситуацию на «зависит от меня» и «не зависит». Определи один следующий шаг из первой колонки.</p></div><div class="item"><b>Вечерний обзор</b><p>Три вопроса на ночь: что я сделал хорошо, где ошибся, что сделаю иначе.</p></div><div class="item"><b>Пауза в 10 секунд</b><p>Прежде чем ответить в напряжённом разговоре, сделай вдох и уточни, что именно ты услышал.</p></div></div>
<h2 style="margin-top:40px">Связанные заметки</h2><div class="grid" id="pg"></div></section>
<section class="view" id="v-library"><div class="kick">Библиотека</div><h2>Книги и источники</h2><div class="list" style="margin-top:18px">
<div class="item"><b>Даниэль Канеман — «Думай медленно… решай быстро»</b><p>Две системы мышления, эвристики и когнитивные искажения.</p></div>
<div class="item"><b>Марк Аврелий — «Размышления»</b><p>Дневник императора-стоика: практика самонаблюдения.</p></div>
<div class="item"><b>Эпиктет — «Энхиридион»</b><p>Краткое руководство по различению подвластного и неподвластного.</p></div>
<div class="item"><b>Платон — «Апология Сократа»</b><p>Речь Сократа на суде и основа философского вопрошания.</p></div><div class="item"><b>Платон — «Государство»</b><p>Диалог, где Сократ излагает образы Солнца, Линии и Пещеры.</p></div><div class="item"><b>Аристотель — «Никомахова этика»</b><p>Эвдемония, добродетели характера и учение о середине.</p></div>
<div class="item"><b>Роберт Чалдини — «Психология влияния»</b><p>Социальное влияние, конформность и принципы убеждения.</p></div></div></section>
<section class="view" id="v-suggest"><div class="kick">Предложить идею</div><h2>О чём нам написать?</h2><p class="lead" style="margin-bottom:12px">Предложи тему, задай вопрос или посоветуй книгу.</p><p style="margin:0 0 22px">Или напиши напрямую в Telegram: <a href="https://t.me/qurryk" target="_blank" rel="noopener" style="color:var(--terra);font-weight:700">@qurryk</a></p>
<form id="f"><div><label>Название темы</label><input name="topic" required></div><div><label>Почему она интересна?</label><textarea name="why" rows="3"></textarea></div><div><label>Вопрос, который хочется разобрать</label><textarea name="question" rows="3"></textarea></div><div><label>Книга или исследование</label><input name="source"></div><button class="btn">Отправить</button><div id="fmsg" role="status"></div></form></section>
<section class="view" id="v-article"><div class="art-page" id="ap"></div></section>
</main>
<footer>m1nto © 2026 · Психология без псевдонауки · Не заменяет консультацию специалиста<br>Связь с автором: <a href="https://t.me/qurryk" target="_blank" rel="noopener" style="color:var(--terra);font-weight:700">@qurryk</a> в Telegram</footer>
<script src="script.js"></script></body></html>
