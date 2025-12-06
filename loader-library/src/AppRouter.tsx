import { createBrowserRouter } from "react-router";
import { About, aboutLoader } from "./pages/About";
import { Home, homeLoader } from "./pages/Home";
import { pesadoLoader } from "./pages/Pesado";
import { lazy } from "react";

const Pesado = lazy(() => import("./pages/Pesado"));

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: homeLoader,
  },
  {
    path: "/about",
    element: <About />,
    loader: aboutLoader,
  },
  {
    path: "/pesado",
    element: <Pesado />,
    loader: pesadoLoader,
  },
]);
