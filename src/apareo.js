/**
 * toma dos arrays de números ordenados y en forma eficiente los combina en uno solo, aún ordenado
 * @param {number[]} arrA un array de números ordenados
 * @param {number[]} arrB otro array de números ordenados
 * @returns {number[]} un nuevo array de números ordenados
 */
function combinarDosArrays(arrA, arrB) {
 // Normalizo entradas: si no me pasan arrays, uso [] para no romper.
  const a = Array.isArray(arrA) ? arrA : [];
  const b = Array.isArray(arrB) ? arrB : [];
  const out = []; 
  const visto = new Set();  // Set para recordar qué valores ya agregué (evita duplicados)
  let i = 0, j = 0;

  // Mientras queden elementos en AMBOS arrays
  while (i < a.length && j < b.length) {
    const x = a[i], y = b[j];
    let next;

    // Elegimos SIEMPRE el menor de x e y (apareo/merge)
    if (x < y) { next = x; i++;} 
    else if (y < x) { next = y; j++; } 
    else { next = x; i++; j++; } // lo tomo UNA sola vez

    // Inserto sólo si todavía no lo agregué 
    if (!visto.has(next)) {
      visto.add(next); // marco como visto
      out.push(next);  // lo sumo al resultado
    }
  }

  // Si quedaron "restos" en A (B se agotó), los arrastro en orden
  while (i < a.length) {
    const v = a[i++];                  
    if (!visto.has(v)) {               
      visto.add(v);
      out.push(v);
    }
  }

  // Si quedaron "restos" en B (A se agotó)
  while (j < b.length) {
    const v = b[j++];                  
    if (!visto.has(v)) {              
      visto.add(v);
      out.push(v);
    }
  }

  return out;
}

/**
 * toma un array de muchos arrays de números ordenados y los combina en uno solo, aún ordenado
 * @param {number[][]} arrs el array de arrays de números que quiero combinar
 * @returns {nuber[]} el nuevo array de números ordenados
 */
function combinarNArrays(arrs) {
    if (!Array.isArray(arrs) || arrs.length === 0) return [];
  // Vamos combinando de a dos: (((arr1 - arr2) - arr3) - arr4) etc.
  return arrs.reduce((acc, cur) => combinarDosArrays(acc, cur), []);
}


// exportar ambas funciones
export { combinarDosArrays, combinarNArrays };