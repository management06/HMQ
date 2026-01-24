import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/SignIn";
import Subscribe from "./pages/Subscribe";
import Dashboard from "./pages/Dashboard";
import Staff from "./pages/Staff";
import NotFound from "./pages/NotFound";

import RequireAuth from "./guards/RequireAuth";
import RequireOwner from "./guards/RequireOwner";
import RequireSubscription from "./guards/RequireSubscription";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/subscribe",
    element: (
      <RequireAuth>
        <RequireOwner>
          <Subscribe />
        </RequireOwner>
      </RequireAuth>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <RequireAuth>
        <RequireOwner>
          <RequireSubscription>
            <Dashboard />
          </RequireSubscription>
        </RequireOwner>
      </RequireAuth>
    ),
  },
  {
    path: "/staff",
    element: (
      <RequireAuth>
        <RequireOwner>
          <RequireSubscription>
            <Staff />
          </RequireSubscription>
        </RequireOwner>
      </RequireAuth>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
