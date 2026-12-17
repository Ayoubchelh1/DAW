# Prova de rebutjar una relació playlist-canço inexistent

## Cas: treure una cançó que no forma part de la playlist

Fes servir un UUID vàlid que no correspongui a cap cançó.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/playlisttracks/playlist/F7DB70A6-6D73-4E6A-900E-A6F3D78F7932/track/00000000-0000-0000-0000-000000000000
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `404 Not Found`.
- El cos indica que no s'ha trobat la relació entre playlist i cançó.

**Resultat obtingut:** pendent de provar a Insomnia.

**Prova satisfactòria:** pendent.
