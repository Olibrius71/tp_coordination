"use client";

import { useState } from "react";
import { useLazyQuery } from "@apollo/client/react";
import {Product} from "@/app/interfaces/product";
import {GET_PRODUCTS} from "@/app/graphql/queries";

export default function ProductGraphql() {
  const [products, setProducts] = useState<Product[]>([]);
  const [fetchProducts, { loading, error }] = useLazyQuery<{ product: Product[]; }>(GET_PRODUCTS);

  const handleFetch = async () => {
    const { data } = await fetchProducts();
    if (data) setProducts(data.product);
  };

  return (
    <div className="p-4 border border-gray-200 rounded text-gray-800 bg-white">
      <h2 className="text-xl font-semibold mb-4 text-black">Liste des produits GraphQL</h2>

      <button
        onClick={handleFetch}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        {loading ? "Chargement..." : "Charger les produits"}
      </button>

      {error && <p className="mt-4 text-red-500">Error: {error.message}</p>}

      <ul className="mt-6 space-y-2">
        {products.map(p => (
          <li key={p.id} className="pb-2 border-b border-gray-100 last:border-0">
            <span className="font-medium text-black">{p.name || "NOM INCONNU"}</span>
            <span className="ml-2 text-gray-500">- Qty: {p.quantity ?? 0}</span>
            {p.company && (
              <span className="ml-2 text-gray-400 text-xs">({p.company.name})</span>
            )}
          </li>
        ))}
      </ul>

      {products.length === 0 && !loading && !error && (
        <p className="mt-4 text-gray-500 text-sm italic">Pas de produits pour le moment</p>
      )}
    </div>
  );
}
