"use strict";

const translations = {
  de: {
    language: "Sprache", feedback: "Feedback geben", bug: "Fehler melden",
    feedbackIntro: "Was gefällt dir an Katzenhai? Was können wir verbessern?",
    bugIntro: "Beschreibe das Problem und wie es sich auslösen lässt.",
    message: "Was möchtest du uns mitteilen?", problem: "Was ist das Problem?",
    steps: "Wie lässt sich der Fehler auslösen?", expected: "Was sollte stattdessen passieren?",
    device: "Gerät und Android-Version", version: "Katzenhai-Version",
    email: "E-Mail-Adresse für Rückfragen", optional: "freiwillig", send: "Senden",
    privacyNote: "Bitte gib keine Passwörter oder vertraulichen Daten ein. Beim Senden wird deine Meldung an Google Formulare übermittelt.",
    privacy: "Datenschutz", original: "Originalformular öffnen (Deutsch und Englisch)"
  },
  en: {
    language: "Language", feedback: "Give feedback", bug: "Report a bug",
    feedbackIntro: "What do you like about Katzenhai? What could we improve?",
    bugIntro: "Describe the problem and how to reproduce it.",
    message: "What would you like to tell us?", problem: "What is the problem?",
    steps: "How can we reproduce the bug?", expected: "What should happen instead?",
    device: "Device and Android version", version: "Katzenhai version",
    email: "Email address for replies", optional: "optional", send: "Submit",
    privacyNote: "Please don’t enter passwords or confidential information. Submitting sends your report to Google Forms.",
    privacy: "Privacy policy", original: "Open original form (German and English)"
  },
  es: {
    language: "Idioma", feedback: "Enviar comentarios", bug: "Informar de un error",
    feedbackIntro: "¿Qué te gusta de Katzenhai? ¿Qué podemos mejorar?",
    bugIntro: "Describe el problema y los pasos para reproducirlo.",
    message: "¿Qué quieres contarnos?", problem: "¿Cuál es el problema?",
    steps: "¿Cómo podemos reproducir el error?", expected: "¿Qué debería ocurrir en su lugar?",
    device: "Dispositivo y versión de Android", version: "Versión de Katzenhai",
    email: "Correo electrónico de contacto", optional: "opcional", send: "Enviar",
    privacyNote: "No incluyas contraseñas ni datos confidenciales. Al enviar, tu mensaje se remitirá a Formularios de Google.",
    privacy: "Política de privacidad (en inglés)", original: "Abrir el formulario original (alemán e inglés)"
  },
  fr: {
    language: "Langue", feedback: "Donner un avis", bug: "Signaler un bug",
    feedbackIntro: "Qu’est-ce qui te plaît dans Katzenhai ? Que pouvons-nous améliorer ?",
    bugIntro: "Décris le problème et les étapes pour le reproduire.",
    message: "Que veux-tu nous dire ?", problem: "Quel est le problème ?",
    steps: "Comment peut-on reproduire le bug ?", expected: "Qu’aurait-il dû se passer ?",
    device: "Appareil et version d’Android", version: "Version de Katzenhai",
    email: "Adresse e-mail de contact", optional: "facultatif", send: "Envoyer",
    privacyNote: "Ne saisis pas de mots de passe ni de données confidentielles. L’envoi transmet ton message à Google Forms.",
    privacy: "Politique de confidentialité (en anglais)", original: "Ouvrir le formulaire d’origine (allemand et anglais)"
  },
  it: {
    language: "Lingua", feedback: "Invia feedback", bug: "Segnala un problema",
    feedbackIntro: "Che cosa ti piace di Katzenhai? Che cosa possiamo migliorare?",
    bugIntro: "Descrivi il problema e i passaggi per riprodurlo.",
    message: "Che cosa vorresti dirci?", problem: "Qual è il problema?",
    steps: "Come possiamo riprodurre il problema?", expected: "Che cosa dovrebbe accadere invece?",
    device: "Dispositivo e versione di Android", version: "Versione di Katzenhai",
    email: "Indirizzo e-mail per risponderti", optional: "facoltativo", send: "Invia",
    privacyNote: "Non inserire password o dati riservati. Con l’invio, il messaggio viene trasmesso a Moduli Google.",
    privacy: "Informativa sulla privacy (in inglese)", original: "Apri il modulo originale (tedesco e inglese)"
  },
  pt: {
    language: "Idioma", feedback: "Enviar comentários", bug: "Comunicar um erro",
    feedbackIntro: "O que mais gostas em Katzenhai? O que podemos melhorar?",
    bugIntro: "Descreve o problema e os passos para o reproduzir.",
    message: "O que nos queres dizer?", problem: "Qual é o problema?",
    steps: "Como podemos reproduzir o erro?", expected: "O que deveria acontecer?",
    device: "Dispositivo e versão do Android", version: "Versão de Katzenhai",
    email: "Endereço de e-mail para resposta", optional: "opcional", send: "Enviar",
    privacyNote: "Não incluas palavras-passe nem dados confidenciais. Ao enviares, a mensagem será transmitida ao Google Forms.",
    privacy: "Política de privacidade (em inglês)", original: "Abrir o formulário original (alemão e inglês)"
  },
  nl: {
    language: "Taal", feedback: "Feedback geven", bug: "Een fout melden",
    feedbackIntro: "Wat vind je leuk aan Katzenhai? Wat kunnen we verbeteren?",
    bugIntro: "Beschrijf het probleem en hoe we het kunnen reproduceren.",
    message: "Wat wil je ons vertellen?", problem: "Wat is het probleem?",
    steps: "Hoe kunnen we de fout reproduceren?", expected: "Wat had er moeten gebeuren?",
    device: "Apparaat en Android-versie", version: "Katzenhai-versie",
    email: "E-mailadres voor een reactie", optional: "optioneel", send: "Versturen",
    privacyNote: "Vul geen wachtwoorden of vertrouwelijke gegevens in. Als je het formulier verstuurt, gaat je bericht naar Google Formulieren.",
    privacy: "Privacyverklaring (Engels)", original: "Open het oorspronkelijke formulier (Duits en Engels)"
  },
  pl: {
    language: "Język", feedback: "Przekaż opinię", bug: "Zgłoś błąd",
    feedbackIntro: "Co podoba Ci się w Katzenhai? Co możemy poprawić?",
    bugIntro: "Opisz problem i podaj kroki, które pozwolą nam go odtworzyć.",
    message: "Co chcesz nam przekazać?", problem: "Na czym polega problem?",
    steps: "Jak można odtworzyć błąd?", expected: "Co powinno się wydarzyć?",
    device: "Urządzenie i wersja Androida", version: "Wersja Katzenhai",
    email: "Adres e-mail do kontaktu", optional: "opcjonalnie", send: "Wyślij",
    privacyNote: "Nie wpisuj haseł ani danych poufnych. Po wysłaniu zgłoszenie trafi do Formularzy Google.",
    privacy: "Polityka prywatności (po angielsku)", original: "Otwórz oryginalny formularz (po niemiecku i angielsku)"
  },
  tr: {
    language: "Dil", feedback: "Geri bildirim ver", bug: "Hata bildir",
    feedbackIntro: "Katzenhai’da neleri beğeniyorsun? Neleri geliştirebiliriz?",
    bugIntro: "Sorunu ve bu sorunun hangi adımlarla ortaya çıktığını anlat.",
    message: "Bize ne söylemek istersin?", problem: "Sorun nedir?",
    steps: "Hatayı nasıl yeniden oluşturabiliriz?", expected: "Bunun yerine ne olması gerekiyordu?",
    device: "Cihaz ve Android sürümü", version: "Katzenhai sürümü",
    email: "Yanıt için e-posta adresi", optional: "isteğe bağlı", send: "Gönder",
    privacyNote: "Lütfen şifre veya gizli bilgi yazma. Gönderdiğinde mesajın Google Formlar’a iletilir.",
    privacy: "Gizlilik politikası (İngilizce)", original: "Orijinal formu aç (Almanca ve İngilizce)"
  }
};

