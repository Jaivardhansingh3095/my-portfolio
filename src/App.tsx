import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./components/AppLayout";
import Home from "./pages/Home/Home";
import KeyTyppStudy from "./pages/KeyTypp Case Study/KeyTyppStudy";
import BKCaseStudy from "./pages/Burger Killa Case Study/BKCaseStudy";

const router = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/work/burgerkilla",
        Component: BKCaseStudy,
      },
      {
        path: "/work/keyTypp",
        Component: KeyTyppStudy,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
