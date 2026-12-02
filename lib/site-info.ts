// Dati del negozio letti dal sito originale 22ndworld.com (policy, contatti, collezioni).
// Solo fatti verificati: niente testo inventato. I testi legali integrali vanno in content/policies/<slug>.md.

export const COMPANY = {
  name: "DADDATO OPERATIONS S.R.L.",
  address: "Via dell'Unione Europea 62, 76121 Barletta (BT), Italia",
  vat: "IT08989210722",
  email: "customercare@22ndworld.com",
  privacyEmail: "rosalba.barbuzzi@dad-op.it",
};

export const SHIPPING_TABLE = [
  { destination: "Italia, San Marino, Città del Vaticano", under: "< €100,00", cost: "€10,00", over: "> €100,00" },
  { destination: "Paesi UE, Svizzera", under: "< €250,00", cost: "€20,00", over: "> €250,00" },
  { destination: "Regno Unito", under: "< £250,00", cost: "€25,00", over: "> £250,00" },
  { destination: "U.S.A.", under: "< $550,00", cost: "€50,00", over: "> $550,00" },
  { destination: "Australia, China, Hong Kong, Macau, Singapore, South Korea, Taiwan, Japan, Kuwait, Saudi Arabia, United Arab Emirates", under: "< €550,00", cost: "€50,00", over: "> €550,00" },
  { destination: "Resto del Mondo", under: "< €550,00", cost: "€50,00", over: "> €550,00" },
];

export const DELIVERY_TIMES = [
  { area: "Europa", days: "2-5" },
  { area: "USA, Canada", days: "3-5" },
  { area: "Resto del Mondo", days: "5-8" },
];

/** Soglia spedizione gratuita Italia (dalla tabella costi). */
export const FREE_SHIPPING_IT = 100;

export type PolicySlug = "privacy-policy" | "terms-of-service" | "shipping-policy" | "contact-information" | "refund-policy";

export interface Policy {
  slug: PolicySlug;
  /** titolo della pagina sul sito originale */
  title: string;
  /** voce nel footer */
  label: string;
  /** titoli delle sezioni del documento originale, in ordine */
  headings: string[];
  /** punti chiave (fatti verificati) */
  facts: { label: string; value: string }[];
  updated?: string;
}

