// App principale per l'area studenti
// Gestisce sidebar, navigazione e logica comune

// Configurazione navigazione
const NAVIGATION = [
    { name: 'Dashboard', path: 'dashboard.html', icon: '📊' },
    { name: 'Segreteria', path: 'segreteria.html', icon: '📄' },
    { name: 'Calendario', path: 'calendario.html', icon: '📅' },
    { name: 'Letture', path: 'letture.html', icon: '📚' },
    { name: 'Prossima Lezione', path: 'prossima-lezione.html', icon: '🎓' },
    { name: 'Terapie', path: 'terapie.html', icon: '🩺' },
    { name: 'Eventi', path: 'eventi.html', icon: '🎭' },
    { name: 'Notifiche', path: 'notifiche.html', icon: '🔔' }
];

// Inizializza l'applicazione
function initApp() {
    // Verifica autenticazione
    if (typeof Auth !== 'undefined') {
        Auth.requireLogin();
    }

    // Inizializza componenti comuni
    initSidebar();
    initUserInfo();
    initMobileMenu(); // Nuovo: gestisce menu mobile
    initResponsiveMenu(); // Mantiene compatibilità desktop
    initCurrentPage();
    updateNotificationBadges(); // Aggiorna badge notifiche

    // Inizializza funzionalità specifiche della pagina
    initPageSpecificFeatures();
}

// Inizializza la sidebar
function initSidebar() {
    const sidebar = document.querySelector('.sidebar-nav ul');
    if (!sidebar) return;

    // Costruisci menu navigazione
    sidebar.innerHTML = NAVIGATION.map(item => {
        const isActive = window.location.pathname.includes(item.path);
        const notificationsCount = item.path === 'notifiche.html' ? getNotificheNonLette().length : 0;

        return `
            <li>
                <a href="${item.path}" class="${isActive ? 'active' : ''}">
                    <span class="nav-icon">${item.icon}</span>
                    ${item.name}
                    ${notificationsCount > 0 ? `<span class="notification-badge">${notificationsCount}</span>` : ''}
                </a>
            </li>
        `;
    }).join('');

    // Gestisci click sui link
    sidebar.addEventListener('click', function(e) {
        if (e.target.tagName === 'A') {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            if (href) {
                window.location.href = href;
            }
        }
    });
}

// Inizializza informazioni utente nella sidebar
function initUserInfo() {
    const sidebarHeader = document.querySelector('.sidebar-header');
    if (!sidebarHeader) return;

    const user = getCurrentUser();
    if (user) {
        sidebarHeader.innerHTML = `
            <h2>${user.nome}</h2>
            <p>${user.annoCorso} - Matr. ${user.matricola}</p>
        `;
    }
}

// Inizializza menu responsive per mobile
function initResponsiveMenu() {
    // Crea toggle button per mobile
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'mobile-menu-toggle';
    toggleBtn.innerHTML = '<span></span><span></span><span></span>';
    toggleBtn.setAttribute('aria-label', 'Apri menu');

    document.body.appendChild(toggleBtn);

    // Gestisci click toggle
    toggleBtn.addEventListener('click', function() {
        const sidebar = document.querySelector('.sidebar');
        sidebar.classList.toggle('open');
    });

    // Chiudi menu quando si clicca fuori (mobile)
    document.addEventListener('click', function(e) {
        const sidebar = document.querySelector('.sidebar');
        const toggleBtn = document.querySelector('.mobile-menu-toggle');

        if (window.innerWidth <= 768 &&
            !sidebar.contains(e.target) &&
            !toggleBtn.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}

// Evidenzia pagina corrente nella navigazione
function initCurrentPage() {
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.sidebar-nav a');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
}

// Inizializza menu mobile (hamburger)
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (mobileMenuBtn && sidebar && overlay) {
        // Toggle menu
        mobileMenuBtn.addEventListener('click', function() {
            const isOpen = sidebar.classList.contains('open');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Chiudi menu cliccando sull'overlay
        overlay.addEventListener('click', function() {
            closeMobileMenu();
        });

        // Chiudi menu quando si clicca su un link della navigazione
        const navLinks = sidebar.querySelectorAll('.sidebar-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMobileMenu();
            });
        });
    }
}

// Apri menu mobile
function openMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const menuBtn = document.getElementById('mobileMenuBtn');

    if (sidebar && overlay && menuBtn) {
        sidebar.classList.add('open');
        overlay.classList.add('active');
        menuBtn.classList.add('active');
    }
}

// Chiudi menu mobile
function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const menuBtn = document.getElementById('mobileMenuBtn');

    if (sidebar && overlay && menuBtn) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        menuBtn.classList.remove('active');
    }
}

