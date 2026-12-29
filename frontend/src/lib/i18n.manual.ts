// Manual translations for UI strings that the automatic extraction skipped (code-like punctuation, URLs).
export const manualTranslations: Record<string, { en: string; fr: string }> = {
  'Leaderboard entries send your name, email, and savings to Supabase. Your name and savings are public; email is not displayed.': {
    en: 'Leaderboard entries send your name, email, and savings to Supabase. Your name and savings are public; email is not displayed.',
    fr: 'Les entrées du classement envoient votre nom, votre e-mail et vos économies à Supabase. Votre nom et vos économies sont publics ; votre e-mail n’est pas affiché.',
  },
  ' (recommended)': { en: ' (recommended)', fr: ' (recommandé)' },
  'hours': { en: 'hours', fr: 'heures' },
  'step': { en: 'step', fr: 'étape' },
  '(from template)': { en: '(from template)', fr: '(du modèle)' },
  '(optional)': { en: '(optional)', fr: '(facultatif)' },
  '(No instruction set — click Edit to add one)': {
    en: '(No instruction set — click Edit to add one)',
    fr: '(Aucune instruction définie — cliquez sur Modifier pour en ajouter une)',
  },
  ' (not installed)': { en: ' (not installed)', fr: ' (non installé)' },
  '{0} entries (auto-refreshing)': { en: '{0} entries (auto-refreshing)', fr: '{0} entrées (actualisation automatique)' },
  '{0} entry (auto-refreshing)': { en: '{0} entry (auto-refreshing)', fr: '{0} entrée (actualisation automatique)' },
  'ID:': { en: 'ID:', fr: 'ID :' },
  'STEP': { en: 'STEP', fr: 'ÉTAPE' },
  '1. Sign up at sendblue.co →': { en: '1. Sign up at sendblue.co →', fr: '1. Inscrivez-vous sur sendblue.co →' },
  '2. Go to your API Credentials page →': { en: '2. Go to your API Credentials page →', fr: '2. Allez sur votre page Identifiants API →' },
  'forwarding URL (e.g. https://abc123.ngrok.io)': {
    en: 'forwarding URL (e.g. https://abc123.ngrok.io)',
    fr: 'URL de transfert (ex. https://abc123.ngrok.io)',
  },
  '. Built by one human, mostly at 3 AM; Ultron stays free either way.': {
    en: '. Built by one human, mostly at 3 AM; Ultron stays free either way.',
    fr: '. Construit par une seule personne, souvent à 3 h du matin ; Ultron reste gratuit quoi qu’il arrive.',
  },
  'The orb renderer. Neural orb is the WebGL particle cloud; Classic web is lighter and needs no WebGL.': {
    en: 'The orb renderer. Neural orb is the WebGL particle cloud; Classic web is lighter and needs no WebGL.',
    fr: 'Le moteur de rendu de l’orbe. Orbe neuronal est le nuage de particules WebGL ; Orbe web est plus léger et n’a pas besoin de WebGL.',
  },
  'Instant (browser, live captions; audio goes to Microsoft/Google)': {
    en: 'Instant (browser, live captions; audio goes to Microsoft/Google)',
    fr: 'Instantané (navigateur, sous-titres en direct ; l’audio va à Microsoft/Google)',
  },
  'e.g. LM Studio: http://localhost:1234/v1': { en: 'e.g. LM Studio: http://localhost:1234/v1', fr: 'ex. LM Studio : http://localhost:1234/v1' },
  '{0}%. Vous pouvez quitter Ultron, ça continue.': {
    en: '{0}%. You can leave Ultron, it keeps going.',
    fr: '{0}%. Vous pouvez quitter Ultron, ça continue.',
  },
  '{0} items': { en: '{0} items', fr: '{0} éléments' },
  'This page couldn’t be loaded. Check that Ultron is running, then open it again.': {
    en: 'This page couldn’t be loaded. Check that Ultron is running, then open it again.',
    fr: 'Cette page n’a pas pu être chargée. Vérifiez qu’Ultron fonctionne, puis rouvrez-la.',
  },
  'Required only if the server was started with an API key. Kept in memory for this session only, never written to disk.': {
    en: 'Required only if the server was started with an API key. Kept in memory for this session only, never written to disk.',
    fr: 'Requis uniquement si le serveur a démarré avec une clé API. Gardée en mémoire pour cette session seulement, jamais écrite sur le disque.',
  },
  'Secure storage is unavailable. The key was not saved: Ultron never writes keys in plain text. Try again after unlocking the phone.': {
    en: 'Secure storage is unavailable. The key was not saved: Ultron never writes keys in plain text. Try again after unlocking the phone.',
    fr: 'Le stockage sécurisé est indisponible : la clé n’a pas été enregistrée. Ultron n’écrit jamais de clé en clair. Réessayez après avoir déverrouillé le téléphone.',
  },
  'Secure storage is unavailable. Old keys in unsecured storage were deleted and remain in memory for this session only.': {
    en: 'Secure storage is unavailable. Old keys in unsecured storage were deleted and remain in memory for this session only.',
    fr: 'Le stockage sécurisé est indisponible. Les anciennes clés du stockage non sécurisé ont été supprimées et restent en mémoire pour cette session seulement.',
  },
};
