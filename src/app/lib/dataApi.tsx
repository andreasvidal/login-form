export async function getCharacters() {
  const res = await fetch('https://api.api-onepiece.com/v2/characters/en', {
    cache: 'no-store', // evita cachear si los datos cambian seguido
  });

  if (!res.ok) {
    throw new Error('Error fetching One Piece data');
  }

  const data = await res.json();
  return data;
}