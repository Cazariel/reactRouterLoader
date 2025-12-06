import { useLoaderData } from "react-router";
import { LinkPrefetch } from "../components/LinkFetcher";
import { queryClient } from "../utils/queryClient";
import { query } from "../utils/queries";

export const About = () => {
  const data = useLoaderData();

  return (
    <div>
      <LinkPrefetch to="/">home</LinkPrefetch>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export const aboutLoader = async () => {
  const data = await queryClient.ensureQueryData(
    query("https://pokeapi.co/api/v2/pokemon/ditto", "ditto")
  );

  return data;
};
