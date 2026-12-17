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

**Resultat obtingut anteriorment:** s'havia documentat un `409` i la cançó ja existent.

**Repetició actual amb Insomnia:** pendent.

**Prova satisfactòria:** pendent de repetir.
