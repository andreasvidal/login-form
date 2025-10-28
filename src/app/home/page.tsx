import React from "react";
import { getCharacters } from "../lib/dataApi";
import CharactersFilter from "./FilterCharacter";
import { useQuery } from "@apollo/client/react";
import { gqlGetAllCountries } from "../lib/graph";

export default async function Home() {
  const characters = await getCharacters();
  const filterCharacter = characters.filter(
    (char: { name: any }) => char.name === characters.name
  );

const { error, data, loading, refetch } = useQuery(gqlGetAllCountries.queries.GET_ALL_COUNTRIES, 
    { fetchPolicy: 'network-only', // Used for first execution 
    nextFetchPolicy: 'cache-first', // Used for subsequent executions notifyOnNetworkStatusChange: true,
    errorPolicy: 'all', 
})

  console.log("data query:", data);

  console.log("filterCharacter:", filterCharacter);
  return (
    <div className="grid grid-cols-1 grid-rows-1 items-center m-8 h-auto">
      <div className="flex flex-col gap-2 p-6 items-center justify-center w-auto">
        <h1 className="text-center mb-4 max-w-fit font-bold">
          One Piece Characters
        </h1>
         <CharactersFilter characters={characters} />
      </div>
      {/* <div className="grid grid-cols-4 ">
        <ul>
          {characters.map((char: any) => (
            <li key={char.id}>{char.name}</li>
          ))}
        </ul>
      </div> */}
    </div>
  );
}