// Aggiorna badge notifiche nel header mobile e sidebar
function updateNotificationBadges() {
    const notificationCount = getNotificheNonLette().length;

    // Aggiorna badge nella sidebar
    const sidebarBadge = document.querySelector('.sidebar-nav .notification-badge');
    if (sidebarBadge) {
        if (notificationCount > 0) {
            sidebarBadge.textContent = notificationCount;
            sidebarBadge.style.display = 'flex';
        } else {
            sidebarBadge.style.display = 'none';
        }
    }

    // Aggiorna badge nel header mobile
    const mobileBadge = document.getElementById('notificationBadgeMobile');
    if (mobileBadge) {
        if (notificationCount > 0) {
            mobileBadge.textContent = notificationCount;
            mobileBadge.style.display = 'flex';
        } else {
            mobileBadge.style.display = 'none';
        }
    }
}

// Inizializza logout
function initLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (typeof Auth !== 'undefined') {
                Auth.logout();
            }
        });
    }
}

// Inizializza funzionalità specifiche per pagina
function initPageSpecificFeatures() {
    const currentPage = window.location.pathname.split('/').pop();

    switch (currentPage) {
        case 'dashboard.html':
            initDashboard();
            break;
        case 'segreteria.html':
            initSegreteria();
            break;
        case 'calendario.html':
            initCalendario();
            break;
        case 'letture.html':
            initLetture();
            break;
        case 'prossima-lezione.html':
            initProssimaLezione();
            break;
        case 'terapie.html':
            initTerapie();
            break;
        case 'eventi.html':
            initEventi();
            break;
        case 'notifiche.html':
            initNotifiche();
            break;
    }
}

// Funzionalità Dashboard
function initDashboard() {
    const prossimaLezione = getProssimaLezione();
    const notifiche = getNotificheNonLette().slice(0, 3); // Solo le ultime 3

    // Prossima lezione
    const lessonCard = document.querySelector('.dashboard-card.next-lesson');
    if (lessonCard && prossimaLezione) {
        lessonCard.innerHTML = `
            <h3>📚 Prossima Lezione</h3>
            <p><strong>${prossimaLezione.tema}</strong></p>
            <p>${formatDate(prossimaLezione.data)} alle ${prossimaLezione.ora}</p>
            <p><em>${prossimaLezione.docente}</em></p>
            <p>Aula: ${prossimaLezione.aula}</p>
        `;
    }

    // Notifiche recenti
    const notificationsCard = document.querySelector('.dashboard-card.notifications');
    if (notificationsCard && notifiche.length > 0) {
        notificationsCard.innerHTML = `
            <h3>🔔 Notifiche Recenti</h3>
            ${notifiche.map(n => `
                <p><strong>${n.titolo}</strong><br>
                <small>${n.messaggio.substring(0, 60)}...</small></p>
            `).join('<hr>')}
        `;
    }

    // Prossime scadenze
    const deadlinesCard = document.querySelector('.dashboard-card.deadlines');
    if (deadlinesCard) {
        const pagamenti = getPagamenti();
        const prossimaScadenza = pagamenti.ratePagate.find(r => r.stato === 'in_sospeso');

        if (prossimaScadenza) {
            deadlinesCard.innerHTML = `
                <h3>💰 Prossime Scadenze</h3>
                <p><strong>Rata ${prossimaScadenza.numero}</strong></p>
                <p>Importo: €${prossimaScadenza.importo}</p>
                <p>Scadenza: ${formatDate(prossimaScadenza.dataScadenza)}</p>
                <p class="status overdue">Da pagare</p>
            `;
        }
    }
}

