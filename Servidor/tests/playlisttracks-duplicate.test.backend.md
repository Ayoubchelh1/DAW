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
  "playlistId": "7F3E38FC-5B90-4B70-800A-84632CA84976",
  "trackId": "EFF01C02-D060-4BDF-A780-61BBAF1FB007"
}
```

**Resultat esperat:**

- Codi HTTP: `409 Conflict`.
- La cançó continua apareixent una sola vegada a la playlist.

**Resultat obtingut amb Insomnia (2026-12-17):**

- El primer intent amb els identificadors `"1"` i `"3456"` ha retornat `500` perquè no són UUID vàlids.
- El segon intent amb una playlist inexistent ha retornat `404 Not Found`.
- Amb la playlist `7F3E38FC-5B90-4B70-800A-84632CA84976` i la cançó `EFF01C02-D060-4BDF-A780-61BBAF1FB007`, la petició ha retornat `409 Conflict`.
- Cos de la resposta: `{"message":"Track is already in this playlist"}`.

**Prova satisfactòria:** sí. La cançó ja era a la playlist i l'API ha rebutjat correctament el duplicat.
