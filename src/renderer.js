export function renderLandingPage(books, onSelect) {
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.className = 'landing-page';

  const container = document.createElement('div');
  container.className = 'landing-container';

  const title = document.createElement('h1');
  title.textContent = 'Книжный Клуб';
  title.className = 'landing-title';
  container.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'books-grid';

  books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.onclick = () => onSelect(book);

    // Image removed by user request

    const info = document.createElement('div');
    info.className = 'book-info';

    const bookTitle = document.createElement('h3');
    bookTitle.textContent = book.title;
    info.appendChild(bookTitle);

    const author = document.createElement('p');
    author.textContent = book.author;
    info.appendChild(author);

    card.appendChild(info);
    grid.appendChild(card);
  });

  container.appendChild(grid);
  app.appendChild(container);
}

export function renderPresentation(book) {
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.className = 'presentation-mode';

  // Apply theme
  const root = document.documentElement;
  root.style.setProperty('--color-primary', book.theme.primary);
  root.style.setProperty('--color-secondary', book.theme.secondary);
  root.style.setProperty('--color-accent', book.theme.accent);

  const slidesContainer = document.createElement('div');
  slidesContainer.className = 'slides-container';

  book.slides.forEach((slide, index) => {
    const section = document.createElement('section');
    section.className = `slide ${slide.type}`;
    section.id = `slide-${index + 1}`;

    let content = '';

    switch (slide.type) {
      case 'hero':
        content = `
          <div class="hero-content">
            <h1 class="title">${slide.title}</h1>
            <h2 class="subtitle">${slide.subtitle}</h2>
            <p class="tagline">${slide.tagline}</p>
            <p class="instruction">${slide.instruction}</p>
          </div>
        `;
        // Set background for hero
        section.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('${book.coverImage}')`;
        section.style.backgroundSize = 'cover';
        section.style.backgroundPosition = 'center';
        break;

      case 'intro':
      case 'footer':
        content = `
          <div class="content-wrapper">
            <h3>${slide.title}</h3>
            <p>${slide.content}</p>
          </div>
        `;
        break;

      case 'section-header':
        content = `
          <h2>${slide.title}</h2>
          <p>${slide.subtitle}</p>
        `;
        break;

      case 'character':
        content = `
          <div class="card">
            <div class="card-image-container">
              <img src="${slide.image}" alt="${slide.name}">
            </div>
            <div class="card-content">
              <h4>${slide.name}</h4>
              <p class="role">${slide.role}</p>
              <p class="description">${slide.description}</p>
              <div class="meme-stamp">${slide.meme}</div>
            </div>
          </div>
        `;
        break;

      case 'plot':
        content = `
          <div class="event-content">
            <div class="event-marker">${slide.marker}</div>
            <h5>${slide.title}</h5>
            <p>${slide.content}</p>
          </div>
        `;
        break;
    }

    section.innerHTML = content;
    slidesContainer.appendChild(section);
  });

  app.appendChild(slidesContainer);

  // Controls
  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.innerHTML = `
    <button id="prev-btn" class="nav-btn">←</button>
    <button id="next-btn" class="nav-btn">→</button>
    <button id="home-btn" class="nav-btn home-btn">🏠</button>
  `;
  app.appendChild(controls);
}
