# Prova d'edició de playlist

**Descripció:** Comprovar que l'API desa a la base de dades el títol modificat d'una playlist existent.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/playlists/{id}
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "Playlist editada",
  "userId": "ID d'un usuari existent"
}
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és `1`.
- En consultar de nou `GET http://localhost:3000/playlists`, la playlist mostra el títol modificat.

**Resultat obtingut:**

- `PUT /playlists/{id}`: codi HTTP `200 OK`, cos `1`.
- `GET /playlists`: s'ha comprovat que el títol de la playlist ha canviat.

**Prova satisfactòria:** sí.
