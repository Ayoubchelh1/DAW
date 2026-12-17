# Prova de rebutjar una playlist amb un usuari inexistent

## Cas: crear la playlist amb un UUID d'usuari que no existeix

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlists
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "Prova d'error",
  "userId": "00000000-0000-0000-0000-000000000000"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `404 Not Found`.
- El cos indica que no s'ha trobat l'usuari.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `404 Not Found`.
- Cos de la resposta: `{"message":"User 00000000-0000-0000-0000-000000000000 not found"}`.

**Prova satisfactòria:** sí.
