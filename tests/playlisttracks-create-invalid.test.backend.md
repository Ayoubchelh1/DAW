# Prova de rebutjar dades incompletes en afegir una cançó

## Cas: falta l'identificador de la cançó

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlisttracks
Content-Type: application/json
```

Cos JSON:

```json
{
  "playlistId": "F7DB70A6-6D73-4E6A-900E-A6F3D78F7932"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `400 Bad Request`.
- El cos indica que les dades no són vàlides.

**Resultat obtingut:** pendent de provar a Insomnia.

**Prova satisfactòria:** pendent.
