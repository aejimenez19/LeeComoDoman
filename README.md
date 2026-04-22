# 🧠 Doman Reading App

Aplicación web minimalista para apoyar el aprendizaje de lectura en niños utilizando el método Doman.
Muestra palabras en secuencia rápida y permite seleccionar las palabras que forman parte de cada sesión de aprendizaje.

---

## 🚀 Tecnologías

### Frontend

* Angular 21
* TypeScript
* RxJS
* Web Speech API (síntesis de voz)

### Backend

* Spring Boot 4.0.5
* Java
* Spring Web
* Spring Data JPA

### Base de datos

* PostgreSQL (recomendado)
* H2 (modo desarrollo)

---

## 📌 Características principales

* 📖 Visualización de palabras en pantalla completa
* 🔁 Repetición automática de sesiones (3 ciclos)
* 🎯 Selección de palabras para cada sesión
* 🔊 Lectura en voz alta de palabras
* ⚡ Transiciones rápidas (2 segundos por palabra)
* 🧩 Interfaz minimalista sin distracciones

---

## 🖥️ Pantallas de la aplicación

### 1. Sesión de lectura (`/session`)

* Botón **"Iniciar"**
* Reproduce palabras seleccionadas
* Muestra una palabra a la vez
* Repetición automática 3 veces
* Finaliza con mensaje:

  * "Sesión finalizada"
  * Botón "OK" para volver

---

### 2. Gestión de palabras (`/words`)

* Lista de palabras disponibles
* Agregar nuevas palabras
* Eliminar palabras
* Selección mediante checkbox
* Persistencia en backend

---

## 🔊 Método Doman implementado

* Palabras mostradas de forma rápida (2s)
* Alta repetición (3 ciclos)
* Estímulo visual simple (texto grande rojo sobre fondo blanco)
* Estímulo auditivo opcional (voz del navegador)

---

## 🧱 Arquitectura

### Frontend (Angular)

* Componentes por feature:

  * `/session`
  * `/words`
* Estado simple en servicios
* Comunicación vía HTTP

### Backend (Spring Boot)

* Arquitectura en capas:

  * Controller
  * Service
  * Repository
* API REST

---

## 🔌 API Endpoints

Base URL:

```
/api/v1
```

### Words

* `GET /words` → Obtener todas las palabras
* `POST /words` → Crear palabra
* `DELETE /words/{id}` → Eliminar palabra
* `PUT /words/{id}/select` → Seleccionar/deseleccionar palabra

---

## 🧾 Modelo de datos

### Word

```json
{
  "id": 1,
  "text": "perro",
  "selected": true
}
```

---

## ▶️ Ejecución del proyecto

### Backend

```bash
./mvnw spring-boot:run
```

### Frontend

```bash
npm install
ng serve
```

---

## ⚙️ Variables de entorno (Backend)

Ejemplo:

```
DB_URL=jdbc:postgresql://localhost:5432/doman
DB_USER=postgres
DB_PASS=1234
```

---

## 🎯 Objetivo del proyecto

Crear una herramienta simple, rápida y efectiva para reforzar el reconocimiento de palabras en niños mediante repetición visual y auditiva.

---

## 🚧 Estado del proyecto

* [x] Diseño base
* [x] Flujo de sesión
* [x] Selección de palabras
* [ ] Mejora de UX
* [ ] Optimización de voz
* [ ] Deploy

---

## 📈 Futuras mejoras

* Audio con voces neuronales
* Múltiples lecciones por usuario
* Estadísticas de aprendizaje
* Modo offline
* App móvil

---

## 👨‍💻 Autor

Proyecto educativo personal.
