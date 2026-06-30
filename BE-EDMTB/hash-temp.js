const bcrypt = require('bcrypt');

async function generar() {
  const password = '12345678'; // 👈 cambia si quieres otra contraseña
  const saltRounds = 12;

  const hash = await bcrypt.hash(password, saltRounds);
  console.log('\nHASH GENERADO:\n');
  console.log(hash);
}

generar();
