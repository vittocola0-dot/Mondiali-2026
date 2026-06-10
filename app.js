document.addEventListener('DOMContentLoaded', () => {
  renderNavigation();
  renderGroups();
  initAccordionEvents();
});

// Helper function to generate FlagCDN URL from ISO code
function getFlagUrl(isoCode) {
  // Map special region codes if necessary, otherwise use default flagcdn path
  return `https://flagcdn.com/w80/${isoCode}.png`;
}

// Render the quick-link grid for all groups (A-L)
function renderNavigation() {
  const navGrid = document.getElementById('group-nav-grid');
  if (!navGrid) return;
  
  navGrid.innerHTML = '';
  
  WORLD_CUP_DATA.groups.forEach(group => {
    const navCard = document.createElement('a');
    navCard.href = `#group-section-${group.id}`;
    navCard.className = 'group-nav-card';
    navCard.id = `nav-link-${group.id}`;
    
    // Create preview flags images
    const flagsHtml = group.teams.map(t => 
      `<img class="nav-flag-img" src="${getFlagUrl(t.flag)}" alt="${t.name}" title="${t.name}" onerror="this.style.display='none'">`
    ).join('');
    
    navCard.innerHTML = `
      <span>${group.name}</span>
      <div class="nav-flags-preview">${flagsHtml}</div>
    `;
    
    // Smooth scrolling event
    navCard.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = `group-section-${group.id}`;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        // Expand the target group when navigation link is clicked
        targetEl.classList.add('active');
        
        const offset = 80; // offset for nav/header space
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = targetEl.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
    
    navGrid.appendChild(navCard);
  });
}

// Render the full groups content: teams, team descriptions, match analysis, and details
function renderGroups() {
  const container = document.getElementById('groups-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  WORLD_CUP_DATA.groups.forEach(group => {
    const groupSection = document.createElement('section');
    groupSection.className = 'group-section';
    groupSection.id = `group-section-${group.id}`;
    
    // Header flags preview images
    const flagsPreviewHtml = group.teams.map(t => 
      `<img class="header-flag-img" src="${getFlagUrl(t.flag)}" alt="${t.name}" title="${t.name}" onerror="this.style.display='none'">`
    ).join('');
    
    // Group accordion wrapper structure
    groupSection.innerHTML = `
      <button class="group-header" aria-expanded="false" aria-controls="content-${group.id}">
        <div class="group-title">
          <h2>${group.name}</h2>
          <div class="group-teams-preview">${flagsPreviewHtml}</div>
        </div>
        <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div class="group-content" id="content-${group.id}">
        <div class="group-inner-padding">
          
          <!-- Squadre Sezione -->
          <h3 class="subsection-title">Analisi Squadre</h3>
          <div class="teams-grid">
            ${group.teams.map(team => `
              <div class="team-card">
                <div>
                  <div class="team-card-header">
                    <img class="team-flag-img" src="${getFlagUrl(team.flag)}" alt="Bandiera ${team.name}" onerror="this.src='https://flagcdn.com/w80/un.png'">
                    <h4 class="team-name">${team.name}</h4>
                  </div>
                  <p class="team-desc">${team.analysis}</p>
                </div>
                <div class="team-meta">
                  <div class="team-meta-row">
                    <strong>Punto Forte:</strong> <span>${team.strength}</span>
                  </div>
                  <div class="team-meta-row">
                    <strong>Punto Debole:</strong> <span>${team.weakness}</span>
                  </div>
                  <div class="team-meta-row">
                    <strong>Betting:</strong> <span>${team.betting}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          
          <!-- Partite Sezione -->
          <h3 class="subsection-title">Analisi Partite</h3>
          <div class="matches-grid">
            ${group.matches && group.matches.length > 0 ? group.matches.map((match, idx) => `
              <div class="match-card" id="match-${group.id}-${idx}">
                <div class="match-card-header">
                  <div class="match-teams">${match.title}</div>
                  <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
                <div class="match-card-content">
                  <div class="match-inner-body">
                    <p class="match-analysis">${match.analysis}</p>
                    <div class="match-details-box">
                      
                      <!-- Formazioni Probabili -->
                      <div class="detail-item">
                        <strong>Probabili Formazioni:</strong>
                        <div class="formation-container">
                          <div class="formation-team">${match.lineups.team1}</div>
                          <div class="formation-team">${match.lineups.team2}</div>
                        </div>
                      </div>
                      
                      <!-- Confronto Giocatori Chiave -->
                      <div class="detail-item">
                        <strong>Confronto Giocatori Chiave:</strong>
                        <p>${match.comparison}</p>
                      </div>
                      
                      <!-- Clima e Ambiente -->
                      <div class="detail-item">
                        <strong>Clima e Ambiente:</strong>
                        <p>${match.weather}</p>
                      </div>
                      
                      <!-- Consiglio Betting -->
                      <div class="detail-item betting-info">
                        <strong>Consiglio Betting:</strong>
                        <p>${match.betting}</p>
                      </div>
                      
                    </div>
                  </div>
                </div>
              </div>
            `).join('') : `
              <p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; font-style: italic;">
                Dettagli delle partite in arrivo.
              </p>
            `}
          </div>
          
        </div>
      </div>
    `;
    
    container.appendChild(groupSection);
  });
}

// Initializing accordion click toggle events
function initAccordionEvents() {
  // Main Group Accordions
  const groupHeaders = document.querySelectorAll('.group-header');
  groupHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const section = header.parentElement;
      const isExpanded = section.classList.contains('active');
      const content = header.nextElementSibling;
      
      if (isExpanded) {
        section.classList.remove('active');
        header.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = '0px';
      } else {
        section.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
        
        // Remove maxHeight limit after transition completes to support child accordions smoothly
        setTimeout(() => {
          if (section.classList.contains('active')) {
            content.style.maxHeight = 'none';
          }
        }, 500);
      }
    });
  });

  // Matches Accordions (Sub-accordions)
  const matchHeaders = document.querySelectorAll('.match-card-header');
  matchHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const card = header.parentElement;
      const isExpanded = card.classList.contains('active');
      const content = header.nextElementSibling;
      const groupContent = card.closest('.group-content');
      
      if (isExpanded) {
        card.classList.remove('active');
        content.style.maxHeight = '0px';
      } else {
        card.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        
        // Temporarily adjust parent container height if it is set to a pixel value
        if (groupContent && groupContent.style.maxHeight !== 'none') {
          groupContent.style.maxHeight = (groupContent.scrollHeight + content.scrollHeight) + 'px';
        }
      }
    });
  });
}
