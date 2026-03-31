import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Benefits } from "./pages/Benefits";
import { Progress } from "./pages/Progress";
import { Community } from "./pages/Community";
import { Notifications } from "./pages/Notifications";
import { VisitAssistant } from "./pages/VisitAssistant";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "benefits", Component: Benefits },
      { path: "visit", Component: VisitAssistant },
      { path: "visit-assistant", Component: VisitAssistant },
      { path: "progress", Component: Progress },
      { path: "community", Component: Community },
      { path: "notifications", Component: Notifications },
    ],
  },
]);