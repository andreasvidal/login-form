'use client';

import { useState } from 'react';

export default function CharactersFilter({ characters }: { characters: any[] }) {
  const [search, setSearch] = useState('');

  // Filtra los personajes cuyo nombre incluye el texto del input (case insensitive)
  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
      id={search}
        type="search"
        placeholder="Buscar personaje..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ border: 'var(--input-border)' }}
        className="mb-4 p-2 rounded-4xl overflow-hidden h-fit"
      />
      <ul>
        {filteredCharacters.map((char) => (
          <li key={char.id}>{char.name}</li>
        ))}
      </ul>
    </>
  );
}