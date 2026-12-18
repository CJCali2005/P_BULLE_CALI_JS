// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 * @param {*} message 
 */
export function createSignal(message) {
  
  let mypromise = new Promise((resolve, reject) => {
    resolve(message);
  })
  
  return mypromise;
}

/**
 * Retourne une valeur après un délai.
 * @param {*} value 
 * @param {*} delay 
 * @returns 
 */
export function delayValue(value, delay) {
  let mypromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve(value), delay)
  })

  return mypromise;
}

/**
 * Vérifie un code temporel.
 * @param {*} code 
 * @returns retourne si le code est accepté ou pas .
 */
export function checkTemporalCode(code) {
  let mypromise = new Promise((resolve, reject) => {
    if(code === "NYX"){
      resolve("Code accepté");
    }
    else{
      reject(new Error("Code refusé"));
    }
  })

  return mypromise;
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 * @param {*} message 
 * @returns 
 */
export function prepareMessage(message) {

  return createSignal(message).then((value) => `Signal : ${value}`);
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 * @param {*} code 
 * @returns  retourne si le code est valide ou pas.
 */
export function safeTemporalCode(code) {
  
 
 return checkTemporalCode(code).then((value) => "Code accepté").catch((value) => "Code refusé");
  
}
