class Nodo {
  constructor(llave) {
    this.llave = llave;
    this.izquierdo = null;
    this.derecho = null;
  }
}

class ArbolBinarioBusqueda {
  constructor() {
    this.raiz = null;
  }

  // ==========================================
  // RETO 1: Insertar una llave en el árbol
  // ==========================================
  insertar(llave) {
    // TODO: Implementar la inserción (recursiva o iterativa)
  }

  // ==========================================
  // RETO 2: Buscar una llave en el árbol
  // Retorna true si existe, false si no.
  // ==========================================
  buscar(llave) {
    // TODO: Implementar la búsqueda
    return false;
  }

  // ==========================================
  // RETO 3: Eliminar una llave del árbol
  // ¡El caso más complejo! Recuerda manejar:
  // - Nodo hoja
  // - Nodo con un hijo
  // - Nodo con dos hijos (buscar sucesor o predecesor)
  // ==========================================
  eliminar(llave) {
    // TODO: Implementar la eliminación
  }

  // ==========================================
  // Métodos de ayuda (Ya implementados)
  // ==========================================
  obtenerInorden() {
    const resultado = [];
    this._inordenRecursivo(this.raiz, resultado);
    return resultado;
  }

  _inordenRecursivo(nodo, resultado) {
    if (nodo !== null) {
      this._inordenRecursivo(nodo.izquierdo, resultado);
      resultado.push(nodo.llave);
      this._inordenRecursivo(nodo.derecho, resultado);
    }
  }
}

module.exports = { Nodo, ArbolBinarioBusqueda };