const forms = {
  feedback: {
    id: "1FAIpQLSdQbUW7S5aZGFCq-5M8r-RgybkbaihLtEQZ2E9h_o9cj4cA1g",
    fields: [
      { key: "message", entry: 1003301412, type: "textarea", required: true },
      { key: "email", entry: 1135906845, type: "email" }
    ]
  },
  bug: {
    id: "1FAIpQLSeluxbF7pfYUAR0aLyEFXHOAh2hSSz739sUc5S1Ioxt_v2BXg",
    fields: [
      { key: "problem", entry: 2143318409, type: "textarea", required: true },
      { key: "steps", entry: 1630862715, type: "textarea", required: true },
      { key: "expected", entry: 170703515, type: "textarea" },
      { key: "device", entry: 2032737473, type: "text" },
      { key: "version", entry: 1487372400, type: "text" },
      { key: "email", entry: 110933526, type: "email" }
    ]
  }
};

const url = new URL(location.href);
const type = url.searchParams.get("typ") === "fehler" ? "bug" : "feedback";
const { id, fields } = forms[type];
const googleForm = "https://docs.google.com/forms/d/e/" + id;
const page = document.getElementById("report");
const language = document.getElementById("language");
const original = document.getElementById("original");
const privacy = document.getElementById("privacy");
const googlePrivacy = document.getElementById("google-privacy");
const labels = new Map();

