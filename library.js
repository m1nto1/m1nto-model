// The catalogue and book pages share the site's language and hash router.
function createLibrary({pick, authors, articles, reduced}) {
  const root = document.querySelector('#v-library');
  const detail = document.querySelector('#v-book');
  const el = selector => root.querySelector(selector);
  const books = [
    {
      id:'thinking',
      shop:'https://www.chitai-gorod.ru/product/dumay-medlenno-reshay-bystro-2392784', edition:'Думай медленно… решай быстро',
      author:'kahneman', topic:'psychology', article:'halo',
      title:['Думай медленно… решай быстро','Thinking, Fast and Slow'],
      subject:['Интуиция и ошибки мышления','Intuition and judgment'],
      question:['Когда ты в последний раз доверился первому впечатлению вопреки фактам?', 'When did a first impression outweigh the evidence?'],
      note:['Канеман предлагает проследить за двумя способами думать. Один даёт ответ почти сразу, другой требует усилия. Попробуй читать с карандашом. Встретив задачу, запиши первую догадку, а уже потом переходи к объяснению.','Kahneman explores two ways of thinking. One gives us an answer almost instantly, the other takes effort. Keep a pencil nearby. When you reach a problem, write down your first guess before reading the explanation.']
    },
    {
      id:'meditations',
      shop:'https://www.chitai-gorod.ru/product/naedine-s-soboy-razmyshleniya-2454460', edition:'Наедине с собой. Размышления',
      author:'marcus', topic:'philosophy', article:'pause',
      title:['Размышления','Meditations'],
      subject:['Стоицизм и повседневность','Stoicism in daily life'],
      question:['Что ты напомнил бы себе утром перед трудной встречей?', 'What would you tell yourself on the morning of a difficult meeting?'],
      note:['Марк Аврелий пишет для себя. Он возвращается к одним и тем же трудностям, в том числе к раздражению на других людей. Начни со второй книги и обрати внимание, как он готовится встретить человека, который с ним не согласен.','Marcus Aurelius writes to himself, returning to familiar difficulties, including his irritation with others. Start with Book Two. Notice how he prepares to meet someone who disagrees with him.']
    },
    {
      id:'handbook',
      shop:'https://www.chitai-gorod.ru/product/pravila-3170332', edition:'Правила',
      author:'epictetus', topic:'philosophy', article:'control',
      title:['Энхиридион','Enchiridion'],
      subject:['Выбор и границы контроля','Choice and control'],
      question:['Где заканчивается твоя часть работы в разговоре с другим человеком?', 'Where does your part in a conversation end?'],
      note:['В начале «Энхиридиона» Эпиктет разделяет то, что зависит от нас, и то, что нам неподвластно. Вспомни недавний спор. Попробуй найти границу между тем, как ты выразил мысль, и тем, как тебя поняли.','The handbook opens with a distinction between what is up to us and what lies beyond our control. Think back to a disagreement. Where is the boundary between the way you expressed an idea and the way it was understood?']
    },
    {
      id:'apology',
      shop:'https://www.chitai-gorod.ru/product/dialogi-apologiya-sokrata-2938401', edition:'Диалоги. Апология Сократа',
      author:'platon', topic:'philosophy', article:'blindspot',
      title:['Апология Сократа','Apology of Socrates'],
      subject:['Сомнение и самопознание','Doubt and self-knowledge'],
      question:['В какой момент уверенность мешает задать ещё один вопрос?', 'When does certainty stop you from asking another question?'],
      note:['Платон передаёт защитную речь Сократа на суде. Присмотрись к эпизоду, в котором Сократ расспрашивает людей, известных своей мудростью. Как он замечает разницу между знанием и уверенностью в собственном знании?','Plato presents Socrates speaking in his own defence at his trial. Look for the passage where he questions people known for their wisdom. How does he spot the gap between knowing something and feeling certain that you do?']
    },
    {
      id:'republic',
      shop:'https://www.chitai-gorod.ru/product/gosudarstvo-2829723', edition:'Государство',
      author:'platon', topic:'philosophy', article:'cave',
      title:['Государство','Republic'],
      subject:['Познание и образ пещеры','Knowledge and the cave'],
      question:['Как объяснить увиденное тому, кто никогда не выходил из пещеры?', 'How would you describe what you saw to someone who never left the cave?'],
      note:['Проследи за тремя образами в шестой и седьмой книгах. Сначала появляются солнце и разделённая линия, затем пещера. При втором чтении задержись на возвращении узника. Почему в темноте он кажется остальным беспомощным?','Follow three images in Books Six and Seven. First come the sun and the divided line, then the cave. On a second reading, pause at the prisoner’s return. Why does he seem so helpless in the dark?']
    },
    {
      id:'ethics',
      shop:'https://www.chitai-gorod.ru/product/etika-3136091', edition:'Этика',
      author:'aristotle', topic:'philosophy', article:'mean',
      title:['Никомахова этика','Nicomachean Ethics'],
      subject:['Добродетель и чувство меры','Virtue and the mean'],
      question:['Можно ли судить о смелости поступка, не зная обстоятельств?', 'Can you judge an act of courage without knowing the circumstances?'],
      note:['Аристотель связывает благую жизнь с тем, как мы поступаем изо дня в день. Во второй книге он разбирает, как найти меру между крайностями. Выбери один пример и попробуй изменить обстоятельства. Осталась ли мера прежней?','Aristotle connects living well with the choices we make day after day. Book Two considers how to find a mean between extremes. Pick one example and change the circumstances. Does the same response still seem fitting?']
    },
    {
      id:'influence',
      shop:'https://www.chitai-gorod.ru/product/psihologiya-vliyaniya-2898239', edition:'Психология влияния. 7-е расширенное издание',
      author:'cialdini', topic:'psychology', article:'conformity',
      title:['Психология влияния','Influence'],
      subject:['Социальное влияние и конформность','Social influence and conformity'],
      question:['Каким был бы твой выбор, если бы ты не видел чужих оценок?', 'What would you choose if you could not see anyone else’s ratings?'],
      note:['В главе о социальном доказательстве Чалдини разбирает, как чужие действия становятся для нас подсказкой. Вспомни, как ты в последний раз выбирал фильм. Что ты узнал о нём из описания, а что решил, увидев рейтинг?','In the chapter on social proof, Cialdini looks at how we use other people’s actions as clues. Think about the last film you chose. What did you learn from the description, and what did you infer from its rating?']
    }
  ].map((item,i)=>({
    ...item, i, number:String(i+1).padStart(2,'0'),
    writer: authors.find(a=>a.id===item.author),
    label: pick(...item.title),
    category: item.topic==='psychology'?pick('Психология','Psychology'):pick('Философия','Philosophy')
  }));
  const key='m1nto:bookshelf';
  let temporary=false;
  function readShelf(){
    try {
      const ids=JSON.parse(localStorage.getItem(key)||'[]');
      return new Set(books.filter(b=>Array.isArray(ids)&&ids.includes(b.id)).map(b=>b.id));
    } catch {temporary=true; return new Set()}
  }
  let saved=readShelf(), topic='all', shelf=false, returnId='';
  const bookmark='<svg aria-hidden="true" width="17" height="21" viewBox="0 0 17 21"><path d="M2 2H15V19L8.5 14.5L2 19Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const all=pick('Все книги','All books'), mine=pick('Моя полка','My shelf');
  const search=pick('Название, автор или тема','Title, author or topic');
  const notice=pick('Полка доступна только до перезагрузки страницы.','The shelf is available until you reload this page.');
  el('#lib').innerHTML=`
    <div class="reading-room">
      <img src="assets/reading.webp" width="1536" height="1024" loading="lazy" alt="">
      <div>
        <span class="lib-label">m1nto &nbsp; / &nbsp; ${pick('Книги и тексты','Books and texts')}</span>
        <h1>${pick('Библиотека','Library')}</h1>
        <p>${pick('Семь книг о том, как мы думаем, делаем выбор и живём среди других.','Seven books about how we think, make choices and live with others.')}</p>
        <div class="lib-actions">
          <button type="button" class="lib-solid" id="browse-books">${pick('К каталогу','Browse books')} <span>↓</span></button>
          <button type="button" class="lib-outline" id="show-shelf">${bookmark}${mine} <span data-count></span></button>
        </div>
      </div>
    </div>
    <div class="lib-catalog">
      <div class="lib-top">
        <h2 tabindex="-1" id="lib-heading" aria-live="polite" aria-atomic="true"></h2>
        <label class="lib-search">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="m13 13 6 6"/></svg>
          <input type="search" aria-label="${search}" placeholder="${search}">
        </label>
      </div>
      <div class="lib-filters" role="group" aria-label="${pick('Фильтры книг','Book filters')}">
        ${[['all',all],['psychology',books[0].category],['philosophy',books[1].category]].map(([id,name])=>`<button data-topic="${id}">${name}</button>`).join('')}
        <button id="shelf-tab">${bookmark}<span class="shelf-word" data-back="${pick('Назад','Back')}">${mine}</span> <span data-count></span></button>
      </div>
      <p class="shelf-info" hidden></p>
      <div class="lib-notice" role="status"></div>
      <div class="lib-list"></div>
    </div>`;
  const input=el('.lib-search input');
  const find=id=>books.find(b=>b.id===id);
  const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function plate(b){
    return `<span aria-hidden="true" class="plate" style="--col:${b.i%3};--row:${Math.floor(b.i/3)}"></span>`;
  }
  function toggleLabel(b,full){
    const text=saved.has(b.id)?pick('Убрать с полки','Remove from shelf'):pick('На полку','Add to shelf');
    return `<button type="button" class="save-book ${full?'lib-solid':''}" data-save="${b.id}" aria-pressed="${saved.has(b.id)}" aria-label="${text} · ${b.label}" title="${text}">${bookmark}${full?text:''}</button>`;
  }
  function update(){
    const terms=norm(input.value).split(' ');
    const results=books.filter(b=>{
      if(shelf&&!saved.has(b.id)||topic!=='all'&&topic!==b.topic)return false;
      const text=norm([b.writer.name,...b.title,...b.subject,b.category].join(' '));
      return terms.every(t=>text.includes(t));
    });
    root.querySelectorAll('[data-count]').forEach(n=>n.textContent=saved.size);
    root.querySelectorAll('[data-topic]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.topic===topic)));
    el('#shelf-tab').setAttribute('aria-pressed',String(shelf));
    el('#shelf-tab').setAttribute('aria-label', shelf?pick('Вернуться в каталог','Back to catalogue'):mine);
    el('#lib-heading').innerHTML=(shelf?mine:pick('Каталог','Catalogue'))+' <sup>'+results.length+'</sup>';
    el('.shelf-info').hidden=!shelf;
    el('.shelf-info').textContent=pick('Полка сохраняется в этом браузере.','Your shelf is saved in this browser.');
    el('.lib-notice').textContent=temporary?notice:'';
    el('.lib-list').innerHTML=results.length ? results.map(b=>`
      <article class="lib-entry">
        <a href="#book-${b.id}">${plate(b)}
          <div class="lib-copy">
            <span class="lib-label">${b.number} &nbsp; / &nbsp; ${b.category}</span>
            <h3>${b.label}</h3>
            <span class="byline">${b.writer.name}</span>
            <p>${pick(...b.subject)}</p>
          </div>
        </a>
        ${toggleLabel(b,false)}
      </article>`).join(''):`<div class="lib-empty"><p>${shelf&&!saved.size?pick('Полка пока пуста. Нажми на закладку рядом с книгой, чтобы сохранить её здесь.','Your shelf is empty. Select a bookmark next to a book to save it here.'):pick('Таких книг не нашлось.','No books match your search.')}</p><button class="lib-outline" data-reset>${pick('Показать все книги','Show all books')}</button></div>`;
    if(temporary)el('.shelf-info').hidden=true;
  }
  function scrollToBooks(){
    el('#lib-heading').focus({preventScroll:true});
    el('.lib-catalog').scrollIntoView({behavior:reduced?'instant':'smooth'});
  }
  function browse(personal){
    shelf=personal;topic='all';input.value='';update();scrollToBooks();
  }
  input.oninput=update;
  el('#browse-books').onclick=()=>browse(false);
  el('#show-shelf').onclick=()=>browse(true);
  el('#shelf-tab').onclick=()=>{shelf=!shelf;update()};
  root.addEventListener('click',e=>{
    const f=e.target.closest('[data-topic]');
    if(f){topic=f.dataset.topic;update()}
    if(e.target.closest('[data-reset]'))browse(false);
    const link=e.target.closest('.lib-entry a');
    if(link)returnId=link.hash.slice(6);
  });
  function showBook(id){
    const b=find(id);
    if(!b)return false;
    const related=articles.find(a=>a.id===b.article);
    const next=books[(b.i+1)%books.length];
    detail.innerHTML=`
      <div class="lib-nav"><a href="#library">← ${pick('Библиотека','Library')}</a><span class="lib-label">${b.number} / 07</span></div>
      <div class="lib-front">
        <span class="lib-label">${b.category}</span>
        <h1>${b.label}</h1>
        <a href="#t-${b.author}">${b.writer.name} ↗</a>
      </div>
      <div class="lib-record">
        <aside>${plate(b)}
          <div class="lib-label">${pick('Автор','Author')}</div>
          <a href="#t-${b.author}">${b.writer.name} ↗</a>
          <div>${b.writer.dates}</div>
        </aside>
        <div class="lib-essay">
          <span class="lib-label">${pick(...b.subject)}</span>
          <h2>${pick(...b.question)}</h2>
          <p>${pick(...b.note)}</p>
          <div class="lib-actions">${toggleLabel(b,true)}<a class="lib-outline" href="#library" data-open-shelf>${mine} <span data-count>${saved.size}</span></a></div>
          <div class="lib-notice" role="status">${temporary?notice:''}</div>
          <div class="lib-links lib-buy">
            <span class="lib-label">${pick('Где купить в России','Buy in Russia')}</span>
            <a href="${b.shop}" target="_blank" rel="noopener noreferrer" aria-label="${pick('Читай-город, открыть в новой вкладке','Chitai-Gorod, opens in a new tab')} · ${b.edition}">${pick('Читай-город','Chitai-Gorod')} ↗</a>
            <div>${pick('Печатное издание','Print edition in Russian')} · <span lang="ru">«${b.edition}»</span></div>
          </div>
          <div class="lib-links"><span class="lib-label">${pick('По теме на m1nto','Related on m1nto')}</span>
            <a href="#a-${related.id}">${related.t} →</a>
          </div>
        </div>
      </div>
      <div class="lib-nav"><a href="#library">← ${pick('Библиотека','Library')}</a><a href="#book-${next.id}">${next.label} →</a></div>`;
    return true;
  }
  detail.addEventListener('click',e=>{
    if(e.target.closest('[data-open-shelf]')){
      shelf=true;topic='all';input.value='';returnId='shelf';update();
    }
  });
  function sync(btn){
    update();
    const old=detail.querySelector('[data-save]');
    if(old){
      old.outerHTML=toggleLabel(find(old.dataset.save),true);
      detail.querySelector('[data-count]').textContent=saved.size;
      detail.querySelector('.lib-notice').textContent=temporary?notice:'';
    }
    if(btn){
      const scope=detail.classList.contains('on')?detail:root;
      (scope.querySelector('[data-save="'+btn.dataset.save+'"]')||el('#shelf-tab')).focus({preventScroll:true});
    }
  }
  for(const scope of [root,detail])scope.addEventListener('click',e=>{
    const btn=e.target.closest('[data-save]');
    if(!btn)return;
    const id=btn.dataset.save;
    if(saved.has(id))saved.delete(id);else saved.add(id);
    try{localStorage.setItem(key,JSON.stringify([...saved]));temporary=false}catch{temporary=true}
    sync(btn);
  });
  window.addEventListener('storage',e=>{
    if(e.key===key||e.key===null){saved=readShelf();sync()}
  });
  update();
  return {showBook,restore(){
    if(!returnId)return false;
    const link=el('a[href="#book-'+returnId+'"]');
    returnId='';
    if(link){link.focus({preventScroll:true});link.scrollIntoView({block:'center'})}
    else scrollToBooks();
    return true;
  }};
}

