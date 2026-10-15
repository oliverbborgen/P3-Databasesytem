// Modatager api calls fra front end og sender dem videre til TestUserRep som kommunikerer med databasen. Serveren har to routes, en til at hente alle brugere og en til at tilføje en ny bruger. Den bruger express og cors til at håndtere requests og responses.

import express from 'express';
import cors from 'cors';
import TestUser from './DatabaseModels.js/TestUser.js';

export default class Server {
  constructor(port, TestUserRep) {
    this.port = port;
    this.TestUserRep = TestUserRep;
    this.app = express();
    this.app.use(cors(), express.json());
    this.opsætRoutes();
  }

  opsætRoutes() {
    this.app.get('/api/TestUser', async (req, res) => {
      res.json(await this.TestUserRep.GetAll());
    });

    this.app.post('/api/TestUser', async (req, res) => {
      const testUser = new TestUser(req.body);
      if (!testUser.erGyldig()) {
        return res.status(400).json({ fejl: 'Error in data' });
      }
      const id = await this.TestUserRep.AddTestUser(testUser);
      res.status(201).json({ id });
    });
  }

  start() {
    this.app.listen(this.port, () => console.log(`Server kører på port ${this.port}`));
  }
}




// For at kører backend skal man bruge npm run server