for (const field of fields) {
  const row = document.createElement("div");
  row.className = "field";
  const label = document.createElement("label");
  label.htmlFor = field.key;
  const input = document.createElement(field.type === "textarea" ? "textarea" : "input");
  if (input.tagName === "INPUT") input.type = field.type;
  if (field.type === "email") input.autocomplete = "email";
  input.id = field.key;
  input.name = "entry." + field.entry;
  input.required = Boolean(field.required);
  row.append(label, input);
  document.getElementById("fields").append(row);
  labels.set(field.key, label);
}

function setLanguage(locale) {
  const words = translations[locale];
  document.documentElement.lang = locale;
  document.title = "Katzenhai – " + words[type];
  document.getElementById("title").textContent = words[type];
  document.getElementById("intro").textContent = words[type + "Intro"];
  document.getElementById("language-label").textContent = words.language;
  document.getElementById("submit").textContent = words.send;
  document.getElementById("privacy-note").textContent = words.privacyNote;
  privacy.textContent = words.privacy;
  privacy.href = locale === "de" ? "index.html" : "privacy-en.html";
  googlePrivacy.href = "https://policies.google.com/privacy?hl=" + locale;
  original.textContent = words.original;
  original.href = googleForm + "/viewform?hl=" + locale;
  page.action = googleForm + "/formResponse?hl=" + locale;

  for (const field of fields) {
    const label = labels.get(field.key);
    label.textContent = words[field.key];
    const hint = document.createElement("span");
    hint.className = "optional";
    hint.textContent = field.required ? " *" : " (" + words.optional + ")";
    if (field.required) hint.setAttribute("aria-hidden", "true");
    label.append(hint);
  }
}

const requestedLanguage = url.searchParams.get("lang")?.toLowerCase().split("-")[0];
const browserLanguage = navigator.language.toLowerCase().split("-")[0];
language.value = [requestedLanguage, browserLanguage, "en"].find(
  locale => Object.hasOwn(translations, locale)
);
setLanguage(language.value);
language.addEventListener("change", () => {
  setLanguage(language.value);
  url.searchParams.set("lang", language.value);
  history.replaceState(null, "", url);
});
document.getElementById("language-controls").hidden = false;
document.getElementById("content").hidden = false;
