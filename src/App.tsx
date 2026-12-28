import { useState } from "react";
import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";

export default function App() {
  const [nombreArticles, setNombreArticles] = useState(0);

  function ajouter() {
    setNombreArticles(nombreArticles + 1);
  }

  return (
    <div className="page">
      <Entete nombreArticles={nombreArticles} />
      <main>
        <CarteProduit nom="T-shirt" prix={20} onAjouter={ajouter} />
        <CarteProduit nom="Casquette" prix={15} onAjouter={ajouter} />
        <CarteProduit nom="Chaussures" prix={50} onAjouter={ajouter} />
      </main>
    </div>
  );
}
