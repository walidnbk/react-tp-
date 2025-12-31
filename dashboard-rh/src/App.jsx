import './App.css'
import Header from './components/Header'; 
import EmployeeCard from './components/EmployeeCard';
import { useState, useEffect } from 'react';

function App(){
  
  const appTitle = "Gestion des Employes"; 
  const curDate = new Date().toLocaleDateString("fr-FR")
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    const timer = setTimeout(()=>{
      const mkData = [
            { id: 1, name: "Alice Dupont", role: "Dev Frontend", dept: "Tech" },
            { id: 2, name: "Karim Ben", role: "Product Owner", dept: "Produit" },
            { id: 3, name: "Sophie Martin", role: "Designer UX", dept: "Design" },
            { id: 4, name: "Yassine Idrissi", role: "Dev Backend", dept: "Tech" }
        ];
        setEmployees(mkData)
        setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  },[])
  const filteredEmployees = employees.filter((employee) => {
    return employee.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           employee.dept.toLowerCase().includes(searchTerm.toLowerCase());
  });
  return (
    <>
    <Header />
      <main>
        <h1>Bienvenue sur : {appTitle}</h1>
        <p>Date du jour : {curDate}</p>
        <div className="search-bar-container">
            <input 
                type="text" 
                placeholder="Rechercher un employé..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <div className="employee-list">
            
            
            {isLoading ? (
                
                <div className="loading-message">
                     Chargement des profils...
                </div>
            ) : (
                
                filteredEmployees.map((employee) => (
                  <EmployeeCard 
                    key={employee.id}
                    nom={employee.name}
                    poste={employee.role}
                    dept={employee.dept}
                    photo={`https://randomuser.me/api/portraits/thumb/men/${employee.id}.jpg`} 
                  />
                ))
            )}
             

        </div>
      </main>

    </>
  )
}
export default App