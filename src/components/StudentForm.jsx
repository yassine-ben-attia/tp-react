import { useState } from "react";

function StudentForm({
    onAjouterEtudiant,
    etudiantAModifier,
    onModifierEtudiant
}){//props
const[nom,setNom]=useState(etudiantAModifier?.nom||"");
const[prenom,setPrenom]=useState(etudiantAModifier?.prenom||"");
const[email,setEmail]=useState(etudiantAModifier?.email||"");
const[telephone,setTelephone]=useState(etudiantAModifier?.telephone||"");//dans le input de telephone on met value={telephone} onChange={(e)=>setTelephone} ce qui permet de manipuler cet etat de studentForm avec un input html(dans le return)
const[filiere,setFiliere]=useState(etudiantAModifier?.filiere||"");
const[anneeEtude,setAnneeEtude]=useState(etudiantAModifier?.anneeEtude||"");
const[groupe,setGroupe]=useState(etudiantAModifier?.groupe||"");
const[ville,setVille]=useState(etudiantAModifier?.ville||"");
const[image,setImage]=useState(etudiantAModifier?.image||"");
const[erreurs, setErreurs]=useState({});//erreurs:contient les messages d' errur //setErreur:met a jour les erreurs //{}aucune erreur au depart
//si un etudiant est selectionne ses informations sont automatiquement affichees dans le formulaire sinon les champs restent vides //?:acceder a l objet s' il existe(ni nul ni indefined)
function handleSubmit(e){
    e.preventDefault();//empeche le rechargement de la page
    const nouvelEtudiant={
        nom: nom,
        prenom: prenom,
        email: email,
        telephone: telephone,
        filiere: filiere,
        anneeEtude: anneeEtude,
        groupe: groupe,
        ville: ville,
        image: image,
    };
    if (!validerFormulaire()){
        return;
    }
    if(etudiantAModifier){
    onModifierEtudiant({
        ...etudiantAModifier,
        ...nouvelEtudiant,//En JavaScript, quand deux objets ont les mêmes cles, c'est toujours le dernier placé qui gagne (la on veut utiliser l id present dans etudiantAmodifie )
    });
    }else{
    onAjouterEtudiant(nouvelEtudiant);//utilisation de la fonction transmise comme props a partir de app
    console.log("Nouvel etudiant ajoute :",nouvelEtudiant);
    //nous avons cree un objet nouvelEtudiant qui regroupe les informations saisies dans le formulaire
    }
    // Vider tous les champs apres ajout ou modification
    setNom("");
    setPrenom("");
    setEmail("");
    setTelephone("");
    setFiliere("");
    setAnneeEtude("");
    setGroupe("");
    setVille("");
    setImage("");
    setErreurs({});
    e.target.reset(); // Vide le nom du fichier image
}
    function validerFormulaire(){
        const nouvellesErreurs={};
        if(!nom.trim()){
            nouvellesErreurs.nom="Nom est obligatoire";
        }
        if(!prenom.trim()){
            nouvellesErreurs.prenom="prenom est obligatoire";
        }
        setErreurs(nouvellesErreurs);
        return Object.keys(nouvellesErreurs).length===0;//check if the errors object is empty
    }//Object.keys():permet de recuperer les nom des proprietes ex["nom",email] ou l'erreur//length :nb des elements de tableu ex 2 

return(//e.target.value valeur de input ;e event modifier

<form onSubmit={handleSubmit} className="studentForm">

<h2>{etudiantAModifier ?"Modifier l'etudiant" :"Ajouter un etudiant"}</h2>

<div>
<label htmlFor="nom" >Nom:</label>
<input type="text" id="nom"name="nom" value={nom} onChange={(e)=>setNom(e.target.value)} required/>
{erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
</div>

<div>
<label htmlFor="prenom"  >Prenom:</label>
<input type="text" id="prenom" name="prenom" value={prenom} onChange={(e)=>setPrenom(e.target.value)} required/>
{erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
</div>

<label htmlFor="email" >email:</label>
<input type="email" id="email"  name="email" value={email} onChange={(e)=>setEmail(e.target.value)}required />

<label htmlFor="tel">Telephone:</label>
<input type="tel" id="tel" name="tel" value={telephone} onChange={(e)=>setTelephone(e.target.value)} required/>

<label htmlFor="filiere"  >Filiere</label>
<select id="filiere" name="filiere" value={filiere} onChange={(e)=>setFiliere(e.target.value)} required>
    <option value="">choisir une filiere</option>
    <option value="GLSI">GLSI</option>
    <option value="DSI">DSI</option>
    <option value="RSI">RSI</option>
</select>

<label htmlFor="anneeEtude">annee d'etude:</label>
<input type="text" id="anneeEtude" name="anneeEtude" value={anneeEtude} onChange={(e)=>setAnneeEtude(e.target.value)} required/>

<label htmlFor="groupe">Groupe:</label>
<input type="text"id="groupe" name="groupe" value={groupe} onChange={(e)=>setGroupe(e.target.value)} required />

<label htmlFor="ville">Ville:</label>
<input type="text" id="ville" name="ville" value={ville} onChange={(e)=>setVille(e.target.value)}required/>

<label htmlFor="image">Image</label>
<input type="file" id="image" accept="image/*" /*faute :value={image}*/ onChange={(e)=>{ const fichier=e.target.files[0] 
    if(fichier){setImage(URL.createObjectURL(fichier));}}}/>
<button type="submit" className="btn-submit">{etudiantAModifier ? "modifier" : "Ajouter" }</button>
</form>
);
}export default StudentForm;
//balise select permet de creer une liste deroulante 
//option utilisee avec select pour ajouter des options ou choix
//astuces pour student form:
//utiliser className au lieu de class//utiliser htmlFor au lieu de for //fermer corretement toutes les balises //associer chaque label a son champ (input)//utiliser required pour les champs obligatoires //organiser les champs dans une balise form
//(e)=> fonction flechee qui recupere l objet evenement genere par le navigateur //e.target designe l element html precis qui a declenche l'evenement (l'input)//e.target.valueextrait le texte actuel saisi dans l'input //setStudentForm():appelle la fonction de mise a jour de use state(meme fonction est un parametre lors de l utilisation de use state)
//value={nom} : represente la valeur affichee dans le champ provient de state nom // e:l'evenement setNom(valeur): met a jour le state avec valeur
//value={filiere} represente l'option selectionnee (initialisee par "" dans la declaration de const=state )
//rq le if(conditon){} doit etre au debut de la ligne
//e.target.files:contient les fichiers selectionnes  //e.target.files[0] :recupere le premier fichier //if(ficher) verifie que le const fichier contient l image selectionne //URL.createObjectURL(fichier):cree un URL temporairement permettant d' afficher l'image ,setImage():stocke cette URL dans le state
//onSubmit={handleSubmit} : quand on clique sur le buton de type submit(soumission de formulaire ) onSubmit de formulaire sera true et declanche la fonction handle submit qui cree un nouvel etudiant