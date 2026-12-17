# Prova d'edició d'una playlist inexistent

## Cas: editar una playlist que no existeix

**Petició a Insomnia:**

```http
PUT http://localhost:3000/playlists/00000000-0000-0000-0000-000000000000
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "Playlist editada",
  "userId": "1C1DA739-8ABA-461B-B38B-701C25A3AB59"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `404 Not Found`.
- El cos indica que no s'ha trobat la playlist.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `404 Not Found`.
- Cos de la resposta: `{"message":"Playlist not found"}`.

**Prova satisfactòria:** sí.
