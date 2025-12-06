import type { Route } from "../+types/root";

export async function loader() {}

export const pesado = ({ loaderData }: Route.ComponentProps) => {
  return <div>pesado</div>;
};
