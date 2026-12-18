import Nodo from "./Nodo.js";


class listaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);
    if (!this.cabeza) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);
    if (!this.cabeza) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const datos = [];
    let actual = this.cabeza;
    while (actual) {
      datos.push(actual.dato);
      actual = actual.siguiente;
    }
    return datos;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;
        if (actual === this.cola) this.cola = nuevoNodo;
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  indiceDe(condicion) {
    let actual = this.cabeza;
    let indice = 0;
    while (actual) {
      if (condicion(actual.dato)) return indice;
      actual = actual.siguiente;
      indice++;
    }
    return -1;
  }

  insertarEn(indice, dato) {
    if (indice < 0 || indice > this.tamanio) return false;
    if (indice === 0) {
      this.agregarAlInicio(dato);
      return true;
    }
    if (indice === this.tamanio) {
      this.agregarAlFinal(dato);
      return true;
    }
    let anterior = this.cabeza;
    for (let i = 0; i < indice - 1; i++) anterior = anterior.siguiente;
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = anterior.siguiente;
    anterior.siguiente = nuevoNodo;
    this.tamanio++;
    return true;
  }

  eliminarEn(indice) {
    if (indice < 0 || indice >= this.tamanio) return null;
    let nodo;
    if (indice === 0) {
      nodo = this.cabeza;
      this.cabeza = nodo.siguiente;
      if (!this.cabeza) this.cola = null;
    } else {
      let anterior = this.cabeza;
      for (let i = 0; i < indice - 1; i++) anterior = anterior.siguiente;
      nodo = anterior.siguiente;
      anterior.siguiente = nodo.siguiente;
      if (nodo === this.cola) this.cola = anterior;
    }
    this.tamanio--;
    return nodo.dato;
  }

  tamanioRecursivo() {
    return this._contarNodos(this.cabeza);
  }

  _contarNodos(nodo) {
    if (!nodo) return 0;
    return 1 + this._contarNodos(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this._sumarCostos(this.cabeza);
  }

  _sumarCostos(nodo) {
    if (!nodo) return 0;
    return nodo.dato.costo + this._sumarCostos(nodo.siguiente);
  }

  buscarRecursivo(condicion) {
    return this._buscarDesde(this.cabeza, condicion);
  }

  _buscarDesde(nodo, condicion) {
    if (!nodo) return null;
    if (condicion(nodo.dato)) return nodo.dato;
    return this._buscarDesde(nodo.siguiente, condicion);
  }

  imprimirAlReves() {
    this._imprimirDesde(this.cabeza);
  }

  _imprimirDesde(nodo) {
    if (!nodo) return;
    this._imprimirDesde(nodo.siguiente);
    console.log(nodo.dato);
  }
}

export default listaEnlazada;
