import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
    setAfficherFormulaire(false);
  }

  function supprimerEtudiant(emailOuId) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter(
        (etudiant) => etudiant.email !== emailOuId && etudiant.id !== emailOuId
      )
    );
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiantModifie, id: etudiantAModifier.id }
          : etudiant
      )
    );
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="etudiants-page">
      <h2>Gestion des étudiants</h2>

      <button
        className="btn-toggle"
        onClick={() => {
          setEtudiantAModifier(null);
          setAfficherFormulaire(!afficherFormulaire);
        }}
      >
        {afficherFormulaire ? "Fermer le formulaire" : "Ajouter un étudiant"}
      </button>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <input
        type="text"
        placeholder="Recherche par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="actions">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </div>
  );
}

export default Etudiants;