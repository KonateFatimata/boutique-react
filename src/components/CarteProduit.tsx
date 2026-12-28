type ProduitProps = {
  nom: string;
  prix: number;
  onAjouter: () => void;
};

export function CarteProduit({ nom, prix, onAjouter }: ProduitProps) {
  return (
    <div className="carte">
      <h2>{nom}</h2>
      <p>{prix} €</p>
      <button onClick={onAjouter}>Ajouter</button>
    </div>
  );
}