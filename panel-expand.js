/* panel-expand.js — раздвижная панель практики для страниц C++ Tutor
   Подключать в самом конце <body>: <script src="panel-expand.js"></script>
   Работает с #tasksPanel (уроки) и #sidePanel (страницы курса ПЗ).
   Тёмные/цветные темы: плотный фон var(--codebg) как в ПЗ 1.
   Светлая тема: фон не меняется, но в раскрытом виде панель непрозрачная,
   чтобы не просвечивала текст теории. */

(function () {
  function init() {
    var panel = document.getElementById('tasksPanel') || document.getElementById('sidePanel');
    if (!panel) return;                      // на главной панели нет — тихо выходим
    if (panel.getAttribute('data-expand-ready')) return; // защита от повторного запуска
    if (document.getElementById('pinBtn')) {  // страница уже имеет свою кнопку (ПЗ 1)
      panel.setAttribute('data-expand-ready', '1');
      return;
    }

    var css = [
      '#' + panel.id + '{position:relative;transition:width .3s ease,transform .3s ease,background-color .3s ease,box-shadow .3s ease}',
      '#' + panel.id + ':hover,#' + panel.id + '.pinned{width:780px;transform:translateX(-410px);z-index:50;box-shadow:0 10px 28px rgba(0,0,0,.4)}',
      /* плотный «кодовый» фон — как панель на странице ПЗ 1 */
      'body.dark #' + panel.id + ',body.green #' + panel.id + ',body.pink #' + panel.id + ',body.orange #' + panel.id + ',',
      'body:not(.light) #' + panel.id + '{background:var(--codebg)}',
      /* светлая тема: цвет панели не трогаем, но в раскрытом виде делаем непрозрачной */
      'body.light #' + panel.id + ':hover,body.light #' + panel.id + '.pinned{background:#f4f6fc}',
      '#pinBtn{position:absolute;top:6px;right:10px;width:30px;height:30px;border:1px solid var(--border);' +
        'border-radius:9px;background:var(--panel);color:var(--text);cursor:pointer;font-size:1em;' +
        'opacity:.45;transition:opacity .2s,border-color .2s,color .2s;z-index:10}',
      '#' + panel.id + ':hover #pinBtn{opacity:1}',
      '#pinBtn:hover{border-color:var(--accent);color:var(--accent)}',
      '#pinBtn.on{border-color:var(--accent);color:var(--accent);opacity:1}',
      '@media(max-width:980px){#' + panel.id + ':hover,#' + panel.id + '.pinned{width:auto;transform:none;box-shadow:none}}'
    ].join('\n');

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id = 'pinBtn';
    btn.textContent = '⤢';
    btn.title = 'Закрепить панель (клик — закрепить/отпустить)';
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      panel.classList.toggle('pinned');
      btn.classList.toggle('on', panel.classList.contains('pinned'));
    });
    panel.appendChild(btn);
    panel.setAttribute('data-expand-ready', '1');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
