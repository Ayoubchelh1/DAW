# Prova d'edició d'un artista inexistent

## Cas: editar un artista que no existeix

**Petició a Insomnia:**

```http
PUT http://localhost:3000/artists/00000000-0000-0000-0000-000000000000
Content-Type: application/json
```

Cos JSON:

```json
{
  "artistName": "Berni",
  "realName": "Bernat",
  "country": "EDC62D55-FFAB-47CE-BFAD-8C58CB81314D"
}
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `404 Not Found`.
- El cos indica que no s'ha trobat l'artista.

**Resultat obtingut:** pendent de provar a Insomnia.

**Prova satisfactòria:** pendent.