// Funzionalità Segreteria
function initSegreteria() {
    const pagamenti = getPagamenti();
    const container = document.querySelector('.main-content');

    if (container) {
        const content = `
            <div class="page-header">
                <h1>Segreteria</h1>
                <p>Gestione pagamenti e documentazione</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>Situazione Pagamenti</h3>
                </div>
                <div class="card-content">
                    <p><strong>Quota Annuale:</strong> €${pagamenti.quotaAnnuale}</p>
                    <p><strong>Totale Pagato:</strong> €${pagamenti.totalePagato}</p>
                    <p><strong>Residuo da Pagare:</strong> €${pagamenti.totaleResiduo}</p>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>Dettaglio Rate</h3>
                </div>
                <div class="card-content">
                    <!-- Tabella per desktop -->
                    <table class="table desktop-only">
                        <thead>
                            <tr>
                                <th>Rata</th>
                                <th>Importo</th>
                                <th>Scadenza</th>
                                <th>Stato</th>
                                <th>Azione</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${pagamenti.ratePagate.map(rata => `
                                <tr>
                                    <td>${rata.numero}</td>
                                    <td>€${rata.importo}</td>
                                    <td>${formatDate(rata.dataScadenza)}</td>
                                    <td><span class="status ${rata.stato === 'pagata' ? 'paid' : 'pending'}">${rata.stato === 'pagata' ? 'Pagata' : 'Da Pagare'}</span></td>
                                    <td>${rata.stato === 'pagata' ? '<button class="btn btn-secondary">Scarica Ricevuta</button>' : '-'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>

                    <!-- Card per mobile -->
                    <div class="table-mobile-cards mobile-only">
                        ${pagamenti.ratePagate.map(rata => `
                            <div class="table-row-card">
                                <div class="card-field">
                                    <span class="field-label">Rata ${rata.numero}</span>
                                    <span class="field-value">€${rata.importo}</span>
                                </div>
                                <div class="card-field">
                                    <span class="field-label">Scadenza</span>
                                    <span class="field-value">${formatDate(rata.dataScadenza)}</span>
                                </div>
                                <div class="card-field">
                                    <span class="field-label">Stato</span>
                                    <span class="field-value"><span class="status ${rata.stato === 'pagata' ? 'paid' : 'pending'}">${rata.stato === 'pagata' ? 'Pagata' : 'Da Pagare'}</span></span>
                                </div>
                                ${rata.stato === 'pagata' ? `
                                    <div class="card-field">
                                        <button class="btn btn-secondary btn-full">Scarica Ricevuta</button>
                                    </div>
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = content;
    }
}

// Funzionalità Calendario
function initCalendario() {
    const eventi = getCalendario();
    const container = document.querySelector('.main-content');

    if (container) {
        const content = `
            <div class="page-header">
                <h1>Calendario</h1>
                <p>Eventi, lezioni e appuntamenti</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>Prossimi Eventi</h3>
                </div>
                <div class="card-content">
                    ${eventi.map(evento => `
                        <div class="list-item" onclick="showEventDetail(${evento.id})">
                            <h4>${evento.tipo.toUpperCase()}: ${evento.titolo}</h4>
                            <div class="meta">
                                📅 ${formatDate(evento.data)} - 🕐 ${evento.ora}<br>
                                📍 ${evento.luogo} - 👨‍🏫 ${evento.docente}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = content;
    }
}

// Funzionalità Letture
function initLetture() {
    const letture = getLetture();
    const container = document.querySelector('.main-content');

    if (container) {
        const obbligatorie = letture.filter(l => l.obbligatoria);
        const consigliate = letture.filter(l => !l.obbligatoria);

        const content = `
            <div class="page-header">
                <h1>Letture</h1>
                <p>Materiale didattico per le lezioni</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>📖 Letture Obbligatorie</h3>
                </div>
                <div class="card-content">
                    ${obbligatorie.map(lettura => `
                        <div class="list-item">
                            <h4>${lettura.titolo}</h4>
                            <p><em>${lettura.autore} (${lettura.anno})</em></p>
                            <div class="meta">
                                Lezione: ${lettura.lezione}<br>
                                ${lettura.descrizione}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>📚 Letture Consigliate</h3>
                </div>
                <div class="card-content">
                    ${consigliate.map(lettura => `
                        <div class="list-item">
                            <h4>${lettura.titolo}</h4>
                            <p><em>${lettura.autore} (${lettura.anno})</em></p>
                            <div class="meta">
                                Lezione: ${lettura.lezione}<br>
                                ${lettura.descrizione}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = content;
    }
}

// Funzionalità Prossima Lezione
function initProssimaLezione() {
    const lezione = getProssimaLezione();
    const container = document.querySelector('.main-content');

    if (container && lezione) {
        const content = `
            <div class="page-header">
                <h1>Prossima Lezione</h1>
                <p>Dettagli completi della lezione</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>📚 ${lezione.tema}</h3>
                </div>
                <div class="card-content">
                    <p><strong>Data e Ora:</strong> ${formatDate(lezione.data)} alle ${lezione.ora}</p>
                    <p><strong>Docente:</strong> ${lezione.docente}</p>
                    <p><strong>Aula:</strong> ${lezione.aula}</p>
                    <p><strong>Descrizione:</strong> ${lezione.descrizione}</p>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>📖 Lettura Assegnata</h3>
                </div>
                <div class="card-content">
                    <h4>${lezione.lettura.titolo}</h4>
                    <p><em>${lezione.lettura.autore}</em></p>
                    <p class="status ${lezione.lettura.obbligatoria ? 'paid' : 'pending'}">
                        ${lezione.lettura.obbligatoria ? 'Lettura obbligatoria' : 'Lettura consigliata'}
                    </p>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>⚠️ Avvisi Importanti</h3>
                </div>
                <div class="card-content">
                    <ul>
                        <li>Si consiglia di leggere il materiale assegnato prima della lezione</li>
                        <li>Portare eventuali domande o dubbi sul testo</li>
                        <li>La lezione prevede una parte teorica e una discussione guidata</li>
                    </ul>
                </div>
            </div>
        `;

        container.innerHTML = content;
    }
}

// Funzionalità Terapie
function initTerapie() {
    const terapie = getTerapie();
    const container = document.querySelector('.main-content');

    if (container) {
        const content = `
            <div class="page-header">
                <h1>Terapie</h1>
                <p>Sessione di terapia individuale e di gruppo</p>
            </div>

            ${terapie.map(terapia => `
                <div class="card">
                    <div class="card-header">
                        <h3>${terapia.tipo}</h3>
                    </div>
                    <div class="card-content">
                        <p><strong>Data e Ora:</strong> ${formatDate(terapia.data)} alle ${terapia.ora}</p>
                        <p><strong>Luogo:</strong> ${terapia.luogo}</p>
                        <p><strong>Docente:</strong> ${terapia.docente}</p>
                        <p><strong>Descrizione:</strong> ${terapia.descrizione}</p>
                        ${terapia.note ? `<p><strong>Note:</strong> ${terapia.note}</p>` : ''}
                        <button class="btn btn-primary">Partecipa</button>
                    </div>
                </div>
            `).join('')}
        `;

        container.innerHTML = content;
    }
}

// Funzionalità Eventi
function initEventi() {
    const eventi = getEventi();
    const container = document.querySelector('.main-content');

    if (container) {
        const eventiFuturi = eventi.filter(e => e.stato === 'futuro');
        const eventiPassati = eventi.filter(e => e.stato === 'passato');

        const content = `
            <div class="page-header">
                <h1>Eventi e Seminari</h1>
                <p>Seminari, workshop e eventi culturali</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>📅 Eventi Futuri</h3>
                </div>
                <div class="card-content">
                    ${eventiFuturi.map(evento => `
                        <div class="list-item">
                            <h4>${evento.titolo}</h4>
                            <div class="meta">
                                📅 ${formatDate(evento.data)} - 🕐 ${evento.ora}<br>
                                📍 ${evento.luogo} - 👨‍🏫 ${evento.docente}<br>
                                ${evento.descrizione}
                            </div>
                            ${evento.materiali && evento.materiali.length > 0 ? `
                                <div class="mt-20">
                                    <strong>Materiali disponibili:</strong><br>
                                    ${evento.materiali.map(materiale => `<a href="#" class="btn btn-secondary">${materiale}</a>`).join(' ')}
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3>📚 Eventi Passati</h3>
                </div>
                <div class="card-content">
                    ${eventiPassati.map(evento => `
                        <div class="list-item">
                            <h4>${evento.titolo}</h4>
                            <div class="meta">
                                📅 ${formatDate(evento.data)} - 🕐 ${evento.ora}<br>
                                📍 ${evento.luogo} - 👨‍🏫 ${evento.docente}<br>
                                ${evento.descrizione}
                            </div>
                            ${evento.materiali && evento.materiali.length > 0 ? `
                                <div class="mt-20">
                                    <strong>Materiali disponibili:</strong><br>
                                    ${evento.materiali.map(materiale => `<a href="#" class="btn btn-secondary">${materiale}</a>`).join(' ')}
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = content;
    }
}

// Funzionalità Notifiche
function initNotifiche() {
    const notifiche = getNotifiche();
    const container = document.querySelector('.main-content');

    if (container) {
        const content = `
            <div class="page-header">
                <h1>Notifiche</h1>
                <p>Messaggi e aggiornamenti importanti</p>
            </div>

            <div class="card">
                <div class="card-content">
                    ${notifiche.map(notifica => `
                        <div class="list-item ${notifica.letta ? '' : 'unread'}" onclick="segnaComeLetta(${notifica.id})">
                            <h4>${notifica.letta ? '✓' : '🔔'} ${notifica.titolo}</h4>
                            <div class="meta">
                                ${notifica.messaggio}<br>
                                <small>${formatDate(notifica.data)}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = content;
    }
}

// Funzioni di utilità
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function segnaComeLetta(id) {
    if (segnaNotificaComeLetta(id)) {
        // Ricarica la pagina per aggiornare la visualizzazione
        location.reload();
    }
}

function showEventDetail(id) {
    const evento = getCalendario().find(e => e.id === id);
    if (evento) {
        alert(`Dettagli evento:\n\n${evento.titolo}\n\n${evento.descrizione || 'Nessuna descrizione disponibile'}\n\nData: ${formatDate(evento.data)}\nOra: ${evento.ora}\nLuogo: ${evento.luogo}\nDocente: ${evento.docente}`);
    }
}

// Inizializza quando il DOM è pronto
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    initLogout();
});
