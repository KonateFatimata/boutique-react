
import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";
import type { Produit } from "./types.ts";

const catalogue: Produit[] = [
  { id: 1, nom: "Boubou brodé", prix: 25000, categorie: "vetements", stock: 5 },
  { id: 2, nom: "T-shirt", prix: 10000, categorie: "vetements", stock: 10 },
  { id: 3, nom: "Sac", prix: 15000, categorie: "accessoires", stock: 3 },
  { id: 4, nom: "Babouches", prix: 12000, categorie: "chaussures", stock: 0 },
];

export default function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <CarteProduit produit={catalogue[0]} />
    </>
  );
} 