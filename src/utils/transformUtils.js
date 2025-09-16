/**
 * separa el string ante cada ocurrencia del separador, y agrega al array resultado siempre que pueda
 * transformar al fragmento de string en numero.
 * @param {string} str 
 * @param {string} separador
 * @returns {number[]} array de numeros
 */
function transformarStringEnArrayDeNumeros(str, separador) {
    
  const fuente = (typeof str === "string" ? str : "");

  const resultado = fuente
    .split(separador)           // corta: "123 | 456 | 1bc" -> ["123"," 456"," 1bc"]
    .map(s => s.trim())         // limpia espacios: -> ["123","456","1bc"]
    .filter(s => s.length > 0)  // saca vacíos si los hubiera
    .map(Number)                // intenta convertir a numero real
    .filter(Number.isFinite);   // deja solo números válidos: -> [123, 456]

  return resultado;             
}

/**
 * concatena todos los numeros entre sí, intercalando un separador entre número y número.
 * @param {number[]} arr 
 * @param {string} separador 
 * @returns {string} el nuevo string
 */
function transformarArrayDeNumerosAUnSoloString(arr, separador) {
     // si arr no es un array, lo normalizo a [] para evitar errores
  const lista = Array.isArray(arr) ? arr : [];
  // .join intercalará el separador entre cada elemento (JS convierte números a string solo)
  const resultado = lista.join(separador);
  return resultado;
}


// exportar ambas funciones
export { transformarStringEnArrayDeNumeros, transformarArrayDeNumerosAUnSoloString };