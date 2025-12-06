import type { Route } from "./+types/home";
import { queryClient } from "~/utils/queryClient";
import { query } from "~/utils/queries";
import { Welcome } from "~/welcome/welcome";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const data = await queryClient.ensureQueryData(
    query("https://pokeapi.co/api/v2/pokemon/pikachu", "pikachu")
  );

  return data;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <Welcome />
      <h1>Home</h1>
      <br />
      <Link prefetch="intent" to="/about">
        About
      </Link>

      <pre>{JSON.stringify(loaderData, null, 2)}</pre>
    </div>
  );
}
