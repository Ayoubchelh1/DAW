# Prova de consulta d'una playlist inexistent

## Cas: consultar una playlist que no existeix

**Petició a Insomnia:**

```http
GET http://localhost:3000/playlists/00000000-0000-0000-0000-000000000000
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `404 Not Found`.
- El cos indica que no s'ha trobat la playlist.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `404 Not Found`.
- Cos de la resposta: `{"message":"Playlist 00000000-0000-0000-0000-000000000000 not found"}`.

**Prova satisfactòria:** sí.
