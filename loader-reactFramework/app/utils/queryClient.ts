//Descentralizo el queryClient para no usar el useQuery y no explote react.
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // se queda 5 minutos en la caché
    },
  },
});
