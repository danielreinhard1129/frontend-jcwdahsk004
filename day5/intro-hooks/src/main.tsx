import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import Homepage from "./pages/Homepage";
import UseEffectPage from "./pages/UseEffectPage";
import UseMemoPage from "./pages/UseMemoPage";
import UseReducerPage from "./pages/UseReducerPage";
import UseRefPage from "./pages/UseRefPage";
import UseStatePage from "./pages/UseStatePage";
import UseCallbackPage from "./pages/UseCallbackPage";
import UseCustomHookPage from "./pages/UseCustomHookPage";
import TodoList from "./pages/TodoList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />,
  },
  {
    path: "/use-state",
    element: <UseStatePage />,
  },
  {
    path: "/use-effect",
    element: <UseEffectPage />,
  },
  {
    path: "/use-ref",
    element: <UseRefPage />,
  },
  {
    path: "/use-memo",
    element: <UseMemoPage />,
  },
  {
    path: "/use-reducer",
    element: <UseReducerPage />,
  },
  {
    path: "/use-callback",
    element: <UseCallbackPage />,
  },
  {
    path: "/use-custom-hook",
    element: <UseCustomHookPage />,
  },
  {
    path: "/todo-list",
    element: <TodoList />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
