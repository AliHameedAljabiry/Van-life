import './App.css'
import Layout from './Components/Layout';
import Home from './Pages/Home';
import About from './Pages/About';
import LogIn from './Authentication/LogIn';
import CreateAcount from './Authentication/CreateAccount';
import { action as createAccountAction } from './Authentication/CreateAccount.action';
import { action as logInAction } from './Authentication/LogIn.action';
import { logInloader } from './Authentication/LogInLoader';
import AuthProvider from './Authentication/AuthProvider';
import { signOutAction } from './Authentication/SinOutAction';
import UpdateProfile from './Authentication/UpdateProfile';
import { updateProfileaction } from './Authentication/UpdateProfileAction';
import Vans from './Pages/Vans/Vans';
import { vansLoader } from './Pages/Vans/VansLoader';
import VanDetail from './Pages/Vans/VanDetail';
import { vanDetailLoader } from './Pages/Vans/VanDetailLoader';
import HostLayout from './Components/HostLayout';
import { hostDashboardLoader } from './Pages/Host/HostDashboardLoader';
import HostDashboard from './Pages/Host/HostDashboard';
import HostIncome from './Pages/Host/HostIncomes';
import RequireAuth from './Authentication/Utility';
import HostVans from './Pages/Host/HostVans';
import { hostVansLoader } from './Pages/Host/HostVansLoader';
import HostReviews from './Pages/Host/HostReviews';
import HostVanDetail from './Pages/Host/HostVanDetail/HostVanDetail';
import { hostVanDetailLoader } from './Pages/Host/HostVanDetail/HostVanDetailLoader';
import HostVanDetailsPhotos from './Pages/Host/HostVanDetail/HostVanDetailPhotos';
import HostVanDetailsInfo from './Pages/Host/HostVanDetail/HostVanDetailInfo';
import HostVanDetailsPricing from './Pages/Host/HostVanDetail/HostVanDeatilPricing';


import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route
   } from "react-router-dom";

 
   const router = createBrowserRouter(
    createRoutesFromElements(
        <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="logIn" element={<LogIn />} loader={logInloader} action={logInAction} />
            <Route path="signOut" element={null} action={signOutAction} />
            <Route path="createAcount" element={<CreateAcount />} action={createAccountAction} />
            <Route path="user" element={<UpdateProfile />} action={updateProfileaction} />

            <Route path="vans" element={<Vans />} loader={vansLoader} />
            <Route path="vans/:id" element={<VanDetail />} loader={vanDetailLoader} />

            <Route path="host" element={<HostLayout />}>
                <Route
                    index
                    element={
                        <RequireAuth>
                            <HostDashboard />
                        </RequireAuth>
                    }
                    loader={hostDashboardLoader}
                />

                <Route
                    path="income"
                    element={
                        <RequireAuth>
                            <HostIncome />
                        </RequireAuth>
                    }
                />

                <Route
                    path="reviews"
                    element={
                      <RequireAuth>
                            <HostReviews />
                        </RequireAuth>
                    }
                />

                <Route
                    path="hostVans"
                    element={
                        <RequireAuth>
                            <HostVans />
                        </RequireAuth>
                    }
                    loader={hostVansLoader}
                />

                <Route
                    path="hostVans/:id"
                    element={
                        <RequireAuth>
                            <HostVanDetail />
                        </RequireAuth>
                    }
                    loader={hostVanDetailLoader}
                    >
                      
                    <Route 
                        index 
                        element={
                            <RequireAuth>
                              <HostVanDetailsInfo />
                            </RequireAuth>

                        } 
                    />

                    <Route 
                        path="pricing" 
                        element={
                          <RequireAuth>
                            <HostVanDetailsPricing />
                          </RequireAuth>
                        }
                      />

                    <Route 
                        path="photos" 
                        element={
                            <RequireAuth>
                              <HostVanDetailsPhotos />
                            </RequireAuth>
                        } 
                      />

                    </Route>
            </Route>
        </Route>
    )
);

function App() {
  return (
    <div className='App'>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </div>
  )
}

export default App;

