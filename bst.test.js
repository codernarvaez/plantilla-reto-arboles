const { ArbolBinarioBusqueda } = require('./bst');

describe('Retos de Árbol Binario de Búsqueda (BST)', () => {
  
  test('1. Árbol inicialmente vacío', () => {
    const arbol = new ArbolBinarioBusqueda();
    expect(arbol.raiz).toBeNull();
    expect(arbol.obtenerInorden()).toEqual([]);
  });

  test('2. Insertar elementos y verificar estructura', () => {
    const arbol = new ArbolBinarioBusqueda();
    arbol.insertar(50);
    arbol.insertar(30);
    arbol.insertar(70);
    arbol.insertar(20);
    arbol.insertar(40);

    // El recorrido inorden de un BST siempre devuelve los elementos ordenados de menor a mayor
    expect(arbol.obtenerInorden()).toEqual([20, 30, 40, 50, 70]);
    
    // Verificación explícita de punteros/referencias
    expect(arbol.raiz.llave).toBe(50);
    expect(arbol.raiz.izquierdo.llave).toBe(30);
    expect(arbol.raiz.derecho.llave).toBe(70);
  });

  test('3. Buscar elementos existentes y no existentes', () => {
    const arbol = new ArbolBinarioBusqueda();
    [15, 10, 20, 8, 12].forEach(el => arbol.insertar(el));

    expect(arbol.buscar(10)).toBe(true);
    expect(arbol.buscar(20)).toBe(true);
    expect(arbol.buscar(8)).toBe(true);
    
    expect(arbol.buscar(100)).toBe(false);
    expect(arbol.buscar(5)).toBe(false);
  });

  test('4. Eliminar un nodo hoja (sin hijos)', () => {
    const arbol = new ArbolBinarioBusqueda();
    [50, 30, 70].forEach(el => arbol.insertar(el));
    
    arbol.eliminar(70);
    expect(arbol.obtenerInorden()).toEqual([30, 50]);
    expect(arbol.raiz.derecho).toBeNull();
  });

  test('5. Eliminar un nodo con un solo hijo', () => {
    const arbol = new ArbolBinarioBusqueda();
    [50, 30, 70, 20].forEach(el => arbol.insertar(el)); // 30 tiene solo al hijo 20
    
    arbol.eliminar(30);
    expect(arbol.obtenerInorden()).toEqual([20, 50, 70]);
    expect(arbol.raiz.izquierdo.llave).toBe(20);
  });

  test('6. Eliminar un nodo con dos hijos (La Raíz)', () => {
    const arbol = new ArbolBinarioBusqueda();
    [50, 30, 70, 20, 40, 60, 80].forEach(el => arbol.insertar(el));
    
    arbol.eliminar(50); // Eliminar la raíz con dos subárboles completos
    expect(arbol.obtenerInorden()).toEqual([20, 30, 40, 60, 70, 80]);
    // La nueva raíz debería ser el sucesor (60) o el predecesor (40) dependiendo de la implementación habitual
    expect([40, 60]).toContain(arbol.raiz.llave);
  });
});