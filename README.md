# 📘 Gestor de Publicaciones

## 📌 Descripción
Este programa sirve para manejar publicaciones.  
Las publicaciones son mensajes que los usuarios pueden escribir.  
El sistema permite guardar, ver, cambiar o borrar publicaciones de forma sencilla.

---

## ⚙️ Funciones del Programa

### ➕ Crear publicación
- Sirve para escribir una nueva publicación.
- El mensaje se guarda en el sistema.

### 📋 Ver publicaciones
- Muestra todas las publicaciones que existen.
- Ayuda a ver los mensajes guardados.

### ✏️ Cambiar publicación
- Sirve para cambiar una publicación que ya existe.
- Se puede corregir el texto.

### 🗑️ Borrar publicación
- Sirve para eliminar una publicación.
- La publicación se borra del sistema.

### 🔍 Buscar publicación
- Ayuda a encontrar una publicación específica.
- Hace más fácil buscar mensajes.

---

## 🛣️ Rutas del Programa

### ▶️ Inicio
- Abre el programa.
- Muestra el menú principal.

### ➕ Crear
- Abre la opción para escribir una publicación.
- Guarda el mensaje.

### 📋 Ver
- Muestra todas las publicaciones.

### ✏️ Cambiar
- Permite elegir una publicación y cambiarla.

### 🗑️ Borrar
- Permite borrar una publicación.

---

## ✅ Resumen
Con este programa se puede:
- Crear publicaciones
- Ver publicaciones
- Cambiar publicaciones
- Borrar publicaciones

Todo es simple y fácil de usar.

## 📌 Funciones del Programa

## Sprint 2:


###  Crear opinión
- Sirve para agregar una nueva publicacion.

POST http://localhost:3021/gestor_opiniones/v1/publications

{
  "titulo": "Mi opinión",
  "categoria": "Educación",
  "texto": "Este es el contenido de la publicación",
  "autor": "Carlos Navarro"
}

---

###  Listar opiniones
- Muestra las publicaciones que esten guardadas.

GET http://localhost:3021/gestor_opiniones/v1/publications

---

###  Actualizar opinión
- Permite cambiar la publicación que ya esta subida pero solo el autor.

 POST http://localhost:3021/gestor_opiniones/publications/:id

{
  "autor": "Carlos Navarro",
  "titulo": "Opinión actualizada",
  "texto": "Texto actualizado"
}

---

###  Eliminar opinión
- Sirve para *borrar la publicación.

DELETE http://localhost:3021/gestor_opiniones/publications/:id

---

### Buscar opinión
- Permite buscar una publicacion por su id.


GET http://localhost:3021/gestor_opiniones/v1/publications/:id

---

## ✅ Resumen
Este programa permite:
- Crear opiniones
- Ver opiniones
- Modificar opiniones
- Eliminar opiniones

Todo esto ayuda a tener mejor control de los comentarios.

---