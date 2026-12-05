/**
 * Anbieterangaben für Impressum (§ 5 DDG) und Datenschutzerklärung.
 * Platzhalter in eckigen Klammern vor der Veröffentlichung ersetzen.
 */
export const provider = {
  name: 'Mathias Worm',
  city: '[PLZ Ort]',
  email: 'info@mathiasworm.de',
  phone: '[Telefonnummer]',
} as const;

/** Stand der Datenschutzerklärung */
export const privacyUpdated = 'Dezember 2026';
