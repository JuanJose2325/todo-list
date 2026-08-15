// Prompt copied by the clipboard button of the json view. It's what you paste
// into a chat with an AI so it answers with a json this app can import.

export const promptTemplate = `Convierte lo que te pego más abajo en una lista de tareas en formato JSON para mi aplicación de pendientes.

Devuélveme SOLO el JSON, sin explicaciones antes ni después y sin bloque de código.

Formato exacto:

{
  "todo": [
    {
      "task": "Tarea con subtareas",
      "subtasks": [
        "Subtarea pendiente",
        { "task": "Subtarea ya terminada", "done": true }
      ]
    },
    "Tarea suelta, sin subtareas"
  ],
  "doing": [],
  "done": []
}

Reglas:
- "todo" es lo que está por hacer, "doing" lo que está en curso y "done" lo que ya está terminado. Incluye las tres claves aunque alguna quede vacía.
- Cada tarea puede ser un texto suelto o un objeto con "task" y "subtasks".
- Cada subtarea puede ser un texto o un objeto con "task" y "done" (true o false). "done" solo sirve para dejarla tachada.
- Solo hay un nivel de subtareas: una subtarea no puede tener subtareas dentro.
- Títulos cortos y claros, sin numerarlos y sin repetir el mismo texto en la tarea y en su primera subtarea.

Esto es lo que quiero convertir:

`
