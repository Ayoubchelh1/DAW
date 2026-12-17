# Prova d'eliminació de playlist

**Descripció:** Comprovar que l'API elimina una playlist de la base de dades sense eliminar les cançons del catàleg.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/playlists/CF7C5DB0-0D90-43A1-8962-5DB6ACFA987C
```

**Resultat esperat:**

- Codi HTTP: `204 No Content`.
- En consultar de nou `GET http://localhost:3000/playlists`, la playlist ja no hi apareix.
- Les cançons de la playlist continuen al catàleg general (`GET /tracks/:id`).

**Resultat obtingut:**

- `DELETE /playlists/CF7C5DB0-0D90-43A1-8962-5DB6ACFA987C`: codi HTTP `204 No Content`.
- `GET /playlists`: la playlist ja no hi apareix.
- `GET /tracks/F3FE14F6-7F6A-4CB0-9F66-43101660293C`: la cançó «Prova» continua al catàleg.

**Prova satisfactòria:** sí.
