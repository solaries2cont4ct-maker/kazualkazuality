/**
 * Portfolio de Solaries Schuster
 * Navegação entre abas e sub-abas
 */

(function () {

  'use strict';


  /* ================================
     ELEMENTOS
     ================================ */

  const body = document.body;

  const audio = new Audio();

  const navLinks =
    document.querySelectorAll(
      '.main-nav .nav-link'
    );

  const tabPanes =
    document.querySelectorAll(
      '.tab-pane'
    );

  const subLinks =
    document.querySelectorAll(
      '.sub-nav .sub-link'
    );

  const subPanes =
    document.querySelectorAll(
      '.sub-pane'
    );

  const closeTabBtn =
    document.getElementById(
      'closeTabBtn'
    );

  const artistNameLink =
    document.querySelector(
      '.artist-name'
    );


  /* ================================
     VOLTAR PARA HOME
     ================================ */

  function goHome() {

    pauseVideos();

    body.classList.add('is-home');

    body.classList.remove('tab-open');


    navLinks.forEach(link => {

      link.classList.remove('active');

    });


    tabPanes.forEach(pane => {

      pane.classList.remove('active');

    });


    if (
      window.location.hash &&
      window.location.hash !== '#home' &&
      window.location.hash !== '#'
    ) {

      history.pushState(
        null,
        '',
        window.location.pathname +
        window.location.search
      );

    }

  }


  /* ================================
     ABRIR ABA PRINCIPAL
     ================================ */

  function openTab(tabId) {

    pauseVideos();

    if (
      !tabId ||
      tabId === 'home'
    ) {

      goHome();

      return;

    }


    const targetPane =
      document.getElementById(tabId);


    if (!targetPane) {

      return;

    }


    body.classList.remove(
      'is-home'
    );

    body.classList.add(
      'tab-open'
    );


    navLinks.forEach(link => {

      if (
        link.getAttribute(
          'data-tab'
        ) === tabId
      ) {

        link.classList.add(
          'active'
        );

      } else {

        link.classList.remove(
          'active'
        );

      }

    });


    tabPanes.forEach(pane => {

      if (
        pane.id === tabId
      ) {

        pane.classList.add(
          'active'
        );

      } else {

        pane.classList.remove(
          'active'
        );

      }

    });

  }


  /* ================================
     ABRIR SUB-ABA
     ================================ */

  function openSubTab(subId) {

    const targetSubPane =
      document.getElementById(
        'sub-' + subId
      );


    if (!targetSubPane) {

      return;

    }


    subLinks.forEach(link => {

      if (
        link.getAttribute(
          'data-sub'
        ) === subId
      ) {

        link.classList.add(
          'active'
        );

      } else {

        link.classList.remove(
          'active'
        );

      }

    });


    subPanes.forEach(pane => {

      if (
        pane.id ===
        'sub-' + subId
      ) {

        pane.classList.add(
          'active'
        );

      } else {

        pane.classList.remove(
          'active'
        );

      }

    });

  }


  /* ================================
     HASH DA URL
     ================================ */

  function handleHashChange() {

    const rawHash =
      window.location.hash
        .replace(/^#/, '');


    /* Imagem ampliada */

    if (openViewer(rawHash)) {

      return;

    }

    hideViewer();


    /* Home */

    if (
      !rawHash ||
      rawHash === 'home'
    ) {

      goHome();

      return;

    }


    /* Sub-abas */

    if (
      rawHash.startsWith(
        'trabalhos-'
      )
    ) {

      const subName =
        rawHash.replace(
          'trabalhos-',
          ''
        );


      openTab(
        'trabalhos'
      );

      openSubTab(
        subName
      );

      return;

    }


    /* Abas principais */

    if (
      [
        'trabalhos',
        'videos',
        'livros',
        'escritos',
        'catalogo',
        'sobre'
      ].includes(rawHash)
    ) {

      openTab(
        rawHash
      );

    }

  }


  /* ================================
     CLIQUES NAS ABAS
     ================================ */

  navLinks.forEach(link => {

    link.addEventListener(
      'click',
      function () {

        const tabId =
          this.getAttribute(
            'data-tab'
          );

        openTab(tabId);

      }
    );

  });


  /* ================================
     CLIQUES NAS SUB-ABAS
     ================================ */

  subLinks.forEach(link => {

    link.addEventListener(
      'click',
      function () {

        const subId =
          this.getAttribute(
            'data-sub'
          );

        openSubTab(
          subId
        );

      }
    );

  });


  /* ================================
     BOTÃO FECHAR
     ================================ */

  if (closeTabBtn) {

    closeTabBtn.addEventListener(
      'click',
      function () {

        goHome();

      }
    );

  }


  /* ================================
     NOME DO ARTISTA
     ================================ */

  if (artistNameLink) {

    artistNameLink.addEventListener(
      'click',
      function (event) {

        event.preventDefault();

        goHome();

      }
    );

  }


  /* ================================
     IMAGEM AMPLIADA (OBRAS E FLASHES)
     Lê as miniaturas da própria grade
     ================================ */

  /* Cria o visualizador se ele não estiver no index.html */
  if (!document.getElementById('viewer')) {

    body.insertAdjacentHTML('beforeend', `
      <div id="viewer" class="lightbox" role="dialog" aria-modal="true" aria-label="Imagem ampliada">
        <button type="button" class="lightbox-close" id="viewerClose" aria-label="Fechar" title="Fechar">×</button>
        <button type="button" class="lightbox-arrow lightbox-prev" id="viewerPrev" aria-label="Imagem anterior" title="Anterior">←</button>
        <div class="lightbox-content">
          <img id="viewerImg" alt="">
          <div class="lightbox-caption" id="viewerCaption"></div>
          <div class="lightbox-counter" id="viewerCounter" aria-live="polite"></div>
        </div>
        <button type="button" class="lightbox-arrow lightbox-next" id="viewerNext" aria-label="Próxima imagem" title="Próxima">→</button>
      </div>
    `);

  }


  /* Blocos antigos de zoom (um por obra): aproveita a legenda e remove */
  document.querySelectorAll('.lightbox:not(#viewer)').forEach(old => {

    const link = document.querySelector(
      '.works-grid .work-image[href="#' + old.id + '"]'
    );

    const br = old.querySelector('.lightbox-caption br');

    if (link && br && !link.dataset.legenda) {

      link.dataset.legenda = br.nextSibling ? br.nextSibling.textContent.trim() : '';

    }

    old.remove();

  });


  const viewer = document.getElementById('viewer');
  const viewerImg = document.getElementById('viewerImg');
  const viewerCaption = document.getElementById('viewerCaption');
  const viewerCounter = document.getElementById('viewerCounter');

  const galleries = {
    trabalhos: Array.from(document.querySelectorAll('.works-grid .work-image')),
    catalogo: Array.from(document.querySelectorAll('.flashes-grid .flash-image-link'))
  };

  let currentTab = null;
  let currentIndex = -1;


  /* data-original (opcional): arquivo grande, quando a miniatura é outra imagem */
  function fullSrc(link) {

    return link.dataset.original || link.querySelector('img').src;

  }


  function openViewer(id) {

    for (const tab in galleries) {

      const index = galleries[tab].findIndex(
        link => link.getAttribute('href') === '#' + id
      );

      if (index !== -1) {

        openTab(tab);
        showImage(tab, index);

        return true;

      }

    }

    return false;

  }


  function showImage(tab, index) {

    const links = galleries[tab];
    const link = links[index];
    const thumb = link.querySelector('img');
    const caption = link.parentElement.querySelector('figcaption').cloneNode(true);

    /* data-legenda substitui a segunda linha da legenda */
    if (link.dataset.legenda) {

      const br = caption.querySelector('br');

      while (br.nextSibling) br.nextSibling.remove();

      br.after(link.dataset.legenda);

    }

    currentTab = tab;
    currentIndex = index;

    /* Mostra a miniatura na hora e troca pela imagem grande quando ela carregar.
       Se o arquivo grande faltar, a miniatura continua na tela. */
    const full = new Image();

    full.onload = () => {

      if (galleries[currentTab][currentIndex] === link) viewerImg.src = full.src;

    };

    viewerImg.src = thumb.src;
    full.src = fullSrc(link);
    viewerImg.alt = thumb.alt;
    viewerCaption.replaceChildren(...caption.childNodes);
    viewerCounter.textContent = (index + 1) + ' / ' + links.length;

    viewer.classList.add('open');
    body.classList.add('viewer-open');

    /* Deixa as vizinhas carregadas para a troca ser imediata */
    [index - 1, index + 1].forEach(i => {

      const neighbor = links[(i + links.length) % links.length];

      new Image().src = fullSrc(neighbor);

    });

  }


  function step(delta) {

    const links = galleries[currentTab];
    const index = (currentIndex + delta + links.length) % links.length;

    showImage(currentTab, index);

    history.replaceState(null, '', links[index].getAttribute('href'));

  }


  function hideViewer() {

    viewer.classList.remove('open');
    body.classList.remove('viewer-open');

  }


  /* Fecha e volta para a grade na altura da imagem que estava aberta */
  function closeViewer() {

    const link = galleries[currentTab][currentIndex];

    hideViewer();

    history.replaceState(null, '', '#' + currentTab);

    link.scrollIntoView({ block: 'center', behavior: 'instant' });
    link.focus({ preventScroll: true });

  }


  /* Cada clique abre a imagem clicada, mesmo se dois blocos tiverem o mesmo #numero */
  Object.keys(galleries).forEach(tab => {

    galleries[tab].forEach((link, index) => {

      link.addEventListener('click', event => {

        event.preventDefault();

        history.pushState(null, '', link.getAttribute('href'));
        showImage(tab, index);

      });

    });

  });

  document.getElementById('viewerPrev').addEventListener('click', () => step(-1));
  document.getElementById('viewerNext').addEventListener('click', () => step(1));
  document.getElementById('viewerClose').addEventListener('click', closeViewer);


  /* Clicar fora da imagem fecha */
  viewer.addEventListener('click', event => {

    if (event.target === viewer) closeViewer();

  });


  /* Teclado: setas trocam a imagem, Esc fecha */
  document.addEventListener('keydown', event => {

    if (!viewer.classList.contains('open')) return;

    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'Escape') closeViewer();

  });


  /* Celular: deslizar para os lados (ignora pinça de zoom) */
  let touchStart = null;

  viewer.addEventListener('touchstart', event => {

    touchStart = event.touches.length === 1 ? event.touches[0] : null;

  }, { passive: true });

  viewer.addEventListener('touchend', event => {

    if (!touchStart) return;

    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    const zoomed = window.visualViewport && window.visualViewport.scale > 1.01;

    touchStart = null;

    if (!zoomed && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {

      step(dx < 0 ? 1 : -1);

    }

  }, { passive: true });

  /* ================================
     VÍDEOS: SÓ TOCAM COM CLIQUE
     ================================ */

  /* Um .mp4 dentro de <iframe> toca sozinho, até com a aba fechada.
     Troca por <video>, que espera o clique. */
  document.querySelectorAll('.video-container iframe').forEach(frame => {

    const src = frame.getAttribute('src') || '';

    if (!/\.(mp4|webm|mov|m4v)$/i.test(src)) return;

    const video = document.createElement('video');

    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = src + '#t=0.001'; /* mostra o primeiro quadro no iPhone */

    video.addEventListener('play', () => audio.pause());

    frame.replaceWith(video);

  });


  /* Ao trocar de aba, pausa o que estiver tocando */
  function pauseVideos() {

    document.querySelectorAll('.video-container video').forEach(
      video => video.pause()
    );

    document.querySelectorAll('.video-container iframe[src*="vimeo"]').forEach(
      frame => frame.contentWindow.postMessage('{"method":"pause"}', 'https://player.vimeo.com')
    );

  }


  /* ================================
     REPRODUTOR DE ÁUDIO
     As faixas ficam no arquivo faixas.js
     ================================ */

  function setupPlayer() {

    const tracks = window.FAIXAS || [];

    const row = document.createElement('div');

    row.className = 'name-row';
    artistNameLink.before(row);
    row.append(artistNameLink);

    row.insertAdjacentHTML('beforeend',
      '<button type="button" class="audio-toggle" aria-expanded="false" aria-controls="audioPanel">áudio</button>'
    );

    row.insertAdjacentHTML('afterend', `
      <div class="audio-panel" id="audioPanel" hidden>
        <div class="audio-controls">
          <button type="button" data-act="prev" aria-label="Faixa anterior">←</button>
          <button type="button" data-act="play">tocar</button>
          <button type="button" data-act="next" aria-label="Próxima faixa">→</button>
          <span class="audio-time">0:00</span>
        </div>
        <input type="range" class="audio-seek" min="0" max="1000" value="0" aria-label="Posição na faixa">
        <ol class="audio-list"></ol>
      </div>
    `);

    const toggle = row.querySelector('.audio-toggle');
    const panel = document.getElementById('audioPanel');
    const playBtn = panel.querySelector('[data-act=play]');
    const time = panel.querySelector('.audio-time');
    const seek = panel.querySelector('.audio-seek');
    const list = panel.querySelector('.audio-list');

    toggle.addEventListener('click', () => {

      panel.hidden = !panel.hidden;
      toggle.setAttribute('aria-expanded', String(!panel.hidden));

    });

    if (!tracks.length) {

      panel.textContent = 'nenhuma faixa ainda';

      return;

    }

    let current = 0;

    const items = tracks.map((track, index) => {

      const button = document.createElement('button');
      const li = document.createElement('li');

      button.type = 'button';
      button.textContent = track.titulo;
      button.addEventListener('click', () => {

        if (index === current && !audio.paused) audio.pause();
        else if (index === current && audio.src) audio.play();
        else load(index);

      });

      li.append(button);
      list.append(li);

      return button;

    });

    function load(index) {

      current = (index + tracks.length) % tracks.length;

      const file = tracks[current].arquivo;

      audio.src = /^https?:/.test(file) ? file : 'audio/' + encodeURIComponent(file);
      seek.value = 0;
      time.textContent = '0:00';

      items.forEach((item, i) => item.classList.toggle('current', i === current));

      audio.play().catch(() => {});

    }

    const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

    playBtn.addEventListener('click', () => {

      if (!audio.src) load(current);
      else if (audio.paused) audio.play();
      else audio.pause();

    });

    panel.querySelector('[data-act=prev]').addEventListener('click', () => load(current - 1));
    panel.querySelector('[data-act=next]').addEventListener('click', () => load(current + 1));

    seek.addEventListener('input', () => {

      if (audio.duration) audio.currentTime = seek.value / 1000 * audio.duration;

    });

    audio.addEventListener('play', () => {

      pauseVideos();
      playBtn.textContent = 'pausar';
      toggle.classList.add('playing');

    });

    audio.addEventListener('pause', () => {

      playBtn.textContent = 'tocar';
      toggle.classList.remove('playing');

    });

    audio.addEventListener('timeupdate', () => {

      if (!audio.duration) return;

      time.textContent = clock(audio.currentTime) + ' / ' + clock(audio.duration);
      seek.value = audio.currentTime / audio.duration * 1000;

    });

    /* Passa para a próxima; depois da última, para */
    audio.addEventListener('ended', () => {

      if (current < tracks.length - 1) load(current + 1);

    });

    audio.addEventListener('error', () => {

      playBtn.textContent = 'tocar';
      toggle.classList.remove('playing');
      time.textContent = 'arquivo não encontrado';

    });

  }


  const tracksFile = document.createElement('script');

  tracksFile.src = 'faixas.js';
  tracksFile.onload = setupPlayer;
  tracksFile.onerror = setupPlayer;
  document.head.append(tracksFile);

  /* ================================
     INICIALIZAÇÃO
     ================================ */

  window.addEventListener(
    'hashchange',
    handleHashChange
  );


  handleHashChange();


})();
