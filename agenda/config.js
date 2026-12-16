/* Configuración de Mi agenda.
   supabaseUrl y supabaseKey: Supabase > tu proyecto > Project Settings > API (o "Connect").
   Copiá la "Project URL" y la clave pública ("anon public" o "publishable"). Nunca pongas acá la "service_role" ni la "secret".
   La clave pública no es secreta: lo que protege tus datos son las reglas de supabase.sql.
   google: true cuando hayas activado Google en Supabase (paso opcional de la guía). Suma el botón "Entrar con Google".
   calendario: 'link' = "Pasar a Calendar" abre Google Calendar con el evento cargado y vos tocás Guardar.
               'api'  = lo agenda directo y Calendar manda las invitaciones (necesita google: true y la API de Calendar activada).
               'sync' = unida a Google Calendar en las dos direcciones, con la función agenda-calendar de Supabase.
                        Mientras esa función no esté instalada, se comporta como 'link'. */
window.AGENDA_CONFIG = {
  supabaseUrl: "https://jjssvobtwsyfglfknayf.supabase.co",
  supabaseKey: "sb_publishable_5yYjwQq4X_7Sd3H0IjfBSA_yNG9mOEo",
  google: false,
  calendario: 'sync'
};
