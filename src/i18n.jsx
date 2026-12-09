import { createContext, useContext } from 'react';

const messages = {
  it: {
    meta: { title: 'NutraIntel | Ecosistema smart per professionisti della nutrizione', description: 'NutraIntel è il software per nutrizionisti che collega bilancia smart, app paziente e portale professionale per il monitoraggio e il follow-up nutrizionale.' },
    nav: { challenge: 'La sfida', solution: 'La soluzione', usecases: 'Cosa fa NutraIntel', video: 'Video', faq: 'FAQ', cta: 'Avvisami al lancio', aria: 'Navigazione NutraIntel', sections: 'Sezioni', home: 'NutraIntel - torna all’inizio', skip: 'Vai al contenuto' },
    carousel: { swipe: 'Scorri lateralmente', back: 'Puoi scorrere indietro' },
    hero: { tag: 'Il follow-up, oltre la visita', title: 'Offri ai tuoi pazienti un follow-up anche tra una visita e l’altra.', titleBefore: 'Offri ai tuoi pazienti un ', titleHighlight: 'follow-up', titleAfter: ' anche tra una visita e l’altra.', subtitle: 'Il paziente si misura a casa con la bilancia connessa e vede i dati nell’app. Tu ritrovi le misurazioni e lo storico nel tuo portale, pronti da consultare prima del prossimo controllo.', subtitleBefore: 'Il paziente si misura a casa con la bilancia connessa e vede i dati nell’app. ', subtitleEmphasis: 'Tu ritrovi le misurazioni e lo storico nel tuo portale', subtitleAfter: ', pronti da consultare prima del prossimo controllo.', cta: 'Avvisami al lancio', discover: 'Guarda come funziona', scroll: 'Scorri per scoprire' },
    challenge: {
      kicker: 'Il filo si spezza', title: 'Quanto tempo perdi a ricostruire cosa è successo dall’ultima visita?', titleBefore: '', titleHighlight: 'Quanto tempo perdi', titleAfter: ' a ricostruire cosa è successo dall’ultima visita?',
      cards: [
        { title: 'Dove sono finite le ultime misurazioni?', text: 'Un valore in chat, un’analisi in una mail, un appunto da riportare alla visita. Quando le informazioni vivono in luoghi diversi, ricostruire il percorso richiede tempo.', textBefore: 'Un valore in chat, un’analisi in una mail, un appunto da riportare alla visita. Quando ', textEmphasis: 'le informazioni vivono in luoghi diversi', textAfter: ', ricostruire il percorso richiede tempo.', alt: 'Una paziente effettua una misurazione a casa.' },
        { title: 'Cosa è cambiato dall’ultima visita?', text: 'Il paziente si è misurato per due settimane, poi ha smesso. Al controllo vuoi capire che cosa l’ha fermato, senza perdere tempo a ricostruire quando è successo.', textBefore: 'Il paziente si è misurato per due settimane, ', textEmphasis: 'poi ha smesso.', textMiddle: ' Al controllo vuoi capire che cosa l’ha fermato, ', textEmphasis2: 'senza perdere tempo a ricostruire quando è successo.', textAfter: '', alt: 'Un paziente consulta lo smartphone tra una visita e l’altra.' },
        { title: 'E se ciò che manca emergesse troppo tardi?', text: 'Il paziente fatica a seguire un’indicazione e pensa di parlartene al prossimo controllo. Passano le settimane, perde il ritmo e, quando vi rivedete, buona parte della visita serve a ricostruire cosa è successo.', textBefore: 'Il paziente fatica a seguire un’indicazione e pensa di parlartene al prossimo controllo. ', textEmphasis: 'Passano le settimane, perde il ritmo e, quando vi rivedete, buona parte della visita serve a ricostruire cosa è successo.', textAfter: '', alt: 'Un paziente fotografa un documento con lo smartphone.' },
      ],
      answerKicker: 'La soluzione NutraIntel', answerTitle: 'Dalla bilancia NutraIntel al tuo portale.', answerTitleBefore: 'Dalla bilancia ', answerTitleHighlight: 'NutraIntel', answerTitleAfter: ' al tuo portale.', answerText: 'Quando i due punti si ritrovano, dati e relazione tornano a muoversi insieme.', answerTextBefore: 'Quando i due punti si ritrovano, ', answerTextEmphasis: 'dati e relazione tornano a muoversi insieme', answerTextAfter: '.', answerLink: 'Guarda la connessione',
    },
    ecosystem: { stages: [
      { title: 'Bilancia connessa', text: 'Il paziente effettua le misurazioni attraverso la bilancia intelligente.', textBefore: 'Il paziente ', textEmphasis: 'effettua le misurazioni', textAfter: ' attraverso la bilancia intelligente.' },
      { title: 'Portale professionale', text: 'Il professionista monitora i dati del paziente e organizza il suo lavoro.', textBefore: 'Il professionista ', textEmphasis: 'monitora i dati del paziente', textAfter: ' e organizza il suo lavoro.' },
      { title: 'App paziente', text: 'Il paziente visualizza le proprie misurazioni, segue l’andamento dei dati nel tempo e aggiorna le sue abitudini.', textBefore: 'Il paziente ', textEmphasis: 'visualizza le proprie misurazioni', textAfter: ', segue l’andamento dei dati nel tempo e aggiorna le sue abitudini.' },
    ] },
    usecases: {
      cases: [
        { title: 'Al controllo, conta l’andamento. Non solo l’ultimo valore.', titleBefore: 'Al controllo, conta ', titleEmphasis: 'l’andamento', titleAfter: '. Non solo l’ultimo valore.', description: 'Apri lo storico e confronta le misurazioni raccolte dall’ultima visita. Così puoi discutere con il paziente cosa è cambiato e decidere come proseguire.' },
        { title: 'Anche un’assenza può diventare un segnale.', titleBefore: 'Anche un’assenza può diventare un ', titleEmphasis: 'segnale', titleAfter: '.', description: 'Il professionista individua l’interruzione e riapre il contatto con il paziente.' },
        { title: 'Il prossimo incontro è già parte del percorso.', titleBefore: 'Il prossimo incontro è già parte del ', titleEmphasis: 'percorso', titleAfter: '.', description: 'L’appuntamento fissato dal portale arriva al paziente con le stesse informazioni.' },
        { title: 'Le informazioni importanti non vanno perse.', titleBefore: 'Le informazioni importanti ', titleEmphasis: 'non vanno perse', titleAfter: '.', description: 'Il documento caricato dal paziente è disponibile al professionista nel suo spazio di lavoro.' },
        { title: 'Il progresso diventa incoraggiamento.', titleBefore: 'Il progresso diventa ', titleEmphasis: 'incoraggiamento', titleAfter: '.', description: 'Il professionista offre un servizio di alto livello monitorando i trend e restituendo al paziente una presenza concreta' },
        { title: 'Anche la quotidianità entra nel percorso.', titleBefore: 'Anche la ', titleEmphasis: 'quotidianità', titleAfter: ' entra nel percorso.', description: 'Una foto del diario alimentare diventa un’informazione organizzata e consultabile.' },
      ],
      professionalAlt: 'Il professionista consulta il percorso del paziente.', patientAlt: 'Il paziente partecipa al proprio percorso nutrizionale.',
      panels: {
        weightApp: ['Dato del peso', 'Misurazione sincronizzata'], weightReceived: ['Peso ricevuto', 'Adesso'], missingAlert: ['Alert mancata pesata', 'giorni', 'Nessuna nuova misurazione'], professionalMessage: ['Come sta andando?', 'È da qualche giorno che non ricevo nuove misurazioni.'], setAppointment: ['Fissa appuntamento', 'NOV', 'Ore 16:30 · Conferma'], newAppointment: ['14 novembre', 'Visita nutrizionale'], uploadDocument: ['Carica documento', 'Caricamento completato ✓'], documentReceived: ['Documento ricevuto', 'Associato al paziente'], trendPortal: ['Grafico andamento', '−1,8 kg dall’inizio'], keepGoing: ['Continua così!', 'I dati mostrano che stai andando nella direzione giusta.'], foodPhoto: ['Diario alimentare', 'Foto del pranzo · oggi'], foodTable: ['Diario alimentare', 'Pranzo', 'Oggi · 13:05', 'Verdure e cereali', 'Foto ricevuta', 'Nota', 'Porzione completa'],
      },
    },
    impact: { title: 'Un’attenzione in più per il paziente. Un servizio in più per il tuo studio.', titleBefore: 'Un’attenzione in più per il paziente.', titleHighlight: 'Un servizio in più per il tuo studio.', titleAfter: '', professionalEyebrow: 'Per il professionista', professionalStrong: 'Aggiungi il monitoraggio a distanza ai servizi del tuo studio.', professionalRest: '', patientEyebrow: 'Per il paziente', patientStrong: 'Più presenza.', patientRest: 'Più consapevolezza. Più partecipazione.', summaryBefore: 'Con NutraIntel puoi affiancare alla visita nutrizionale un servizio di monitoraggio personalizzato, ', summaryEmphasis: 'ampliare la tua offerta professionale e dare valore al tempo che dedichi ai pazienti anche fuori dallo studio.', professionalAlt: 'Un nutrizionista consulta al computer le informazioni del paziente.', patientAlt: 'Una paziente consulta il proprio percorso sullo smartphone.' },
    video: { title: 'Guarda come funziona NutraIntel', titleBefore: 'Guarda ', titleEmphasis: 'come funziona NutraIntel', titleAfter: '', iframe: 'Video NutraIntel', play: 'Riproduci il video NutraIntel', missing: 'Collega il link o l’embed del video per attivarlo', label: 'Video di presentazione' },
    faq: { title: 'Le domande più frequenti.', items: [
      ['A chi è rivolto NutraIntel?', 'NutraIntel è pensato per nutrizionisti, dietisti, dietologi e centri di nutrizione clinica che vogliono seguire i pazienti anche tra un controllo e l’altro.'],
      ['In che modo NutraIntel può aiutarmi a gestire più pazienti in modo semplice ed efficiente?', 'NutraIntel ti permette di avere le informazioni dei tuoi pazienti a portata di mano, in un unico ambiente. Puoi consultare le misurazioni, visualizzare lo storico e seguire l’andamento dei percorsi anche a distanza, riducendo la necessità di recuperare continuamente dati da fonti differenti e semplificando il lavoro quotidiano.'],
      ['Come funziona concretamente il collegamento tra la bilancia, l’app del paziente e il mio portale?', 'La bilancia intelligente si collega tramite Bluetooth all’app del paziente, che raccoglie le misurazioni e altre informazioni relative al percorso. I dati vengono resi disponibili nel portale NutraIntel, dove puoi consultarli, visualizzarne lo storico e seguirne l’andamento nel tempo, anche tra una visita e l’altra.'],
      ['Devo acquistare una bilancia intelligente per utilizzare NutraIntel?', 'La bilancia smart fa parte dell’ecosistema NutraIntel e permette di raccogliere le misurazioni del paziente. Le modalità di utilizzo e le eventuali configurazioni disponibili saranno illustrate in occasione del lancio.'],
      ['NutraIntel mi aiuta a capire se un paziente sta perdendo motivazione e smette di seguire attivamente il percorso?', 'NutraIntel ti aiuta a individuare possibili segnali di discontinuità, ad esempio quando un paziente non effettua misurazioni per un periodo prolungato o non fornisce i documenti richiesti. Attraverso gli avvisi sul portale, puoi accorgerti di queste situazioni e valutare se intervenire per comprendere le difficoltà del paziente e aiutarlo a ritrovare continuità nel percorso.'],
      ['Posso già utilizzare NutraIntel nel mio studio?', 'NutraIntel è attualmente in fase di pre-lancio. Lascia i tuoi contatti per ricevere aggiornamenti sulla disponibilità del prodotto e scoprire come potrà integrarsi nella tua attività professionale.'],
    ] },
    pre: { title: 'Amplia la tua offerta professionale, prima degli altri.', kicker: 'Accesso in anteprima', cardTitle: 'Il tuo prossimo vantaggio competitivo inizia qui.', cardText: 'Dai ai tuoi pazienti un motivo in più per continuare a sceglierti.', hooks: [['Scopri in anteprima', 'l’ecosistema NutraIntel.'], ['Ricevi gli aggiornamenti', 'e scopri le opportunità del lancio.'], ['Manifesta il tuo interesse', 'senza alcun impegno.']], interest: 'Manifestazione di interesse', formTitle: 'Voglio essere tra i primi', name: 'Nome e cognome *', email: 'Email *', phone: 'Telefono *', profession: 'Professione / struttura', privacy: 'Ho letto l’informativa privacy e acconsento al trattamento dei dati per la gestione della mia richiesta. *', marketing: 'Acconsento a ricevere comunicazioni di aggiornamento e marketing relative a NutraIntel.', submit: 'Richiedi l’accesso in anteprima', note: 'Inserire qui il link all’informativa privacy definitiva prima della pubblicazione.', sending: 'Invio in corso…', ready: 'Modulo pronto: collega prima un endpoint CRM/form reale per attivare l’invio.', success: 'Grazie. La tua richiesta è stata registrata.', error: 'Invio non riuscito. Riprova o contattaci direttamente.' },
    footer: { back: 'Torna su', instagram: 'NutraIntel su Instagram', copyright: '© 2026 NutraIntel' },
    mockup: { patients: 'Pazienti', measurements: 'Misurazioni', alerts: 'Avvisi', analyses: 'Analisi', professionalPortal: 'Portale professionale', activePatients: 'PAZIENTI ATTIVI', measurementsToday: 'MISURAZIONI OGGI', trend: 'ANDAMENTO', days30: '30 GIORNI', goal: 'Obiettivo del percorso', onTrack: 'In linea con il piano' },
  },
};

const LanguageContext = createContext(null);
const resolve = (object, path) => path.split('.').reduce((value, key) => value?.[key], object);
const languageValue = {
  t: (path) => resolve(messages.it, path) ?? path,
};

export function LanguageProvider({ children }) {
  return <LanguageContext.Provider value={languageValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
