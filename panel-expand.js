/* panel-expand.js — C++ Tutor
   Раздвижная панель практики: наведение курсора расширяет панель
   с 370px до 780px, кнопка ⤢ закрепляет её в развёрнутом виде.
   Подключение одной строкой перед </body> на любой странице курса:
     <script src="panel-expand.js"></script>
   Если на странице нет #tasksPanel — скрипт ничего не делает. */
(function () {
  var panel = document.getElementById('tasksPanel');
  if (!panel) return;

  // Стили: расширение по наведению/закреплению только на широких экранах
  var style = document.createElement('style');
  style.textContent =
    '#tasksPanel{transition:width .3s ease,transform .3s ease,box-shadow .3s ease;z-index:20}' +
    '@media(min-width:981px){' +
      '#tasksPanel:hover,#tasksPanel.pinned{width:780px;transform:translateX(-410px);box-shadow:-18px 0 40px rgba(0,0,0,.35)}' +
      '#tasksPanel:hover .pinBtn,#tasksPanel.pinned .pinBtn{opacity:1}' +
    '}' +
    '.pinBtn{position:absolute;top:10px;right:10px;background:var(--panel);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:4px 9px;cursor:pointer;font-size:.9em;font-family:inherit;opacity:.55;transition:opacity .2s,border-color .2s}' +
    '.pinBtn:hover{border-color:var(--accent);opacity:1}' +
    '.pinBtn.on{border-color:var(--accent);opacity:1}';
  document.head.appendChild(style);

  // Кнопка закрепления в углу панели
  var btn = document.createElement('button');
  btn.className = 'pinBtn';
  btn.title = 'Закрепить / отпустить панель';
  btn.textContent = '\u2922'; // ⤢
  btn.onclick = function (e) {
    e.stopPropagation();
    panel.classList.toggle('pinned');
    btn.classList.toggle('on');
  };
  panel.insertBefore(btn, panel.firstChild);
})();
