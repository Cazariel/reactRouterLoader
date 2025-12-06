import type { PropsWithChildren, ReactNode } from "react";
import { Link, useFetcher } from "react-router";

interface Props {
  children: ReactNode;
  to: string;
  props?: PropsWithChildren;
}

//Sustituir los "Link" por este LinkPrefetch para permitir cargar los datos y fetches antes de entrar.
//Si se quiere montar todo a partir de un link, no es lo ideal, pero hay otro componente para ese caso.
//
//httpbin.org/delay/2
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
