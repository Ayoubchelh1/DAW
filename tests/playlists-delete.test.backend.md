# Prova d'eliminació de playlist

**Descripció:** Comprovar que l'API elimina una playlist de la base de dades sense eliminar les cançons del catàleg.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/playlists/03B37459-5188-409A-83C1-03C0EB912AA3
```

**Resultat esperat:**

- Codi HTTP: `204 No Content`.
- En consultar de nou `GET http://localhost:3000/playlists`, la playlist ja no hi apareix.
- Si la playlist tenia cançons, aquestes continuen al catàleg general (`GET /tracks`).

**Resultat obtingut:**

- `DELETE /playlists/03B37459-5188-409A-83C1-03C0EB912AA3: codi HTTP `204 No Content`.
- `GET /playlists`: la playlist ja no hi apareix.
- No s'ha comprovat si les cançons de la playlist continuen al catàleg.

**Prova satisfactòria:** sí, per a l'eliminació de la playlist; la conservació de les cançons no s'ha verificat.
