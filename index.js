import { leerArchivoComoString, escribirTextoEnArchivo } from "./src/utils/fileUtils.js";
import { transformarStringEnArrayDeNumeros,  transformarArrayDeNumerosAUnSoloString} from "./src/utils/transformUtils.js";
import { combinarDosArrays, combinarNArrays  } from "./src/apareo.js";




// rutas 
const IN_SET_A   = "./in/10NumerosOrdenadosEntre1y50(setA).in";
const IN_SET_B   = "./in/10NumerosOrdenadosEntre1y50(setB).in";
const IN_IMPARES = "./in/imparesOrdenadosEntre1y999.in";
const IN_PARES   = "./in/paresOrdenadosEntre2y1000.in";

const OUT1 = "./out/combinado.out";
const OUT2 = "./out/combinado2.out";

console.log("== TP manejo de archivos (sync) ==");

// leo los 4 archivos a memoria
const txtA = leerArchivoComoString(IN_SET_A);
const txtB = leerArchivoComoString(IN_SET_B);
const txtI = leerArchivoComoString(IN_IMPARES);
const txtP = leerArchivoComoString(IN_PARES);

// preparo los 4 arrays a partir de los archivo leidos
const arrA = transformarStringEnArrayDeNumeros(txtA, ",");
const arrB = transformarStringEnArrayDeNumeros(txtB, ",");
const arrI = transformarStringEnArrayDeNumeros(txtI, ",");
const arrP = transformarStringEnArrayDeNumeros(txtP, ",");

// mostrar A y B completos
console.log("A:", arrA);
console.log("B:", arrB);

// combino los primeros dos arrays
const ab = combinarDosArrays(arrA, arrB);
console.log("A + B:", ab);

// escribir combinado.out
const strAB = transformarArrayDeNumerosAUnSoloString(ab, ",");
escribirTextoEnArchivo(OUT1, strAB, true);
console.log("Escrito:", OUT1);

// combino los cuatro arrays
const all = combinarNArrays([arrA, arrB, arrI, arrP]);
console.log("A + B + I + P:", all);

// mostrar resumen simple del total
console.log("Total combinados (4 arrays):", all.length);
console.log("Inicio:", all.slice(0, 25).join(","));
console.log("Fin:   ", all.slice(-25).join(","));

// escribir combinado2.out
const strAll = transformarArrayDeNumerosAUnSoloString(all, ",");
escribirTextoEnArchivo(OUT2, strAll, true);
console.log("Escrito:", OUT2);

