import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.13.6:0',
  releaseNotes: {
    en_US:
      'Updates the sync node to 0.13.6, the coordinator and consensus node to 0.13.4, and the file node to 0.13.3. Syncing does less redundant work, and deleted channels and accounts are handled more reliably. Channel data on the sync node is protected against corruption from a power cut.',
    es_ES:
      'Actualiza el nodo de sincronización a 0.13.6, el coordinador y el nodo de consenso a 0.13.4, y el nodo de archivos a 0.13.3. La sincronización hace menos trabajo redundante, y los canales y cuentas eliminados se gestionan de forma más fiable. Los datos de los canales en el nodo de sincronización quedan protegidos frente a la corrupción por un corte de luz.',
    de_DE:
      'Aktualisiert den Sync-Knoten auf 0.13.6, den Koordinator und den Konsens-Knoten auf 0.13.4 sowie den Datei-Knoten auf 0.13.3. Die Synchronisierung erledigt weniger doppelte Arbeit, und gelöschte Channels und Konten werden zuverlässiger behandelt. Die Channel-Daten auf dem Sync-Knoten sind vor Beschädigung durch einen Stromausfall geschützt.',
    pl_PL:
      'Aktualizuje węzeł synchronizacji do 0.13.6, koordynatora i węzeł konsensusu do 0.13.4 oraz węzeł plików do 0.13.3. Synchronizacja wykonuje mniej zbędnej pracy, a usunięte kanały i konta są obsługiwane bardziej niezawodnie. Dane kanałów w węźle synchronizacji są chronione przed uszkodzeniem w razie zaniku zasilania.',
    fr_FR:
      'Met à jour le nœud de synchronisation vers 0.13.6, le coordinateur et le nœud de consensus vers 0.13.4, et le nœud de fichiers vers 0.13.3. La synchronisation fait moins de travail redondant, et les canaux et comptes supprimés sont gérés de façon plus fiable. Les données des canaux sur le nœud de synchronisation sont protégées contre la corruption en cas de coupure de courant.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
