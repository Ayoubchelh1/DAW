# Proves de l'endpoint de les playlists

## Cas 1: consultar les playlists desades

**Descripció:** Comprovar que l'API retorna les playlists que hi ha a la base de dades.

**Comanda:**

```powershell
curl.exe -i --url http://localhost:3000/playlists
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos és una llista de playlists.
- Cada playlist conté `id`, `title` i `userId`.

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- La resposta conté tres playlists i totes pertanyen a l'usuari de prova.
- Cos de la resposta:

```json
[
  {
    "id": "664C6B5C-4D4E-43AA-AF4B-6525528BD742",
    "title": "Playlist 2",
    "userId": "1C1DA739-8ABA-461B-B38B-701C25A3AB59"
  },
  {
    "id": "F7DB70A6-6D73-4E6A-900E-A6F3D78F7932",
    "title": "Playlist 1",
    "userId": "1C1DA739-8ABA-461B-B38B-701C25A3AB59"
  },
  {
    "id": "6D1D04A2-6C54-40C3-84F6-DB16D558E821",
    "title": "playlist 1",
    "userId": "1C1DA739-8ABA-461B-B38B-701C25A3AB59"
  }
]
```

**Prova satisfactòria:** sí.
