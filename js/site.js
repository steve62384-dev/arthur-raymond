/* Arthur Raymond site script: the question box, and labels for stacked tables on phones. */
{
  const stack = () => {
    for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
      let i = 0, p = c;
      while ((p = p.previousElementSibling)) i += p.colSpan;
      const head = c.closest('table').rows[0].cells[i];
      c.dataset.l = head ? head.textContent : '';
    }
  };
  stack();

  const data = document.getElementById('qa');
  const form = document.getElementById('askf');
  const box = document.getElementById('askq');
  const reply = document.getElementById('reply');
  if (data && form && box && reply) {
    const qa = JSON.parse(data.textContent);
    const words = s => s.toLowerCase().replace(/[^a-z0-9£ ]/g, ' ').split(/\s+/).filter(w => w.length > 2 || /^\d+$/.test(w));
    const show = item => {
      reply.textContent = '';
      const div = document.createElement('div');
      div.className = 'answer';
      const p = document.createElement('p');
      if (item) {
        const b = document.createElement('strong');
        b.textContent = item.q + ' ';
        p.append(b, item.a + ' ');
        const a = document.createElement('a');
        a.href = item.u;
        a.textContent = 'Read the full answer.';
        p.append(a);
      } else {
        p.textContent = 'Steve answers questions by email. Email steve.hunt@arthur-raymond.co.uk with your question, and he will reply in writing.';
      }
      div.append(p);
      reply.append(div);
    };
    const ask = text => {
      const w = words(text);
      if (!w.length) return show(null);
      let best = null, top = 0;
      for (const item of qa) {
        const keys = new Set(words(item.k + ' ' + item.q));
        const score = w.filter(x => keys.has(x)).length;
        if (score > top) { top = score; best = item; }
      }
      show(top > 0 ? best : null);
    };
    form.addEventListener('submit', e => { e.preventDefault(); ask(box.value); });
    for (const b of document.querySelectorAll('.chips button')) {
      b.addEventListener('click', () => { const item = qa[+b.dataset.i]; box.value = item.q; show(item); });
    }
  }
}
