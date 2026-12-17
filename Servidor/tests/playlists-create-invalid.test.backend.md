# Prova de rebutjar dades incompletes en crear una playlist

## Cas: títol buit

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlists
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "",
  "userId": "1C1DA739-8ABA-461B-B38B-701C25A3AB59"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `400 Bad Request`.
- El cos indica que les dades no són vàlides.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `400 Bad Request`.
- Cos de la resposta: `{"message":"invalid data"}`.

**Prova satisfactòria:** sí.
