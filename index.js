import 'dotenv/config';
import Database from './src/Database.js';
import TestUserRep from './src/repositories/TestUserRep.js';
import Server from './src/Server.js';

const db = new Database({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const testUserRep = new TestUserRep(db);
new Server(process.env.PORT, testUserRep).start();