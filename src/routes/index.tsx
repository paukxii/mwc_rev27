import { useEffect } from "react";
import { Outlet, createBrowserRouter, useLocation } from "react-router-dom";
import Topbar from "../components/Topbar";
import MainPage from "../pages/MainPage";
import LeadersPage, { LeadersIndex } from "../pages/LeadersPage";
import LeaderDetails from "../pages/LeaderDetails";
import MinistryPage from "../pages/MinistryPage";
import NotFoundPage from "../pages/NotFoundPage";

/** Shared chrome: fixed header on every page; each page renders its own footer. */
function RootLayout() {
  const location = useLocation();

  // New page (not a same-page hash jump) starts at the top.
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Topbar />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: (
      <>
        <Topbar />
        <NotFoundPage />
      </>
    ),
    children: [
      { index: true, element: <MainPage /> },
      {
        path: "leaders",
        element: <LeadersPage />,
        children: [
          { index: true, element: <LeadersIndex /> },
          { path: ":leaderId", element: <LeaderDetails /> },
        ],
      },
      { path: "ministries/:slug", element: <MinistryPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
