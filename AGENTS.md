# Project: Doman Reading Web App

## Overview

A minimal web application to help children learn to read using the Doman method. The app displays words in a timed sequence and allows selecting which words are used in each session.

## Tech Stack

* Frontend: Angular v21
* Backend: Spring Boot 4.0.5
* Architecture: REST API (stateless)
* Database: PostgreSQL (recommended) or H2 for development

## Core Features

* Timed word display (1 second + audio complete + minimum 2 second wait)
* Audio pronunciation (Web Speech API - Colombian Spanish voice)
* Word management (create, read, update, delete, select/deselect)
* Session playback with fixed repetitions

## Main Views

### 1. Session View (/session)

* Displays a button labeled "Iniciar"
* Session does NOT start automatically
* When clicking "Iniciar":

  * Fetch selected words from backend
  * Start playback

#### Playback Behavior

* White background
* Large red centered text
* One word at a time
* Each word shown for 1 second + audio plays + minimum 2 second wait
* Audio: Web Speech API with Colombian Spanish voice
* Only words with `selected = true` are used
* The full list is repeated exactly 3 times
* No user interaction during playback

#### Session End

* After completing 3 repetitions:

  * Show message: "Sesión finalizada"
  * Show button: "OK"
  * On click → stay in /session with "Iniciar" button

#### Validation

* If no words are selected:

  * Disable "Iniciar" button OR show message: "No hay palabras seleccionadas"

---

### 2. Word Management View (/words)

* Displays list of all words in two columns
* Left column: "Seleccionadas" (words with selected = true)
* Right column: "Sin seleccionar" (words with selected = false)
* Each word has a checkbox to mark as selected
* Form to add new word with checkbox to select immediately
* Features:

  * Add new word (with optional selection)
  * Edit existing word
  * Delete word
  * Select/deselect word for session

## UX Principles

* Extremely minimal interface
* No distractions during session
* High contrast (red text on white background)
* Large typography
* Smooth transitions
* Mobile-first design

## Domain Rules (Doman Method)

* Words shown quickly (1 second + audio + minimum 2 second wait)
* Repetition is essential (exactly 3 cycles)
* Content is simple and focused
* Sessions are short

## Frontend Guidelines (Angular)

* Use standalone components
* Use signals for state management
* Feature-based structure:

  * /session
  * /words
* Routing:

  * /session (default route)
  * /words
* Avoid unnecessary complexity

## Backend Guidelines (Spring Boot)

* Layered architecture:

  * Controller
  * Service
  * Repository
* Use DTOs for API communication
* Keep business logic in services
* Validate inputs

## API Design

Base path: /api/v1/

Endpoints:

* GET /words → list all words
* POST /words → create word
* PUT /words/{id} → update word (text and/or selected)
* DELETE /words/{id} → delete word
* PUT /words/{id}/select → update selected state (true/false)

## Data Model

### Word

* id
* text
* selected (boolean)

## State Management

* Selected words must be persisted in backend
* Frontend fetches words on load
* Session uses only words where `selected = true`

## Non-Goals (MVP)

* No authentication
* No images
* No user accounts
* No progress tracking
* No multiple sessions

## Code Style

* Simple and readable code
* Avoid overengineering
* Prefer clarity over abstraction

## Testing

* Basic unit tests for backend services
* Minimal or optional frontend tests

## Future Enhancements

* Images for words
* Multiple lesson sets
* User profiles
* Progress tracking
