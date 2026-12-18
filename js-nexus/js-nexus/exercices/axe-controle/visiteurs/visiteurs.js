// @ts-check

export const UNIVERSITIES = [
  "Académie Babbage",
  "Institut Lovelace",
  "Université Hopper",
  "École Dijkstra",
  "Collège Von Neumann",
];

export const MASTER_REQUIRED = ["Institut Lovelace", "École Dijkstra"];

/**
 * Indique si une université est connue.
 * @param {*} university 
 * @returns 
 */
export function isKnownUniversity(university) {
  let x = 0 ;
  for (let i = 0; i < UNIVERSITIES.length; i++) {
   
   if(UNIVERSITIES[i] === university){
     x++;
   }
   
  }
  return x == 1;
}

/**
 * Convertit un titre en niveau numérique.
 * @param {*} title 
 */
export function titleLevel(title) {
  
  switch(title){

    case "Bachelor": return 1;
    case "Master" : return 2;
    default: return 0;
  }


}

/**
 * Indique si une université exige un Master.
 * @param {*} university 
 */
export function requiresMaster(university) {
  let x = 0;
  for (let i = 0; i < MASTER_REQUIRED.length; i++) {
   
   if(MASTER_REQUIRED[i] === university){
     x++;
   }
   
  }
  return x == 1;
}

/**
 * Indique si un visiteur est considéré comme fiable.
 * @param {*} university 
 * @param {*} title 
 */
export function isTrusted(university, title) {



  let x = 0 ;
  for (let i = 0; i < UNIVERSITIES.length; i++) {
   
    const isUniverstieReconnue = UNIVERSITIES[i] === university
    const isTitle =  title == "Master" || title == "Bachelor" 
    const isMaster = title == "Master"
    const isunisversiteDemandeMaster = MASTER_REQUIRED[i] == university

    let x = 0 ;
    for (let i = 0; i < UNIVERSITIES.length; i++) {
    
      if(UNIVERSITIES[i] === university){
        x++;
      }
    
    }

    let y = 0;
    for (let i = 0; i < MASTER_REQUIRED.length; i++) {
    
    if(MASTER_REQUIRED[i] === university){
      y++;
    }
    
    } 

    if (x == 1 && isTitle && y == 0 || isMaster && y == 1 )
    {
      return true;
    
    }
    else return false;
  }  
  
}

/**
 * Construit le message d'accueil selon l'université et le titre.
 * @param {*} university 
 * @param {*} title 
 */
export function welcomeMessage(university, title) {
  
let x = 0 ;
  for (let i = 0; i < UNIVERSITIES.length; i++) {
   
    const isUniverstieReconnue = UNIVERSITIES[i] === university
    const isTitle =  title == "Master" || title == "Bachelor" 
    const isMaster = title == "Master"
    const isunisversiteDemandeMaster = MASTER_REQUIRED[i] == university

    let x = 0 ;
    for (let i = 0; i < UNIVERSITIES.length; i++) {
    
      if(UNIVERSITIES[i] === university){
        x++;
      }
    
    }

    let y = 0;
    for (let i = 0; i < MASTER_REQUIRED.length; i++) {
    
    if(MASTER_REQUIRED[i] === university){
      y++;
    }
    
    } 

    if (x == 1 && isTitle && y == 0 || isMaster && y == 1 )
    {
      return "Bienvenue dans la Citadelle";
    
    }
    
    else if(x == 0) return "Université inconnue";
    else if(!isTitle) return "Titre inconnu";
    else if( !isMaster && y == 1) return "Master requis";
  }  
}

/**
 * Vérifie que tous les visiteurs sont fiables.
 * @param {*} universities 
 * @param {*} titles 
 */
export function allTrusted(universities, titles) {
  
  for (let z = 0; z <= universities.length - 1; z++){
    return isTrusted(universities[z], titles[z]);
  } 
}
