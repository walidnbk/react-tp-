import { useState } from "react";

function EmployeeCard({ nom, poste, dept, photo }) {

  const [isRemote , setIsRemote] = useState(false)
    
  return (
    <div className="card employee-card">
      <img src={photo} alt={nom} className="card-img" />
      <div className="card-info">
        <h3>{nom}</h3>
        <p className="poste">{poste}</p>
        <span className="badge">{dept}</span>
        <div className="status-container">

            <span className={`status-badge ${isRemote ? 'remote' : 'office'}`}>
                {isRemote ? '🏠 En Télétravail' : '🏢 Au Bureau'}
            </span>
            <button 
            className="btn-status"
            onClick={() => setIsRemote(!isRemote)}>
                Changer Statut
            </button>
        </div>
      </div>
    </div>
  )
}

export default EmployeeCard;