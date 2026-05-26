import { useState } from "react";
import "./App.css";
import type { ShoppingItem } from "./interface/ShoppingItem";

function App() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [productName, setProductName] = useState("");
  const [productQuantity, setProductQuantity] = useState("");
  const [error, setError] = useState("");

  function handleAddItem() {
    if (productName.trim() === "" && productQuantity.trim() === "") {
      setError("Preencha o nome e a quantidade.");
      return;
    }

    if (productName.trim() === "") {
      setError("Preencha o nome do produto.");
      return;
    }

    if (productQuantity.trim() === "" || Number(productQuantity) < 1) {
      setError("Informe uma quantidade valida.");
      return;
    }

    setError("");

    const newItem: ShoppingItem = {
      id: Date.now(),
      name: productName.trim(),
      quantity: Number(productQuantity),
    };

    setItems([...items, newItem]);
    setProductName("");
    setProductQuantity("");
  }

  function handleRemoveItem(id: number) {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleAddItem();
    }
  }

  return (
    <div className="container">
      <h1>Lista de Compras</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Nome do produto"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <input
          type="number"
          placeholder="Quantidade"
          min="1"
          value={productQuantity}
          onChange={(e) => setProductQuantity(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button className="btn-add" onClick={handleAddItem}>
          Adicionar
        </button>
      </div>

      {error !== "" && <p className="error-message">{error}</p>}

      {items.length === 0 ? (
        <p className="empty-message">Nenhum item na lista.</p>
      ) : (
        <ul className="shopping-list">
          {items.map((item) => (
            <li key={item.id} className="shopping-item">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-quantity">Qtd: {item.quantity}</span>
              </div>
              <button
                className="btn-remove"
                onClick={() => handleRemoveItem(item.id)}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
