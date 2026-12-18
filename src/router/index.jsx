import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import ProjetDetailPage from "../features/projects/pages/ProjetDetailPage";
import StagiaireDetailPage from "../features/stagaires/pages/StagiaireDetailPage";
import Layout from "../shared/layouts/Layout";
import ProtectedRoute from "../shared/components/ProtectedRoute";
import LoginPage from "../features/auth/pages/LoginPage";
import RolesDashboard from "../features/dashboard/pages/RolesDashboard";
import StagiairesPage from "../features/stagaires/pages/StagiairesPage";
import RoleProjets from "../features/projects/pages/RoleProjets";
import TachesPage from "../features/tasks/pages/TachesPage";
import TacheDetailPage from "../features/tasks/pages/TacheDetailPage";
import RoleTachesPage from "../features/tasks/pages/RoleTachesPage";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
          <Route
            path="/login"
            element={<LoginPage/ >}/>
      <Route element={<ProtectedRoute/>}>
          <Route element={<Layout/>}>
          <Route
            index
            element={<Navigate to="/dashboard" replace />}
          />
          <Route
            path="/dashboard"
            element={<RolesDashboard/>}/>
         <Route
         element={<ProtectedRoute
         allowedRoles={["ADMIN"]} 
         />}
         >
            <Route
            path="/stagiaires"
            element={<StagiairesPage/>}/>
       

           <Route
          path="/stagiaires/:id"
          element={<StagiaireDetailPage />}
          
        />
        
         </Route>
           <Route
            path="/taches"
            element={<RoleTachesPage/>}/>
             <Route
            path="/projets"
            element={<RoleProjets/>}/> 
              <Route
              path="/taches/:id"
              element={<TacheDetailPage />}
            />
             <Route
              path="/projets/:id"
              element={<ProjetDetailPage />}
            />
         
          
               <Route
         element={<ProtectedRoute
         allowedRoles={["ADMIN"]}
         />}
         >
        
            <Route path="/taches/ajouter" element={<TachesPage />} />
           
            
         
         </Route>
        </Route>
      </Route>
      </Routes>
    </BrowserRouter>
  );
}