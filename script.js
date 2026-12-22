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

    viewerImg.removeAttribute('src');
    viewerImg.src = thumb.src;
    viewerImg.alt = thumb.alt;
    viewerCaption.replaceChildren(...caption.childNodes);
    viewerCounter.textContent = (index + 1) + ' / ' + links.length;

    viewer.classList.add('open');
    body.classList.add('viewer-open');

    /* Deixa as vizinhas carregadas para a troca ser imediata */
    [index - 1, index + 1].forEach(i => {

      const neighbor = links[(i + links.length) % links.length];

      new Image().src = neighbor.querySelector('img').src;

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
     INICIALIZAÇÃO
     ================================ */

  window.addEventListener(
    'hashchange',
    handleHashChange
  );


  handleHashChange();


})();
