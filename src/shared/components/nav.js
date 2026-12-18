import { FiGrid,FiFolder, FiUsers, FiCheckCircle, FiFileText } from "react-icons/fi"


const Navigation=[
    {
        label: "Tableau de bord",
        path:'/dashboard',
        icon:FiGrid,
        roles:["ADMIN","STAGIAIRE"]
    },
    {
        label:"Stagiaires",
        path:'/stagiaires',
        icon: FiUsers,
        roles:["ADMIN"]
    },

    {
        label:"Projets",
        path:"/projets",
        icon: FiFolder,
        roles:["ADMIN","STAGIAIRE"]
    },
  
    {
        label:"Tâches",
        path:"/taches",
        icon: FiCheckCircle,
        roles:["ADMIN","STAGIAIRE"]
    },
   
]
export default Navigation