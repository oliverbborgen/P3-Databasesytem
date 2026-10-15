//Denne fil er til at kommunikere med databasen og hente data fra TestUser tabellen.
// Den kan både modtage queries og returnere resultaterne som TestUser objekter. Den har metoder til at hente alle brugere, hente en bruger med et bestemt id og tilføje en ny bruger til databasen.

import TestUser from '../DatabaseModels.js/TestUser.js';

export default class TestUserRep {
  constructor(db) {
    this.db = db;
  }

  async GetAll() {
    const rows = await this.db.query('SELECT * FROM TestUser');
    return rows.map(r => new TestUser(r));
  }

  async GetWithId(id) {
    const rows = await this.db.query('SELECT * FROM TestUser WHERE id = ?', [id]);
    return rows[0] ? new TestUser(rows[0]) : null;
  }

  async AddTestUser(TestUser) {
    const result = await this.db.query(
      'INSERT INTO TestUser (name, Password, email, PhoneNumber, FieldOfStudy, Semester, FollowersID, FollowingID, AdminNote, SignUpDate, ProfilePicture) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [TestUser.navn, TestUser.Password, TestUser.email, TestUser.PhoneNumber, TestUser.FieldOfStudy, TestUser.Semester, TestUser.FollowersID, TestUser.FollowingID, TestUser.AdminNote, TestUser.SignUpDate, TestUser.ProfilePicture]
    );
    return result.insertId;
  }
}