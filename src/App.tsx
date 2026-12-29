import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import type { Produit } from "./types.ts";

const catalogue: Produit[] = [
  { id: 1, nom: "Boubou brodé", prix: 25000, categorie: "vetements", stock: 5 },
  { id: 2, nom: "T-shirt", prix: 10000, categorie: "vetements", stock: 10 },
  { id: 3, nom: "Sac", prix: 15000, categorie: "accessoires", stock: 3 },
  { id: 4, nom: "Babouches", prix: 12000, categorie: "chaussures", stock: 0 },
  { id: 5, nom: "Pagne wax", prix: 8000, categorie: "vetements", stock: 7 },
  { id: 6, nom: "Collier", prix: 5000, categorie: "accessoires", stock: 12 },
];

export default function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}