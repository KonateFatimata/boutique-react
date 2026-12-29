import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier.tsx";
import type { Produit, LignePanier } from "./types.ts";
import { ajouterAuPanier, retirerDuPanier, nombreArticles } from "./panier.ts";

const catalogue: Produit[] = [
  { id: 1, nom: "Boubou brodé", prix: 25000, categorie: "vetements", stock: 5 },
  { id: 2, nom: "T-shirt", prix: 10000, categorie: "vetements", stock: 10 },
  { id: 3, nom: "Sac", prix: 15000, categorie: "accessoires", stock: 3 },
  { id: 4, nom: "Babouches", prix: 12000, categorie: "chaussures", stock: 0 },
  { id: 5, nom: "Pagne wax", prix: 8000, categorie: "vetements", stock: 7 },
  { id: 6, nom: "Collier", prix: 5000, categorie: "accessoires", stock: 12 },
];

export default function App() {
  const [lignes, setLignes] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  const handleAjouter = (produit: Produit) => {
    setLignes((lignesActuelles) => ajouterAuPanier(lignesActuelles, produit));
  };

  const handleRetirer = (id: number) => {
    setLignes((lignesActuelles) => retirerDuPanier(lignesActuelles, id));
  };
  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
  const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
  const bonNom = p.nom.toLowerCase().includes(texte);
  return bonneCategorie && bonNom;
});

  return (
    <>
      <Entete nombreArticles={nombreArticles(lignes)} />
      <main className="page">
        <div className="filtres">
  <input
    type="search"
    placeholder="Rechercher un produit"
    value={recherche}
    onChange={(e) => setRecherche(e.target.value)}
  />
  <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
    <option value="toutes">Toutes catégories</option>
    <option value="vetements">Vêtements</option>
    <option value="accessoires">Accessoires</option>
    <option value="chaussures">Chaussures</option>
    <option value="maison">Maison</option>
  </select>
</div>
        <section>
          <Catalogue produits={produitsAffiches} onAjouter={handleAjouter} />
        </section>
        <Panier lignes={lignes} onRetirer={handleRetirer} />
      </main>
    </>
  );
}