import { config } from 'dotenv';

// process.env tiene prioridad sobre el .env que lee ConfigModule
config({ path: '.env.test' });

if (!process.env.DB_DATABASE?.endsWith('_test')) {
  throw new Error('Los e2e solo pueden correr contra una DB que termine en "_test"');
}