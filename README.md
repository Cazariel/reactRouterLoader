# Documentación sobre uso de loader para cargar en el background

**Prefetching on Hover** :: Al pasar el cursor sobre el enlace, hace las peticiones necesarias y también descarga el código cuando el usuario pasa el cursor por encima. Este proceso se apoya también de _TanStack Query_ para el manejo de caché y evitar peticiones innecesarias.

Esta implementación de _React Router_ está detallada tanto en _**Modo framework**_ como en _**Modo librería**_.

**Lógica global**:

```mermaid
graph LR
A[Mouse Hover] --> B(Cargar código JS)
A --> C(Ejecutar el Loader)
B --> D[*CLICK*] --> E(Carga de inmediato la página)
C --> D
```

> En la documentación se omitió el uso de sleep(ms) pero que fue necesario en las pruebas.

## Fetch de datos (común en ambas)

**Achivos :** `utils/queries.ts` y `utils/queryClient.ts`
Esta descentralización fue necesaria para permitir las peticiones a través del Loader sin usar el hook useQuery()

### queries.ts

```typescript
import  { queryOptions }  from  "@tanstack/react-query";

export  const  query  =  (fetchURL:  string,  queryKey:  string)  =>
//Es como el useQuery pero sin ser hook.
queryOptions({
	queryKey:  [queryKey],
	queryFn:  async  ()  =>  {
		const  response  =  await  fetch(fetchURL));
		if (!response.ok) throw  new  Error("Ocurrió un error");
		return  response.json();
	},
});
```

QueryOptions es el que se encarga de las queries fuera de los componentes.

### queryClient.ts

```ts
//Descentralizo el queryClient para no usar el useQuery y no explote react.
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // se queda 5 minutos en la caché
    },
  },
});
```

el QueryClient, gracias a `ensureQueryData` va a permitir navegaciones instantáneas tras la primera petición, pues va a comprobar no hacer re-fetches innecesarios; permitiendo lograr la lógica del hover.

# Implementación en modo Librería

**Problema** : El modo librería de React no precarga datos por defecto, ni realiza fetches, etc... (como sí lo hace el framework), así que la solución fue crear dos componentes personalizados : `LinkFetcher` y `LinkFetcherBuilder`

## Link Fetcher :

```ts
import type { PropsWithChildren, ReactNode } from "react";
import { Link, useFetcher } from "react-router";

interface Props {
  children: ReactNode;
  to: string;
  props?: PropsWithChildren;
}

//Sustituir los "Link" por este LinkPrefetch para permitir cargar los datos y fetches antes de entrar.
//Si se quiere montar todo a partir de un link, no es lo ideal, pero hay otro componente para ese caso.

export const LinkPrefetch = ({ children, to, ...props }: Props) => {
  const fetcher = useFetcher();
  const onMouseEnter = () => {
    // Si no está cargando ya, dispara el loader de esa ruta
    // Si ya está cargado, no hace nada.
    if (fetcher.state === "idle" && !fetcher.data) {
      fetcher.load(to);
    }
  };

  return (
    <Link to={to} onMouseEnter={onMouseEnter} {...props}>
      {children}
    </Link>
  );
};
```

Es igual que un componente < Link > con la diferencia que hace un _fetch_ al detectar un _*mouseHover*_

### LinkFetcherBuilder

Hace lo mismo pero además descarga el código al hover (útil cuando la ruta está puesta en `lazyload`)
Esta función es la única diferencia :

```ts
const preloadComponent = () => import(componentRoute);
```

## Implementación en una página :

Archivo `Home.tsx`

```ts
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
```

El propio loader es llamado desde el LinkPrefetch gracias a `fetcher.load(to)`

```mermaid
graph LR
A[Mouse Hover] --> B(Cargar código JS)
A --> C(Ejecutar el Loader)
B --> D[*CLICK*] --> E(Carga de inmediato la página)
C --> D
```

# Implementación Modo Framework

La diferencia es altamente notable, pues el prefetching, lazyload y descarga de datos se hace automáticamente, así que, `LinkFetcher` y `LinkFetcherBuilder` ya no son necesarios.
En su lugar, se usa el componente nativo de _ReactRouter_ `<Link prefetch="intent"/>`
Lo que hace **intent** es que detecta automáticamente el _hover/focus_ y automáticamente ejecuta el Loader y descarga el código JS.

### Resultado final :

```ts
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
```

## Gracias

Cristopher.
