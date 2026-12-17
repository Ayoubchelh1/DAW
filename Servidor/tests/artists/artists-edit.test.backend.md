# Prova d'edició d'artista

**Descripció:** Comprovar que l'API actualitza un artista existent i el país associat a la base de dades.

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
  "country": "EDC62D55-FFAB-47CE-BFAD-8C58CB81314D"
}
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és `1`, que indica una fila actualitzada.

**Resultat obtingut:**

- `PUT /artists/{id}`: codi HTTP `200 OK`.
- El preview de la resposta mostra `1`.

**Prova satisfactòria:** sí.
