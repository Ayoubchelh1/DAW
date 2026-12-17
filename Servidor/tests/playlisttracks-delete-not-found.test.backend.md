# Prova de treure una cançó que no forma part d'una playlist

## Cas: treure una cançó que no forma part de la playlist

Fes servir un UUID vàlid que no correspongui a cap cançó.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/playlisttracks/playlist/7F3E38FC-5B90-4B70-800A-84632CA84976/track/00000000-0000-0000-0000-000000000000
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `404 Not Found`.
- El cos indica que no s'ha trobat la relació entre playlist i cançó.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `404 Not Found`.
- Cos de la resposta: `{"message":"PlaylistTrack not found"}`.

**Prova satisfactòria:** sí.
