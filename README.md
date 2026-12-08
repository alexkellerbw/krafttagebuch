# Krafttagebuch

Trainingspläne, Gewicht und Kalender für das Krafttraining – als installierbare Web-App (PWA).

- **Daten:** Firebase (Login mit E-Mail/Passwort, Firestore-Datenbank in Frankfurt). Jede Person sieht nur ihre eigenen Daten.
- **Offline:** Die App startet und speichert auch ohne Internet; Änderungen werden synchronisiert, sobald wieder Verbindung besteht.
- **Mehrere Geräte:** Mit demselben Konto anmelden – Handy und Tablet zeigen dieselben Daten.

## Aufs Handy

Seite im Browser öffnen → iPhone/iPad: Teilen → „Zum Home-Bildschirm“ · Android: Menü → „App installieren“.

## Aufbau

| Datei | Zweck |
|---|---|
| `index.html` | die ganze App (HTML, CSS, JavaScript) |
| `manifest.webmanifest` | Name, Symbol, Farben für die Installation |
| `sw.js` | Service Worker: App ohne Internet startbar |
| `icons/` | App-Symbole |

## Firestore-Regeln

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
