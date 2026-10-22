import Navbar from "@/Components/Navbar";
import { useEffect, useState } from "react";
import { gettestUser, deleteestUser } from "@/Api/testUser";

export default function Dashboard() {
    const [testUser, settestUser] = useState([]);

  useEffect(() => {
    gettestUser().then(settestUser).catch(console.error);
  }, []);

  async function handleDelete(id) {
    await deleteestUser(id);
    settestUser(testUser.filter((t) => t.id !== id));
  }
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <h1>Dashboard</h1>
        {<ul>
          {testUser.map((t) => (
            <li key={t.id}>
              {t.title} <button onClick={() => handleDelete(t.id)}>Slet</button>
            </li>
          ))}
        </ul>}
      </main>
    </div>
  );
}