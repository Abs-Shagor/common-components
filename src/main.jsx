import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Root from './Components/Root';
import { ToastContainer } from 'react-toastify';
import AuthProvider from './Providers/AuthProvider';
import UserProvider from './Providers/UserProvider';
import DataProvider from './Providers/DataProvider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Players from './Components/Players';
import Add from './Components/Add';
import Update from './Components/Update';
import Login from './Components/Login';
import Signup from './Components/SignUp';
import SignupVerificationPage from './Components/SignUpVerificationPage';
import CurrentUser from './Components/CurrentUser';
import PlayerDetails from './Components/PlayerDetails';
import UpdateCurrentUser from './Components/UpdateCurrentUser';
import ForgotPasswordPage1 from './Components/ForgotPasswordPage1';
import ForgotPasswordPage2 from './Components/ForgotPasswordPage2';
const queryClient = new QueryClient();

const API_URL = import.meta.env.VITE_API_URL;

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Players></Players>
      },
      {
        path: '/players',
        element: <Players></Players>
      },
      {
        path: '/add',
        element: <Add></Add>
      },
      {
        path: '/update/:id',
        element: <Update></Update>,
        loader: ({ params }) => fetch(`${API_URL}/players/${params.id}`)
      },
      {
        path: '/details/:id',
        element: <PlayerDetails></PlayerDetails>,
        loader: ({ params }) => fetch(`${API_URL}/players/${params.id}`)
      },
      {
        path: '/currentUser',
        element: <CurrentUser></CurrentUser>
      },
      {
        path: 'updateUser',
        element: <UpdateCurrentUser></UpdateCurrentUser>
      },
      {
        path: '/login',
        element: <Login></Login>
      },
      {
        path: 'signup',
        element: <Signup></Signup>
      },
      {
        path: '/signupVerificationPage',
        element: <SignupVerificationPage></SignupVerificationPage>
      },
      {
        path: 'forgotPasswordPage1',
        element: <ForgotPasswordPage1></ForgotPasswordPage1>
      },
      {
        path: 'forgotPasswordPage2',
        element: <ForgotPasswordPage2></ForgotPasswordPage2>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <UserProvider>
          <DataProvider>
            <RouterProvider router={router} />
          </DataProvider>
        </UserProvider>
      </AuthProvider>
    </QueryClientProvider>
    <ToastContainer />
  </StrictMode>
);
