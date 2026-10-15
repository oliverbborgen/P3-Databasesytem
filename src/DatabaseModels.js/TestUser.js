//Denne fil er til at definere en TestUser klasse som kan bruges til at repræsentere en bruger i databasen. Klassen har en constructor som tager et objekt med brugerens data som parameter og sætter dem som properties på objektet. Klassen har også en metode erGyldig() som tjekker om brugeren har et navn og en email adresse.


export default class TestUser {
  constructor({ id, name, Password, email, PhoneNumber, FieldOfStudy, Semester, FollowersID, FollowingID, AdminNote, SignUpDate, ProfilePicture }) {
    this.id = id;
    this.navn = name;
    this.Password = Password;
    this.email = email;
    this.PhoneNumber = PhoneNumber;
    this.FieldOfStudy = FieldOfStudy;
    this.Semester = Semester;
    this.FollowersID = FollowersID;
    this.FollowingID = FollowingID;
    this.AdminNote = AdminNote;
    this.SignUpDate = SignUpDate;
    this.ProfilePicture = ProfilePicture;

  }

  erGyldig() {
    return this.name?.length > 0 && this.email?.includes('@');
  }
}