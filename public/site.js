(() => {
  const nav = document.querySelector('#primary-navigation');
  const toggle = document.querySelector('.mobile-toggle');
  const closeNav = () => {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', toggle.dataset.openLabel || 'Abrir menú');
    nav.querySelectorAll('.nav-products[open]').forEach(menu=>menu.removeAttribute('open'));
    document.body.classList.remove('menu-open');
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    nav?.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? (toggle.dataset.closeLabel || 'Cerrar menú') : (toggle.dataset.openLabel || 'Abrir menú'));
    document.body.classList.toggle('menu-open',open);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', closeNav);
  nav?.querySelectorAll('a').forEach((a)=>a.addEventListener('click',closeNav));
  document.addEventListener('keydown', e=>{if(e.key==='Escape') closeNav()});
  document.addEventListener('click', event=>{
    document.querySelectorAll('.nav-products[open]').forEach(menu=>{if(!menu.contains(event.target))menu.removeAttribute('open');});
  });
  const heroSlides=[...document.querySelectorAll('[data-hero-slide]')];
  const heroControls=[...document.querySelectorAll('[data-hero-control]')];
  // Preserve source/CMS wording while displaying all-caps headings in sentence case.
  const sentenceCase = element => {
    const locale=document.documentElement.lang;
    if(element.textContent!==element.textContent.toLocaleUpperCase(locale))return;
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    let node,first=true;
    while((node=walker.nextNode())){
      node.textContent=node.textContent.toLocaleLowerCase(locale).normalize('NFC');
      if(first&&/\p{L}/u.test(node.textContent)){
        node.textContent=node.textContent.replace(/\p{L}/u,letter=>letter.toLocaleUpperCase(locale));
        first=false;
      }
    }
  };

  heroControls.forEach(button=>button.addEventListener('click',()=>{
    const index=Number(button.dataset.heroControl),slide=heroSlides[index];
    if(!slide)return;
    document.querySelector('.atelier-hero').dataset.heroKind=slide.dataset.slideKind;
    document.querySelector('#hero-title').innerHTML=slide.querySelector('[data-slide-title]').innerHTML;
    if(slide.dataset.sentenceCase)sentenceCase(document.querySelector('#hero-title'));
    document.querySelector('#hero-subtitle').textContent=slide.querySelector('[data-slide-subtitle]').textContent;
    const contact=document.querySelector('#hero-contact'),link=slide.querySelector('[data-slide-contact]');
    contact.setAttribute('href',link.getAttribute('href'));
    contact.firstChild.textContent=link.textContent+' ';
    document.querySelectorAll('[data-hero-image]').forEach(image=>{image.hidden=Number(image.dataset.heroImage)!==index;});
    heroControls.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
  }));
  // All four lists and their links remain available without JavaScript.
  const finder = document.querySelector('.finder');
  if (finder) {
    const links = [...finder.querySelectorAll('.finder-menu a')];
    const panels = [...finder.querySelectorAll('.finder-results section')];
    const show = (hash) => {
      const active = links.find(a => a.hash === hash) || links[0];
      for (const link of links) {
        if (link === active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
      for (const language of document.querySelectorAll('.language-switch a')) {
        language.hash = hash === active.hash ? hash : '';
      }
      for (const panel of panels) panel.hidden = '#' + panel.id !== active.hash;
    };
    finder.classList.add('enhanced');
    const fromLocation = () => {
      if (links.some(link => link.hash === location.hash)) {
        show(location.hash);
        finder.scrollIntoView();
      }
    };
    show(location.hash);
    if (links.some(link => link.hash === location.hash)) finder.scrollIntoView();
    window.addEventListener('hashchange', fromLocation);
    for (const link of [...links, ...document.querySelectorAll('.hero-bottom a')]) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(link.hash);
        if (link.hash !== location.hash) history.pushState(null, '', link.hash);
        if (!finder.contains(link)) {
          finder.querySelector('[aria-current]').focus({preventScroll: true});
          finder.scrollIntoView();
        }
      });
    }
  }

  // Only carry recognized public product codes across language changes.
  const select = document.querySelector('#service');
  const requested = new URLSearchParams(location.search).get('tipo');
  if (select) {
    const updateLanguageLinks = () => {
      document.querySelectorAll('.language-switch a').forEach(link => {
        link.search = select.value ? new URLSearchParams({tipo: select.value}).toString() : '';
      });
    };
    if (requested && [...select.options].some(option => option.value === requested)) {
      select.value = requested;
      updateLanguageLinks();
    }
    select.addEventListener('change', updateLanguageLinks);
    select.form.addEventListener('reset', () => queueMicrotask(updateLanguageLinks));
  }
  document.querySelector('#interest-form')?.addEventListener('submit', async (event)=>{
    event.preventDefault();
    const form=event.currentTarget;
    if(!form.reportValidity()) return;
    const out=document.querySelector('#form-message');
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    if(out) out.textContent = form.dataset.pending;
    try {
      const choice = form.querySelector('#service option:checked');
      const first = form.elements.name.value.trim(), last = form.elements.last_name.value.trim();
      const response = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: `${first} ${last}`, first_name: first, last_name: last, email: form.elements.email.value, phone: form.elements.phone.value, message: form.elements.message?.value || '', form: form.dataset.form, insurance_type: choice?.value || 'auto', service: choice?.dataset.service || form.dataset.service, consent: form.elements.consent.checked, website: form.elements.website.value, locale: form.dataset.locale || 'es' }) });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      if(out) out.textContent = form.dataset.success;
    } catch { if(out) out.textContent = form.dataset.error; }
    finally { button.disabled = false; }
  });
})();
