import SignIn from './Login';
import { BrowserRouter, Routes, Route, createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import ProtectedRoute from '../modules/auth/ProtectedRoute';
import { AuthProvider } from '../modules/auth/AuthContext';
import Dashboard from '../components/dashboard/Dashboard';
import { DashboardProvider } from '../components/dashboard/DashboardContext';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import HelpRoundedIcon from '@mui/icons-material/HelpRounded';

const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute><Outlet /></ProtectedRoute>,
    children: [
      {
        path: "",
        element: (
          <DashboardProvider currentKey='' items={[]}>
            <Dashboard />
          </DashboardProvider>
        )
      },
      {
        path: "dashboard/auth",
        element: (
          <DashboardProvider currentKey='auth' items={[
            { key: "home", path: "/dashboard/auth", name: 'Home', icon: <HomeRoundedIcon /> },
            { key: "analytics", path: "/dashboard/auth/analytics", name: 'Analytics', icon: <AnalyticsRoundedIcon /> },
          ]} >
            <Dashboard />
            <Outlet />
          </DashboardProvider>
        ),
        children: [
          { path: "", handle: { menuKey: "home" } },
          { path: "analytics", element: <Outlet />,
            handle: { menuKey: "analytics" }, children: [
            { "path": "hello", element: <div>Hello !</div> },
            { "path": "hi", element: <div>Hi !</div> },
          ] }
        ]
      }
    ]
  }, {
    path    : "/login",
    element : <SignIn />
  }
])

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;