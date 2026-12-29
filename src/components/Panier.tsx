import type { LignePanier } from "../types.ts";
import { formatPrix } from "../outils.ts";
import { totalPanier } from "../panier.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (id: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
  if (lignes.length === 0) {
    return (
      <aside className="panier">
        <h2>Mon panier</h2>
        <p>Votre panier est vide.</p>
      </aside>
    );
  }

  return (
    <aside className="panier">
      <h2>Mon panier</h2>
      <ul>
        {lignes.map((ligne) => (
          <li key={ligne.produit.id}>
            {ligne.produit.nom} x {ligne.quantite} — {formatPrix(ligne.produit.prix * ligne.quantite)}
            <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>
      <p>Total : {formatPrix(totalPanier(lignes))}</p>
    </aside>
  );
}