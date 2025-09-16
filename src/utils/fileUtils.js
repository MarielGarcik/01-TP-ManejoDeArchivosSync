import fs from "fs";
import path from "path";
/**
 * lee y devuelve el contenido de un archivo como texto en 'utf-8'
 * @param {string} ruta relativa al directorio del proyecto
 * @return {string} el texto leído
 */
function leerArchivoComoString(ruta) {
      return fs.readFileSync(ruta, "utf-8");

}

/**
 * escribe el texto en el archivo de la ruta, sólo si tal archivo existe. sino, lanza error.
 * @param {string} ruta relativa al directorio del proyecto
 * @param {string} texto 
 */
function escribirTextoEnArchivo(ruta, texto, shouldCreateIfNotExists) {
  const dir = path.dirname(ruta);
  const nombre = path.basename(ruta);

  // Valido el directorio listando sus entradas (readdirSync lanza si no existe)
  let entradas;
  try {
    entradas = fs.readdirSync(dir); 
  } catch {
    throw new Error("el directorio no existe");
  }

  // Veo si el archivo ya existe buscando su nombre en el array de strings
  const archivoExiste = entradas.includes(nombre);

  // Decido que hacer según flag 
  if (!archivoExiste && shouldCreateIfNotExists === false) {
    throw new Error("el archivo no existe");
  }

   // Escribir (crea si no existía y el flag es true; si existía, sobrescribe)
  fs.writeFileSync(ruta, texto, "utf-8");
}


// exportar ambas funciones
export { leerArchivoComoString, escribirTextoEnArchivo };