import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPege from "./pages/ContactPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage/>,
  },
  {
    path: "about",
    element: <AboutPage/>,
  },
  {
    path: "contact",
    element: <ContactPege/>
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
