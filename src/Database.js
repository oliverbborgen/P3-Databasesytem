//Bruger poolen som er lavet i index.js til at lave en database connection.
//Denne fil er til at kommikere med databasen den modtager queries og returnere resultaterne.
import mysql from 'mysql2/promise';

export default class Database {
  constructor(config) {
    this.pool = mysql.createPool(config);
  }

  async query(sql, params = []) {
    const [rows] = await this.pool.query(sql, params);
    return rows;
  }

  async close() {
    await this.pool.end();
  }
}