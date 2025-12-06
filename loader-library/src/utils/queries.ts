import { queryOptions } from "@tanstack/react-query";
import sleep from "sleep-promise";

export const query = (fetchURL: string, queryKey: string) =>
  //Es como el useQuery pero sin ser hook.
  queryOptions({
    queryKey: [queryKey],

    queryFn: async () => {
      const response = await fetch(fetchURL).then(sleep(2000));

      if (!response.ok) throw new Error("Ocurrió un error");

      return response.json();
    },
  });
