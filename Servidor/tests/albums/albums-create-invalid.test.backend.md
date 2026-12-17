# Prova d'error en crear un àlbum sense nom

```http
POST http://localhost:3000/albums
Content-Type: application/json
```

```json
{
  "name": "",
  "artistId": "1",
  "date": "2026-12-17"
}
```

**Resultat esperat:** `400 Bad Request`.

**Resultat obtingut:** pendent de provar a Insomnia.
