import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import GiftBoxLab from "../pages/giftbox-lab/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/giftbox-lab",
    element: <GiftBoxLab />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
