# Prova d'afegir una cançó a una playlist

**Descripció:** Comprovar que l'API desa una cançó a la playlist indicada.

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

Fes servir una playlist existent i una cançó que encara no hi sigui.

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- El cos de la resposta és `1`.

**Resultat obtingut:**

- 1

**Prova satisfactòria:** si.