// Dati mock per la demo dell'area studenti
// Scuola di Psicoterapia - Tutti i dati sono fittizi ma realistici

const mockData = {
    // Informazioni utente
    user: {
        nome: "Marco Rossi",
        email: "studente@demo.it",
        annoCorso: "2° Anno",
        matricola: "PSY2024001",
        dataIscrizione: "2024-09-15"
    },

    // Prossima lezione
    prossimaLezione: {
        id: 1,
        data: "2024-01-25",
        ora: "14:00",
        tema: "Psicologia del profondo: Teorie freudiane",
        docente: "Prof.ssa Maria Bianchi",
        aula: "Aula Magna",
        lettura: {
            titolo: "L'interpretazione dei sogni",
            autore: "Sigmund Freud",
            obbligatoria: true
        },
        descrizione: "Approfondimento delle teorie freudiane sul funzionamento della psiche umana, con particolare attenzione ai meccanismi di difesa e alla struttura dell'apparato psichico."
    },

    // Calendario eventi
    calendario: [
        {
            id: 1,
            tipo: "lezione",
            titolo: "Psicologia del profondo",
            data: "2024-01-25",
            ora: "14:00-16:00",
            luogo: "Aula Magna",
            docente: "Prof.ssa Maria Bianchi",
            obbligatoria: true
        },
        {
            id: 2,
            tipo: "seminario",
            titolo: "Gestione dell'ansia nei pazienti",
            data: "2024-01-30",
            ora: "10:00-12:00",
            luogo: "Sala Conferenze",
            docente: "Dott. Giovanni Verdi",
            obbligatoria: false
        },
        {
            id: 3,
            tipo: "terapia",
            titolo: "Sessione di terapia individuale",
            data: "2024-02-02",
            ora: "15:00-16:00",
            luogo: "Studio 3",
            docente: "Dott.ssa Laura Neri",
            obbligatoria: true
        },
        {
            id: 4,
            tipo: "lezione",
            titolo: "Psicologia clinica",
            data: "2024-02-05",
            ora: "09:00-11:00",
            luogo: "Aula 201",
            docente: "Prof. Roberto Gallo",
            obbligatoria: true
        },
        {
            id: 5,
            tipo: "evento",
            titolo: "Presentazione libro: 'La mente relazionale'",
            data: "2024-02-10",
            ora: "18:00-20:00",
            luogo: "Aula Magna",
            docente: "Autore ospite + moderatore",
            obbligatoria: false
        }
    ],

    // Letture
    letture: [
        {
            id: 1,
            titolo: "L'interpretazione dei sogni",
            autore: "Sigmund Freud",
            anno: 1900,
            obbligatoria: true,
            lezione: "Psicologia del profondo",
            descrizione: "Opera fondamentale di Freud che introduce il concetto di inconscio e l'importanza dei sogni nell'analisi psicologica."
        },
        {
            id: 2,
            titolo: "Psicologia delle masse e analisi dell'Io",
            autore: "Sigmund Freud",
            anno: 1921,
            obbligatoria: true,
            lezione: "Psicologia sociale",
            descrizione: "Studio dei comportamenti collettivi e dell'influenza del gruppo sull'individuo."
        },
        {
            id: 3,
            titolo: "Il bambino e la famiglia",
            autore: "Donald Winnicott",
            anno: 1971,
            obbligatoria: false,
            lezione: "Sviluppo infantile",
            descrizione: "Approfondimento sui primi stadi dello sviluppo psicologico del bambino e il ruolo della famiglia."
        },
        {
            id: 4,
            titolo: "La nascita della clinica",
            autore: "Michel Foucault",
            anno: 1963,
            obbligatoria: false,
            lezione: "Storia della psicoterapia",
            descrizione: "Analisi storica dell'evoluzione delle pratiche mediche e psicologiche."
        },
        {
            id: 5,
            titolo: "Manuale di psicopatologia",
            autore: "Giovanni Liotti",
            anno: 2018,
            obbligatoria: true,
            lezione: "Psicopatologia",
            descrizione: "Testo completo sulla classificazione e comprensione dei disturbi mentali."
        }
    ],

    // Situazione pagamenti
    pagamenti: {
        quotaAnnuale: 2500,
        rateTotali: 4,
        ratePagate: [
            {
                numero: 1,
                importo: 625,
                dataScadenza: "2024-10-01",
                dataPagamento: "2024-09-28",
                stato: "pagata"
            },
            {
                numero: 2,
                importo: 625,
                dataScadenza: "2024-12-01",
                dataPagamento: "2024-11-30",
                stato: "pagata"
            },
            {
                numero: 3,
                importo: 625,
                dataScadenza: "2025-02-01",
                dataPagamento: null,
                stato: "in_sospeso"
            },
            {
                numero: 4,
                importo: 625,
                dataScadenza: "2025-04-01",
                dataPagamento: null,
                stato: "in_sospeso"
            }
        ],
        totalePagato: 1250,
        totaleResiduo: 1250
    },

    // Eventi/Seminari
    eventi: [
        {
            id: 1,
            titolo: "Gestione dell'ansia nei pazienti",
            tipo: "Seminario",
            data: "2024-01-30",
            ora: "10:00-12:00",
            luogo: "Sala Conferenze",
            docente: "Dott. Giovanni Verdi",
            descrizione: "Seminario pratico sulla gestione terapeutica dell'ansia, con casi clinici e tecniche di intervento.",
            materiali: ["slides_presentazione.pdf", "casi_clinici.pdf"],
            stato: "futuro"
        },
        {
            id: 2,
            titolo: "Presentazione libro: 'La mente relazionale'",
            tipo: "Evento culturale",
            data: "2024-02-10",
            ora: "18:00-20:00",
            luogo: "Aula Magna",
            docente: "Dott.ssa Elena Rossi (moderatrice)",
            descrizione: "Presentazione del nuovo libro sulla psicologia relazionale con dibattito e firma copie.",
            materiali: ["locandina_evento.pdf"],
            stato: "futuro"
        },
        {
            id: 3,
            titolo: "Supervisione casi clinici - Dicembre 2024",
            tipo: "Supervisione",
            data: "2024-12-15",
            ora: "14:00-17:00",
            luogo: "Sala Riunioni",
            docente: "Prof.ssa Maria Bianchi",
            descrizione: "Sessione di supervisione sui casi clinici trattati durante il trimestre.",
            materiali: ["protocollo_supervisione.pdf", "verbali_riunione.pdf"],
            stato: "passato"
        },
        {
            id: 4,
            titolo: "Corso base di EMDR",
            tipo: "Workshop",
            data: "2024-11-20",
            ora: "09:00-18:00",
            luogo: "Aula Formazione",
            docente: "Dott. Marco Santini",
            descrizione: "Introduzione alla tecnica EMDR per il trattamento del trauma.",
            materiali: ["manuale_emdr.pdf", "video_dimostrazione.mp4", "esercizi_pratici.pdf"],
            stato: "passato"
        }
    ],

    // Terapie aperte
    terapie: [
        {
            id: 1,
            tipo: "Terapia individuale",
            data: "2024-02-02",
            ora: "15:00-16:00",
            luogo: "Studio 3",
            docente: "Dott.ssa Laura Neri",
            descrizione: "Sessione settimanale di terapia individuale focalizzata sui temi emersi nella seduta precedente.",
            note: "Portare eventuali appunti o materiale di riflessione preparato durante la settimana."
        },
        {
            id: 2,
            tipo: "Gruppo di terapia",
            data: "2024-02-07",
            ora: "19:00-20:30",
            luogo: "Sala Gruppi",
            docente: "Dott.ssa Elena Martini",
            descrizione: "Sessione di gruppo terapeutico con altri studenti del corso.",
            note: "Il gruppo lavora su temi condivisi. La partecipazione è obbligatoria per gli studenti del 2° anno."
        },
        {
            id: 3,
            tipo: "Sessione di supervisione",
            data: "2024-02-12",
            ora: "16:00-17:00",
            luogo: "Studio 2",
            docente: "Prof. Roberto Gallo",
            descrizione: "Sessione individuale di supervisione sul lavoro clinico svolto.",
            note: "Preparare un breve resoconto delle sedute della settimana."
        }
    ],

    // Notifiche
    notifiche: [
        {
            id: 1,
            titolo: "Nuova lezione programmata",
            messaggio: "È stata programmata la lezione 'Psicologia clinica' per il 5 febbraio 2025.",
            data: "2025-01-20",
            letta: false,
            tipo: "calendario"
        },
        {
            id: 2,
            titolo: "Materiale didattico disponibile",
            messaggio: "Sono stati pubblicati i materiali per la lezione di psicologia del profondo.",
            data: "2025-01-18",
            letta: false,
            tipo: "materiali"
        },
        {
            id: 3,
            titolo: "Promemoria pagamento rata",
            messaggio: "Ricordiamo che la terza rata dell'anno accademico scade il 1° febbraio 2025.",
            data: "2025-01-15",
            letta: true,
            tipo: "pagamenti"
        },
        {
            id: 4,
            titolo: "Aggiornamento programma seminario",
            messaggio: "Il seminario 'Gestione dell'ansia' è stato spostato alla Sala Conferenze.",
            data: "2025-01-12",
            letta: true,
            tipo: "eventi"
        },
        {
            id: 5,
            titolo: "Conferma iscrizione evento",
            messaggio: "La tua iscrizione alla presentazione libro del 10 febbraio è stata confermata.",
            data: "2025-01-10",
            letta: true,
            tipo: "conferma"
        }
    ]
};

// Funzioni di utilità per accedere ai dati
function getUserData() {
    return mockData.user;
}

function getProssimaLezione() {
    return mockData.prossimaLezione;
}

function getCalendario() {
    return mockData.calendario;
}

function getLetture() {
    return mockData.letture;
}

function getPagamenti() {
    return mockData.pagamenti;
}

function getEventi() {
    return mockData.eventi;
}

function getTerapie() {
    return mockData.terapie;
}

function getNotifiche() {
    return mockData.notifiche;
}

function getNotificheNonLette() {
    return mockData.notifiche.filter(notifica => !notifica.letta);
}

function segnaNotificaComeLetta(id) {
    const notifica = mockData.notifiche.find(n => n.id === id);
    if (notifica) {
        notifica.letta = true;
        return true;
    }
    return false;
}

// Esporta le funzioni per l'uso negli altri file JavaScript
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getUserData,
        getProssimaLezione,
        getCalendario,
        getLetture,
        getPagamenti,
        getEventi,
        getTerapie,
        getNotifiche,
        getNotificheNonLette,
        segnaNotificaComeLetta
    };
}
