# Patitas Motor

Motor de gestión para una veterinaria. Atiende turnos con prioridad para urgencias, guarda el historial clínico de cada mascota, permite deshacer y rehacer errores de registro y consulta un catálogo jerárquico de servicios con precios de paquete.

## Estructuras implementadas y su uso en Patitas

| Estructura | Archivo | Uso en Patitas |
|---|---|---|
| Nodo | src/estructuras/Nodo.js | Unidad básica de las demás estructuras. |
| ListaEnlazada | src/estructuras/ListaEnlazada.js | Historial de atenciones de cada mascota y hijos de cada nodo del catálogo. |
| Cola | src/estructuras/Cola.js | Turnos en espera: una cola de urgencias y una general (FIFO). |
| Pila | src/estructuras/Pila.js | Acciones para deshacer y rehacer (LIFO). |
| RegistroClinico | src/dominio/RegistroClinico.js | Mapa de mascota a su lista de atenciones. |
| Editor | src/dominio/Editor.js | Agregar y eliminar atenciones con deshacer y rehacer. |
| Recepcion | src/dominio/Recepcion.js | Registra llegadas y llama al siguiente turno, urgencias primero. |
| Catalogo | src/dominio/Catalogo.js | Árbol de servicios: ruta, precio y precio de paquete con descuento. |

## Cómo ejecutar

Requiere Node.js. Desde la raíz del proyecto:

```
node demo.js
node pruebas/todo.js
```

demo.js muestra cinco secciones: catálogo de servicios, simulación de la mañana con urgencias, corrección con deshacer y rehacer, historiales finales y búsqueda de un servicio con su ruta y precio de paquete.

pruebas/todo.js verifica un caso normal y uno borde por estructura e imprime OK o FALLA.

Otros scripts: node src/Reporte.js (reporte clínico), node pruebas/simulacion.js (simulación con error de recepción y reporte de atención).

## Estructura del proyecto

```
demo.js
src/
  estructuras/   Nodo, ListaEnlazada, Cola, Pila
  dominio/       RegistroClinico, Recepcion, Editor, Catalogo
  datos.js       atenciones, turnos y servicios de ejemplo
  Reporte.js
pruebas/         todo.js y pruebas individuales
bitacora.md
```

## Complejidad

n es la cantidad de elementos y h el número de nodos del catálogo.

| Estructura | Operación | Complejidad |
|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) |
| ListaEnlazada | buscar, recorrer, eliminar, insertarEn, eliminarEn | O(n) |
| Cola | encolar, desencolar, verFrente, tamanio | O(1) |
| Pila | apilar, desapilar, verTope, estaVacia | O(1) |
| RegistroClinico | registrarAtencion, obtenerHistorial | O(1) |
| Editor | agregar | O(1) |
| Editor | eliminar, deshacer, rehacer | O(n) |
| Recepcion | registrarLlegada, atenderSiguiente | O(1) |
| Catalogo | buscar, consultar, precio | O(h) |
