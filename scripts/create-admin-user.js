/**
 * create-admin-user.js
 * Erstellt den Admin-Benutzer "admin" in Supabase Auth.
 *
 * Voraussetzung: SUPABASE_SERVICE_ROLE_KEY (serverseitiger Schlüssel)
 *   - Im Supabase Dashboard unter Einstellungen → API finden
 *   - Als Umgebungsvariable setzen: SUPABASE_SERVICE_ROLE_KEY=dein-key
 *
 * Verwendung:
 *   SUPABASE_SERVICE_ROLE_KEY=dein-key node scripts/create-admin-user.js
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://pburwiiwtesnnmemcgve.supabase.co';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const EMAIL = 'admin@hgv-s-ost.de';
const PASSWORD = 'Admin1234!';

if (!SERVICE_ROLE_KEY) {
  console.error('❌ SUPABASE_SERVICE_ROLE_KEY ist nicht gesetzt.');
  console.error('   Bitte den Service Role Key als Umgebungsvariable übergeben:');
  console.error('   SUPABASE_SERVICE_ROLE_KEY=dein-key node scripts/create-admin-user.js');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function createAdmin() {
  try {
    console.log(`🔧 Erstelle Admin-Benutzer: ${EMAIL} ...`);

    const { data, error } = await supabase.auth.admin.createUser({
      email: EMAIL,
      password: PASSWORD,
      email_confirm: true,
      user_metadata: { role: 'admin' },
    });

    if (error) throw error;

    console.log('✅ Admin-Benutzer erfolgreich erstellt:');
    console.log(`   ID:    ${data.user.id}`);
    console.log(`   E-Mail: ${data.user.email}`);
    console.log(`   Passwort: ${PASSWORD}`);
    console.log('');
    console.log('🔐 Der Benutzer kann sich nun unter /login anmelden und den Admin-Bereich nutzen.');
  } catch (err) {
    console.error('❌ Fehler beim Erstellen des Admin-Benutzers:', err.message);
    process.exit(1);
  }
}

createAdmin();