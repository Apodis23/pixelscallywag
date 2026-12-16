// Neuron Rush – uses the existing Firebase project "trickshot-trouble" (own collections hf_*). Values are NOT secret.
// Solange apiKey/projectId leer sind, zeigt das Spiel im Online-Bereich "bald verfügbar";
// der Level-Editor und das Teilen per Code funktionieren trotzdem offline.
// Werte aus der Firebase-Konsole (Projekteinstellungen > Deine Apps > Web-App > Konfiguration) eintragen.
// Diese Werte sind NICHT geheim – die Sicherheit kommt aus firestore.rules.
window.FB_CONFIG = window.FB_CONFIG || {
  apiKey: "AIzaSyCPDqsFFD5etGHzsJqLNxkXtzkwmV5g7C0",
  authDomain: "trickshot-trouble.firebaseapp.com",
  projectId: "trickshot-trouble",
  appId: "1:488281774907:web:cb1ce0b60fc625d0df351e"
};
