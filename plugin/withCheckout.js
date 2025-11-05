const {
  withProjectBuildGradle,
  withAndroidManifest,
  AndroidConfig,
} = require('@expo/config-plugins');

function ensureMavenRepositories(buildGradleContent) {
  const jitpackRepo = `maven { url 'https://www.jitpack.io' }`;
  const fpRegistryRepo = `maven { url 'https://maven.fpregistry.io/releases' }`;

  let modified = false;
  let newContent = buildGradleContent;

  const hasJitpack = buildGradleContent.includes('https://www.jitpack.io');
  const hasFpRegistry = buildGradleContent.includes(
    'https://maven.fpregistry.io/releases'
  );

  const allProjectsMatch = buildGradleContent.match(
    /allprojects\s*\{[\s\S]*?\n\}/
  );
  const allProjectsBlock = allProjectsMatch ? allProjectsMatch[0] : '';

  const needsJitpack =
    !hasJitpack || !allProjectsBlock.includes('https://www.jitpack.io');
  const needsFpRegistry =
    !hasFpRegistry ||
    !allProjectsBlock.includes('https://maven.fpregistry.io/releases');

  if (needsJitpack || needsFpRegistry) {
    const allProjectsWithMavenCentral =
      /(allprojects\s*\{\s*repositories\s*\{[\s\S]*?)(\s*mavenCentral\(\))/;
    const matchWithMavenCentral = buildGradleContent.match(
      allProjectsWithMavenCentral
    );

    if (matchWithMavenCentral) {
      const indentation = matchWithMavenCentral[2].match(/^(\s*)/)[1];

      let additions = '';
      if (needsJitpack) additions += `\n${indentation}${jitpackRepo}`;
      if (needsFpRegistry) additions += `\n${indentation}${fpRegistryRepo}`;

      newContent = buildGradleContent.replace(
        allProjectsWithMavenCentral,
        `$1$2${additions}`
      );
      modified = true;
    } else if (allProjectsBlock) {
      const repositoriesPattern =
        /(allprojects\s*\{\s*repositories\s*\{)([\s\S]*?)(\n\s*\})/;
      const repoMatch = buildGradleContent.match(repositoriesPattern);

      if (repoMatch) {
        const existingContent = repoMatch[2];
        const indentMatch = existingContent.match(/\n(\s+)/);
        const indentation = indentMatch ? indentMatch[1] : '        ';

        let additions = '';
        if (needsJitpack) additions += `\n${indentation}${jitpackRepo}`;
        if (needsFpRegistry) additions += `\n${indentation}${fpRegistryRepo}`;

        newContent = buildGradleContent.replace(
          repositoriesPattern,
          `$1$2${additions}$3`
        );
        modified = true;
      }
    } else {
      let additions = '';
      if (needsJitpack) additions += `\n        ${jitpackRepo}`;
      if (needsFpRegistry) additions += `\n        ${fpRegistryRepo}`;

      const newBlock = `\nallprojects {\n    repositories {${additions}\n    }\n}\n`;
      newContent = buildGradleContent + newBlock;
      modified = true;
    }
  }

  return { content: newContent, modified };
}

const withCustomAndroidConfig = (config, options = {}) => {
  config = withProjectBuildGradle(config, (localConfig) => {
    const buildGradleContent = localConfig.modResults.contents;
    const { content: newContent, modified } =
      ensureMavenRepositories(buildGradleContent);

    if (modified) {
      localConfig.modResults.contents = newContent;
    }

    return localConfig;
  });

  if (options.enableGooglePay) {
    config = withAndroidManifest(config, (localConfig) => {
      const androidManifest = localConfig.modResults;
      const mainApplication =
        AndroidConfig.Manifest.getMainApplicationOrThrow(androidManifest);

      const googlePayMetadataName = 'com.google.android.gms.wallet.api.enabled';
      const existingMetadata = AndroidConfig.Manifest.findMetaDataItem(
        mainApplication,
        googlePayMetadataName
      );

      if (existingMetadata === -1) {
        AndroidConfig.Manifest.addMetaDataItemToMainApplication(
          mainApplication,
          googlePayMetadataName,
          'true'
        );
      }

      localConfig.modResults = androidManifest;

      return localConfig;
    });
  }

  return config;
};

module.exports = withCustomAndroidConfig;
