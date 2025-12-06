import type { Route } from "./+types/home";
import { queryClient } from "~/utils/queryClient";
import { query } from "~/utils/queries";
import { LinkPrefetch } from "~/components/LinkFetcher";

export async function loader({ request }: Route.LoaderArgs) {
  const data = await queryClient.ensureQueryData(
    query("https://pokeapi.co/api/v2/pokemon/ditto", "ditto")
  );

  return data;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <h1>About</h1>

      <br />

      <LinkPrefetch to="/">Home</LinkPrefetch>

      <pre>{JSON.stringify(loaderData, null, 2)}</pre>
    </div>
  );
}
