# Prova de consulta de playlists

**Descripció:** Comprovar que l'API retorna les playlists que hi ha a la base de dades.

**Petició:**

```http
GET http://localhost:3000/playlists
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos és una llista de playlists.
- Cada playlist conté `id`, `title`, `userId` i `userEmail`.

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- La resposta conté playlists d'Ayoub i de l'usuari de prova.
- Cada playlist inclou el correu del propietari.
- Exemples de la resposta:

```json
[
  {
    "id": "F99A67DC-8170-4AFF-BFA5-5662087A3D99",
    "title": "prova",
    "userId": "1C1DA739-8ABA-461B-B38B-701C25A3AB59",
    "userEmail": "ayoubchelh@gmail.com"
  },
  {
    "id": "CF7C5DB0-0D90-43A1-8962-5DB6ACFA987C",
    "title": "Playlist de prova 2",
    "userId": "82B42038-E418-40D1-A9FE-66791D6E374F",
    "userEmail": "provausuari@gmail.com"
  },
  {
    "id": "7F3E38FC-5B90-4B70-800A-84632CA84976",
    "title": "Playlist de prova 1",
    "userId": "82B42038-E418-40D1-A9FE-66791D6E374F",
    "userEmail": "provausuari@gmail.com"
  }
]
```

**Prova satisfactòria:** sí.

**Repetició amb Insomnia (2026-12-16):** `GET /playlists` ha retornat `200 OK` i una llista de playlists amb les dades dels propietaris.
