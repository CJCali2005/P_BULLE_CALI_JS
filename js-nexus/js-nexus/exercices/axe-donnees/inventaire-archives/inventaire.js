// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 * @param {*} inventory 
 * @param {*} artifact 
 * @returns  le tableau avec nouvel element.
 */
export function addArtifact(inventory, artifact) {
  inventory.push(artifact);

  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 * @param {*} inventory 
 * @returns retourne element retiré.
 */
export function removeLastArtifact(inventory) {
  
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 * @param {*} inventory 
 * @param {*} index 
 * @param {*} artifact 
 * @returns retourne nouveau tableau.
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory.splice(index,1,artifact);

  return inventory;
}

/**
 * Recherche un artefact par son nom.
 * @param {*} inventory 
 * @param {*} name 
 * @returns retourne si il trouve dans le tableau.
 */
export function findArtifact(inventory, name) {
  return inventory.find((a) => a === name);

}

/**
 * Normalise le nom d'un artefact.
 * @param {*} name 
 * @returns retourne sans espaces et en minuscule.
 */
export function normalizeArtifactName(name) {
  let x = name.trim().toLowerCase();
  return x;
}

/**
 * Indique si un code commence par le préfixe des Archives.
 * @param {*} code 
 * @returns retourne true si commence par ARC-
 */
export function isArchiveCode(code) {
  if(code.startsWith("ARC-")) return true;
  else return false;
}
