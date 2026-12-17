# Prova d'edició d'un artista amb un país inexistent

## Cas: enviar un UUID de país que no existeix

**Petició a Insomnia:**

```http
PUT http://localhost:3000/artists/01F256AE-2048-44C6-AA87-19BD085202AA
Content-Type: application/json
```

Cos JSON:

```json
{
  "artistName": "Berni",
  "realName": "Bernat",
  "country": "00000000-0000-0000-0000-000000000000"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `400 Bad Request`.
- El cos indica que les dades o el país no són vàlids.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `400 Bad Request`.
- Cos de la resposta: `{"message":"invalid data or country"}`.

**Prova satisfactòria:** sí.
