{
  // Currency: remembers the visitor's choice, otherwise rupees in India and dollars elsewhere.
  const root = document.documentElement;
  const setCur = c => {
    root.dataset.cur = c;
    document.querySelectorAll('.cur button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
  };
  let saved = null;
  try { saved = localStorage.getItem('fb-cur'); } catch {}
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  setCur(saved === 'inr' || saved === 'usd' ? saved : /^Asia\/(Kolkata|Calcutta)$/.test(zone) ? 'inr' : 'usd');
  document.querySelectorAll('.cur').forEach(el => el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    setCur(b.dataset.c);
    try { localStorage.setItem('fb-cur', b.dataset.c); } catch {}
  }));

  // Income Tax Act section lookup on the CA firms page.
  const sel = document.getElementById('old-section');
  if (sel) {
    const show = () => {
      const o = sel.selectedOptions[0];
      document.getElementById('sec-old').textContent = o.value;
      document.getElementById('sec-new').textContent = o.dataset.n;
    };
    sel.addEventListener('change', show);
    show();
  }

  // Contact form: opens the visitor's email app with the enquiry filled in.
  const f = document.getElementById('enquiry');
  if (f) {
    const to = f.dataset.to, ok = document.getElementById('form-note');
    const v = id => document.getElementById(id).value.trim();
    const want = new URLSearchParams(location.search).get('about');
    if (want) for (const o of document.getElementById('interest').options) if (o.dataset.k === want) o.selected = true;
    f.addEventListener('submit', e => {
      e.preventDefault();
      ok.hidden = false;
      if (!v('name') || !/^\S+@\S+\.\S+$/.test(v('email'))) { ok.textContent = 'Please add your name and a valid email.'; return; }
      const body = `Name: ${v('name')}\nEmail: ${v('email')}\nCompany: ${v('company')}\nTeam size: ${v('size')}\nInterested in: ${v('interest')}\n\n${v('message')}`;
      location.href = `mailto:${to}?subject=${encodeURIComponent('Enquiry: ' + v('interest'))}&body=${encodeURIComponent(body)}`;
      ok.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${to}.`;
    });
  }

  // Copy buttons on the blog's code blocks.
  if (navigator.clipboard) document.querySelectorAll('.code').forEach(el => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(el.querySelector('code').textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Select the text to copy it'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 2500);
    });
    el.querySelector('figcaption').append(b);
  });
}
