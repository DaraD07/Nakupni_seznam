import { useState, type FormEvent } from 'react';
import type { FilterType, ShoppingItem } from './types';
import { createShoppingItem, filterStrategies } from './patterns';
import './App.css';

export function App() {
  const [inputValue, setInputValue] = useState<string>('');
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const handleAddItem = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newItem = createShoppingItem(inputValue);
    if (!newItem) return;

    setItems((prevItems) => [...prevItems, newItem]);
    setInputValue('');
  };

  const handleToggleItem = (id: string) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const totalCount = items.length;
  const purchasedCount = items.filter((item) => item.purchased).length;
  const filteredItems = filterStrategies[filter](items);

  return (
    <main className="app-container">
      <h1>Nákupní seznam</h1>

      <form onSubmit={handleAddItem} className="add-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Např. Mléko, Rohlíky..."
          aria-label="Název položky"
        />
        <button type="submit">Přidat</button>
      </form>

      <div className="filters" role="group" aria-label="Filtr položek">
        <button
          type="button"
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Vše
        </button>
        <button
          type="button"
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Zbývá koupit
        </button>
        <button
          type="button"
          className={filter === 'purchased' ? 'active' : ''}
          onClick={() => setFilter('purchased')}
        >
          Nakoupeno
        </button>
      </div>

      {totalCount === 0 ? (
        <p className="empty-message">Nákupní seznam je prázdný</p>
      ) : filteredItems.length === 0 ? (
        <p className="empty-message">V tomto filtru nejsou žádné položky</p>
      ) : (
        <ul className="shopping-list">
          {filteredItems.map((item) => (
            <li key={item.id} className="shopping-item">
              <label className="item-label">
                <input
                  type="checkbox"
                  checked={item.purchased}
                  onChange={() => handleToggleItem(item.id)}
                />
                <span className={item.purchased ? 'purchased' : ''}>
                  {item.name}
                </span>
              </label>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDeleteItem(item.id)}
              >
                Smazat
              </button>
            </li>
          ))}
        </ul>
      )}

      {totalCount > 0 && (
        <p className="summary">
          Nakoupeno {purchasedCount} z {totalCount} položek
        </p>
      )}
    </main>
  );
}

export default App;