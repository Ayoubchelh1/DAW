# Prova d'evitar cançons duplicades a una playlist

## Cas: afegir de nou una cançó que ja hi és

La cançó de prova ja consta a la playlist indicada.

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlisttracks
Content-Type: application/json
```

Cos JSON:

```json
{
  "playlistId": "F7DB70A6-6D73-4E6A-900E-A6F3D78F7932",
  "trackId": "EFF01C02-D060-4BDF-A780-61BBAF1FB007"
}
```

**Resultat esperat:**

- Codi HTTP: `409 Conflict`.
- La cançó continua apareixent una sola vegada a la playlist.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `404 Not Found`.
- Resposta: `{"message":"Playlist F7DB70A6-6D73-4E6A-900E-A6F3D78F7932 not found"}`.
- No s'ha arribat a comprovar si la cançó duplicada retorna `409`, perquè la playlist indicada no existeix a la base de dades actual.

**Prova satisfactòria:** no; cal repetir-la amb una playlist existent i una cançó que ja hi sigui.

Per trobar dades vàlides, consulta primer `GET http://localhost:3000/playlists` i després `GET http://localhost:3000/playlisttracks/playlist/{playlistId}`.
