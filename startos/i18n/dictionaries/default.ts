export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Anytype Sync Server': 0,
  'Accepting connections': 1,
  'Not accepting connections yet': 2,
  // interfaces.ts
  Coordinator: 3,
  'Sync Node': 4,
  'File Node': 5,
  'Consensus Node': 6,
  'Network Configuration': 7,
  'Manages spaces, members, and the node list that clients fetch': 8,
  'Synchronizes your documents between devices': 9,
  'Stores images and file attachments': 10,
  'Orders access-control records': 11,
  'Download the network configuration file to load into the Anytype app': 12,
  'The network configuration is ready to download': 13,
  'The network configuration is not ready': 14,
  // garage.ts
  'Copying files from MinIO to Garage': 15,
  // actions/deleteOldMinioData.ts
  'Delete Old MinIO Data': 16,
  'Delete the copy of your files that MinIO kept before this service moved its file storage to Garage.': 17,
  'Check first that your images and files open in Anytype. The old copy cannot be brought back.': 18,
  'Deleting Old MinIO Data': 19,
  'The space is freed in the background. This action disappears when it is done.': 20,
  // init/taskDeleteOldMinioData.ts
  'Your files were copied from MinIO to Garage during the update. Once they open in Anytype, delete the old copy to free its space.': 21,
  // main.ts
  'Public Access': 22,
  'No sync interface has a public address on': 23,
  'Anyone who can reach this server can create an account and store data on it. To keep it to your own devices, turn off the Public address on the four sync interfaces and connect through a VPN.': 24,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
