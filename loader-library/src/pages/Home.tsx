import { Link, useLoaderData } from "react-router";
import { LinkPrefetch } from "../components/LinkFetcher";
import { queryClient } from "../utils/queryClient";
import { query } from "../utils/queries";
import { LinkPrefetchBuilder } from "../components/LinkFetcherBuilder";

export const Home = () => {
  const data = useLoaderData();

  return (
    <div>
      <h1>Home</h1>
      {/* <Link to="/pesado">Pesado</Link> */}
      <LinkPrefetchBuilder to="/pesado" componentRoute="../pages/Pesado">
        Pesado
      </LinkPrefetchBuilder>
      <br />
      <LinkPrefetch to="/about">About</LinkPrefetch>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export const homeLoader = async () => {
  const data = await queryClient.ensureQueryData(
    query("https://pokeapi.co/api/v2/pokemon/pikachu", "pikachu")
  );

  return data;
};
