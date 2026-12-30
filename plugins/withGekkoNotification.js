const { withAndroidManifest, withDangerousMod } = require('expo/config-plugins');
const fs = require('node:fs/promises');
const path = require('node:path');

// Android requiere una silueta blanca transparente para el icono de avisos.
const icon = `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
  <path android:fillColor="#FFFFFF" android:pathData="M11.7,1 L21,6.3 L16,9.2 L14.4,6.5 L9.6,6.5 L6.2,12 L9.6,17.5 L14.4,17.5 L16.7,13.5 L11.7,13.5 L14.2,10 L22,10 L22,17 L12,23 L2,17 L2,7 Z"/>
</vector>`;

module.exports = function withGekkoNotification(config) {
  config = withAndroidManifest(config, result => {
    const application = result.modResults.manifest.application[0];
    const name = 'com.google.firebase.messaging.default_notification_icon';
    application['meta-data'] = (application['meta-data'] || []).filter(item => item.$['android:name'] !== name);
    application['meta-data'].push({ $: { 'android:name': name, 'android:resource': '@drawable/gekko_notification' } });
    return result;
  });
  return withDangerousMod(config, ['android', async result => {
    const directory = path.join(result.modRequest.platformProjectRoot, 'app/src/main/res/drawable');
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, 'gekko_notification.xml'), icon);
    return result;
  }]);
};
