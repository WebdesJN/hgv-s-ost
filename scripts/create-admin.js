/**
 * create-admin.js
 * Erstellt einen neuen Supabase Auth-Benutzer (Admin-Zugang) über die Admin API.
 *
 * Voraussetzung: SUPABASE_SERVICE_ROLE_KEY (serverseitiger Schlüssel, nicht der anonKey!)
 *   - Im Supabase Dashboard unter Einstellungen → API finden
 *   - Als Umgebungsvariable SUPABASE_SERVICE_ROLE_KEY setzen oder direkt im Skript eintragen
 *
 * Verwendung:
 *   node scripts/create-admin.js
 *   SUPABASE_SERVICE_ROLE_KEY=xxx node scripts/create-admin.js max.mustermann@example.de geheimerPasswort123
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://pburwiiwtesnnmemcgve.supabase.co';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const [email, password] = process.argv.slice(2);

if (!SERVICE_ROLE_KEY) {
  console.error('❌ SUPABASE_SERVICE_ROLE_KEY ist nicht gesetzt.');
  console.error('   Bitte den Service Role Key als Umgebungsvariable übergeben:');
  console.error('   SUPABASE_SERVICE_ROLE_KEY=dein-key node scripts/create-admin.js email@example.de passwort');
  process.exit(1);
}

if (!email || !password) {
  console.error('❌ E-Mail und Passwort fehlen.');
  console.error('   Verwendung: node scripts/create-admin.js <email> <passwort>');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function createAdmin() {
  try {
    console.log(`🔧 Erstelle Admin-Benutzer: ${email} ...`);

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // E-Mail als bestätigt markieren
      user_metadata: { role: 'admin' },
    });

    if (error) throw error;

    console.log('✅ Admin-Benutzer erfolgreich erstellt:');
    console.log(`   ID:    ${data.user.id}`);
    console.log(`   E-Mail: ${data.user.email}`);
    console.log('');
    console.log('🔐 Der Benutzer kann sich nun unter /login anmelden und den Admin-Bereich nutzen.');
  } catch (err) {
    console.error('❌ Fehler beim Erstellen des Admin-Benutzers:', err.message);
    process.exit(1);
  }
}

createAdmin();
