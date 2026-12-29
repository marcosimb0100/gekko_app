export const environment = __DEV__ ? 'development' : 'production';
const directory = process.env.EXPO_PUBLIC_GEKKO_DIRECTORY?.trim().replace(/\/+$/, '');

function validUrl(value: string | undefined): value is string {
  return !!value && (/^https:\/\/[^/\s]+/i.test(value) || (__DEV__ && /^http:\/\/[^/\s]+/i.test(value)));
}

if (!validUrl(directory)) throw new Error('Revisa EXPO_PUBLIC_GEKKO_DIRECTORY para ' + environment);
export const directoryUrl = directory;

export function apiForCompany(connection: { url_https: string }) {
  if (__DEV__) return directoryUrl;
  if (!validUrl(connection.url_https)) throw new Error('La empresa requiere una URL HTTPS vigente.');
  return connection.url_https.replace(/\/+$/, '');
}
