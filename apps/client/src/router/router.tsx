import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import FormFillPage from "../pages/FormFillPage";
import FormBuilderPage from "../pages/FormBuilderPage";
import FormResponsesPage from "../pages/FormResponsesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path: "/forms/new",
    element: <FormBuilderPage />
  },
  {
    path: "/forms/:id/fill",
    element: <FormFillPage />
  },
  {
    path: "/forms/:id/responses",
    element: <FormResponsesPage />
  }
]);