export const POLICIES: Policy[] = [
  {
    slug: "shipping-policy",
    title: "Informativa sulle spedizioni",
    label: "Spedizioni",
    headings: ["Spedizioni", "Termini di Spedizione", "Tabella Costi e Destinazioni", "Tempistiche di consegna", "Termini Aggiuntivi", "Tracking della Spedizione", "Ritardi e Mancate Consegne", "Responsabilità"],
    facts: [
      { label: "Spedizioni", value: "Nazionali e internazionali (UE ed extra UE) con società di spedizione selezionate." },
      { label: "Dazi doganali", value: "Sempre a carico del cliente." },
      { label: "Giorni", value: "Le tempistiche sono espresse in giorni lavorativi." },
      { label: "Tracking", value: "Il numero di tracking viene inviato via email quando l'ordine viene spedito." },
      { label: "Mancata consegna", value: "Il corriere effettua un secondo tentativo; se non va a buon fine la merce torna al mittente e l'ordine viene rimborsato." },
      { label: "Danni in transito", value: `Da segnalare via email a ${COMPANY.email}.` },
    ],
  },
  {
    slug: "refund-policy",
    title: "Informativa sui rimborsi",
    label: "Resi",
    headings: ["Resi", "Diritto di Recesso", "Come Esercitare il Diritto di Recesso", "Procedura di Reso", "Spese di Spedizione per il Reso", "Condizioni per l'Accettazione del Reso", "Limitazioni per Specifiche Categorie", "Rimborso", "Prodotti Non Conformi", "Assistenza"],
    facts: [
      { label: "Diritto di recesso", value: "14 giorni dal ricevimento dei prodotti." },
      { label: "Come richiederlo", value: "Compila il Modulo reso con numero d'ordine, email e motivo, oppure invia raccomandata A/R, email o PEC con dichiarazione esplicita di recesso." },
      { label: "Dopo 14 giorni", value: "Il modulo di reso non è più compilabile." },
      { label: "Procedura", value: "Il venditore verifica la richiesta e, se approvata, autorizza il reso via email. I prodotti vanno spediti entro 14 giorni lavorativi all'indirizzo comunicato." },
      { label: "Spese di reso", value: "A carico del cliente." },
      { label: "Condizioni", value: "Prodotti non usati, non indossati, non lavati né danneggiati; sigillo monouso del cartellino ancora attaccato; confezione originale con tutti gli accessori; copia del documento di spedizione." },
      { label: "Categorie particolari", value: "Intimo, beachwear e articoli come le borracce: resi solo se integri, non usati e sigillati nella confezione originale." },
      { label: "Rimborso", value: "Stesso metodo di pagamento usato per l'acquisto, all'ordinante originale. Importo pagato meno spedizione, dazi e oneri doganali." },
    ],
  },
  {
    slug: "contact-information",
    title: "Recapiti",
    label: "Contatti",
    headings: ["Recapiti"],
    facts: [
      { label: "Email", value: COMPANY.email },
      { label: "Società", value: COMPANY.name },
      { label: "Indirizzo", value: COMPANY.address },
      { label: "P.IVA", value: COMPANY.vat },
    ],
  },
  {
    slug: "terms-of-service",
    title: "Termini e condizioni del servizio",
    label: "Termini di servizio",
    headings: ["1. Ambito di applicazione e interpretazione", "2. Ordini, accettazione e pagamenti", "3. Prodotti e prezzi", "4. Codici sconto", "5. Spedizione dei prodotti e termini di consegna", "6. Garanzia legale di conformità", "7. Diritto di recesso", "8. Procedura di cambio", "9. Diritti di proprietà intellettuale", "10. Forza maggiore", "11. Varie", "12. Comunicazioni", "13. Privacy", "14. Legge applicabile e foro competente"],
    facts: [
      { label: "Venditore", value: `${COMPANY.name}, via dell'Unione Europea n. 62, Barletta (BT). C.F./P.IVA 08989210722.` },
      { label: "Pagamenti", value: "Carta di credito, carta di debito, carta prepagata abilitata ai pagamenti online, Shop Pay, Google Pay, PayPal, Scalapay (3 rate senza interessi)." },
      { label: "Conclusione del contratto", value: "Alla ricezione dell'email di conferma dell'ordine." },
      { label: "Annullamento", value: "Contattando l'assistenza prima della spedizione: rimborso entro 5 giorni lavorativi con lo stesso metodo di pagamento." },
      { label: "Prezzi", value: "IVA inclusa. In caso di riduzione viene indicato il prezzo più basso dei 30 giorni precedenti (art. 17-bis Codice del Consumo)." },
      { label: "Codici sconto", value: "Non cumulabili e non convertibili in denaro." },
      { label: "Garanzia legale", value: "2 anni dalla consegna; il difetto va segnalato entro 2 mesi dalla scoperta." },
      { label: "Recesso", value: "14 giorni dal ricevimento, senza indicarne il motivo." },
      { label: "Cambi", value: "Taglia, colore, modello o articolo dello stesso prezzo, con prodotto integro e cartellino. Il venditore spedisce il nuovo articolo a sue spese; la spedizione del reso è a carico del cliente." },
      { label: "Legge applicabile", value: "Legge italiana (Codice del Consumo e Codice civile). Foro del luogo di residenza o domicilio del consumatore, se in Italia." },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Informativa sulla privacy",
    label: "Privacy Policy",
    updated: "11 novembre 2026",
    headings: ["Dati personali che raccogliamo o elaboriamo", "Fonti dei dati personali", "Come utilizziamo i tuoi dati personali", "Come divulghiamo i dati personali", "Relazione con Shopify", "Siti web e link di terze parti", "Dati dei minori", "Sicurezza e conservazione dei dati", "Diritti e scelte", "Reclami", "Trasferimenti internazionali", "Modifiche alla presente Informativa sulla privacy", "Contatti"],
    facts: [
      { label: "Titolare", value: `${COMPANY.name} (22ndworld).` },
      { label: "Contatto privacy", value: COMPANY.privacyEmail },
      { label: "Dati trattati", value: "Dati di contatto, finanziari, dell'account, delle transazioni, comunicazioni, dati del dispositivo e di utilizzo." },
      { label: "Piattaforma", value: "Il negozio è ospitato su Shopify, che raccoglie e tratta i dati." },
      { label: "Diritti", value: "Accesso, cancellazione, rettifica, portabilità, opposizione alla vendita/condivisione e alla pubblicità mirata; per UE/UK anche opposizione, limitazione e revoca del consenso." },
      { label: "Trasferimenti extra UE", value: "Clausole contrattuali standard della Commissione europea (o equivalente UK), salvo decisioni di adeguatezza." },
      { label: "Minori", value: "Il servizio non è destinato ai minori." },
    ],
  },
];

export const RETURN_FORM = {
  // istruzioni presenti sulla pagina originale /pages/modulo-reso
  orderHint: "Inserisci il numero dell'ordine comprensivo del # iniziale.",
  exchangeHint: "Per una sostituzione (prodotto errato, cambio taglia, ecc.) indica nelle note le caratteristiche del nuovo articolo (es. nuova taglia).",
};
