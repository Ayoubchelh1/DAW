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
  "playlistId": "7F3E38FC-5B90-4B70-800A-84632CA84976"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `400 Bad Request`.
- El cos indica que les dades no són vàlides.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `400 Bad Request`.
- Cos de la resposta: `{"message":"invalid data"}`.

**Prova satisfactòria:** sí.
