(() => {
  'use strict';
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const menu = one('#navbar-content');
  const toggle = one('.menu-toggle');
  const compact = matchMedia('(max-width: 950px)');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = compact.matches && !open;
  }
  function layout() {
    toggle.hidden = !compact.matches;
    setMenu(false);
  }
  layout();
  document.documentElement.classList.add('ready');
  compact.addEventListener('change', layout);
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && compact.matches && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  menu.addEventListener('focusout', e => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== toggle) setMenu(false);
  });

  // Only fetch the local Hugo index when a reader asks to search.
  const dialog = one('#search');
  const query = one('#search-query');
  const status = one('#search-status');
  const results = one('#search-hits');
  let index, pending;
  function search() {
    results.replaceChildren();
    const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!index || !words.length) {
      status.textContent = index ? 'Search by keyword or name.' : 'Loading…';
      return;
    }
    const matches = index.filter(x => words.every(w => x.text.includes(w)));
    matches.sort((a,b) => {
      const score = x => words.filter(w => x.title.toLowerCase().includes(w)).length;
      return score(b) - score(a);
    });
    status.textContent = matches.length === 0 ? 'No matches. Try another keyword.' :
      matches.length + (matches.length === 1 ? ' result' : ' results');
    for (const x of matches) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = x.relpermalink;
      link.textContent = x.title;
      const small = document.createElement('small');
      const start = Math.max(0,x.content.toLowerCase().indexOf(words[0])-40);
      small.textContent = (start ? '…' : '') + x.content.slice(start,start+145);
      link.append(small);
      link.addEventListener('click', () => dialog.close());
      li.append(link);
      results.append(li);
    }
  }
  async function openSearch() {
    setMenu(false);
    dialog.showModal();
    query.focus();
    query.select();
    search();
    if (!index) {
      try {
        pending ||= fetch('/index.json').then(r => {
          if (!r.ok) throw Error(r.status);
          return r.json();
        });
        index = (await pending).map(x => {
          const content = (x.content || x.summary || '').replace(/\s+/g,' ').trim();
          return {...x, content, text:[x.title,content,x.tags,x.authors,x.section].join(' ').toLowerCase()};
        });
        search();
      } catch {
        pending = null;
        status.textContent = 'Search is unavailable. Close and reopen to retry.';
      }
    }
  }
  all('.open-search').forEach(b => {b.hidden=false; b.addEventListener('click',openSearch)});
  query.addEventListener('input',search);
  query.addEventListener('keydown',e => {
    if (e.key === 'Enter') one('a',results)?.click();
    if (e.key === 'Escape') {e.preventDefault();dialog.close()}
  });
  one('.close-search').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect();
    if (e.target===dialog && (e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)) dialog.close();
  });

  const topics = one('.directory');
  if (topics) {
    const links = all('a',topics);
    const sections = all('.topic');
    const sync = () => { topics.open = !compact.matches };
    sync();
    compact.addEventListener('change',sync);
    links.forEach(a=>a.addEventListener('click',()=>{
      if (compact.matches) topics.open=false;
    }));
    let active;
    function highlight() {
      const current = sections.filter(x=>x.getBoundingClientRect().top<180).pop() || sections[0];
      if (current === active) return;
      active = current;
      links.forEach(a=>{
        if (decodeURIComponent(a.hash.slice(1)) === current.id) {
          a.setAttribute('aria-current','location');
          const row = a.getBoundingClientRect(), box = topics.getBoundingClientRect();
          if (!compact.matches && (row.bottom>box.bottom-6 || row.top<box.top+40)) {
            topics.scrollTop += row.top - box.top - box.height/2;
          }
        } else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll',highlight,{passive:true});
    highlight();
  }

  function showMember() {
    const card = document.getElementById(location.hash.slice(1));
    if (card?.matches('.orial-people-card')) {
      const details = one('details',card);
      if (details) details.open = true;
    }
  }
  showMember();
  window.addEventListener('hashchange',showMember);

  const filter = one('#filter-year');
  if (filter) {
    const entries=all('.rg-citations li[data-year]');
    const years = [...new Set(entries.map(el=>el.dataset.year).filter(Boolean))].sort().reverse();
    years.forEach(year=>filter.add(new Option(year,year)));
    one('#years').hidden=false;
    function filterPapers() {
      for (const li of entries) li.hidden=!!filter.value && li.dataset.year!==filter.value;
      for (const list of all('.rg-citations')) {
        let empty=one('.empty',list);
        if (!empty) {
          empty=document.createElement('p'); empty.className='empty';
          empty.textContent='No entries for this year.'; list.append(empty);
        }
        empty.hidden=!!one('li:not([hidden])',list);
      }
      one('#paper-count').textContent=filter.value ? entries.filter(x=>!x.hidden).length+' entries in '+filter.value : '';
    }
    filter.addEventListener('change', filterPapers);
    filterPapers();
    window.addEventListener('hashchange',()=>{
      const target=document.getElementById(location.hash.slice(1));
      if (target?.hidden && entries.includes(target)) {
        filter.value=''; filterPapers(); target.scrollIntoView();
      }
    });
  }
  all('code.language-bibtex').forEach((code,i)=>{
    const button = document.createElement('button');
    button.className='copy';
    button.textContent='Copy BibTeX';
    button.setAttribute('aria-label','Copy BibTeX '+(i+1));
    button.addEventListener('click', async()=>{
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent='Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        getSelection().removeAllRanges(); getSelection().addRange(range);
        button.textContent='Selected · copy manually';
      }
      setTimeout(()=>button.textContent='Copy BibTeX',3000);
    });
    code.closest('pre').before(button);
  });
})();
