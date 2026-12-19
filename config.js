/* Настройки подключения сайта «Древо жизни» к Supabase.
   Здесь только публичный publishable-ключ: он предназначен для браузера,
   а доступ к данным ограничен RLS-политиками таблицы public.drevo_gallery. */
window.DREVO_CONFIG = {
  supabaseUrl: 'https://qvkaquwkxeaymefmemtt.supabase.co',
  supabaseKey: 'sb_publishable_Qk8bxifVE7CkLO0F-BOc-w_0X9Dn16y',
  galleryTable: 'drevo_gallery'
};
