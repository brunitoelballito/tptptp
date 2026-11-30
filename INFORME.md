# Proyecto integrador: GymTrack

## Objetivo
GymTrack es una aplicación web para organizar una rutina de gimnasio. Permite registrar ejercicios, indicar el grupo muscular, las series, las repeticiones y el día de entrenamiento. También permite marcar qué ejercicios ya se realizaron.

## Funcionalidades
- Agregar ejercicios con sus datos.
- Marcar ejercicios como completados o pendientes.
- Editar y eliminar ejercicios.
- Buscar por nombre y filtrar por estado.
- Mostrar el total de ejercicios, los completados y los pendientes.
- Guardar los datos con localStorage para que no se pierdan al cerrar o actualizar la página.

## Programación Orientada a Objetos
Se hicieron dos clases:
- **Ejercicio:** representa una actividad. Tiene nombre, grupo muscular, series, repeticiones, día, nota y estado. Usa getters y setters.
- **GestorRutina:** administra la lista. Tiene métodos para agregar, buscar, editar, eliminar, cambiar el estado, guardar y cargar.

Las clases trabajan juntas porque GestorRutina administra objetos de tipo Ejercicio. La información se guarda en localStorage usando JSON.

## Archivos
- `index.html`: estructura.
- `style.css`: diseño y adaptación a celulares.
- `app.js`: lógica y clases.
