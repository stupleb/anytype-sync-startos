import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.6:1',
  releaseNotes: {
    en_US:
      'Adds a Public Access status that warns while a Public address is on.',
    es_ES:
      'Añade un estado de Acceso público que avisa mientras haya una dirección Público activada.',
    de_DE:
      'Fügt einen Status „Öffentlicher Zugriff“ hinzu, der warnt, solange eine Adresse „Öffentlich“ aktiviert ist.',
    pl_PL:
      'Dodaje status Dostęp publiczny, który ostrzega, gdy włączony jest adres Publiczny.',
    fr_FR:
      'Ajoute un état Accès public qui avertit tant qu’une adresse Public est activée.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
