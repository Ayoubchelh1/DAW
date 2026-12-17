# Proves de creació d'un artista

## Cas correcte

Copia un país existent de `GET http://localhost:3000/countries`:

```http
POST http://localhost:3000/artists
Content-Type: application/json
```

```json
{
  "artistName": "Artista de prova Insomnia",
  "realName": "Nom de prova",
  "country": "EDC62D55-FFAB-47CE-BFAD-8C58CB81314D"
}
```

**Resultat esperat:** `201 Created`. Després consulta `GET /artists` i comprova si s'ha desat.

**Resultat obtingut:** pendent de provar a Insomnia.

## Cas erroni

```http
POST http://localhost:3000/artists
Content-Type: application/json
```

```json
{
  "artistName": "",
  "realName": "Nom de prova",
  "country": "EDC62D55-FFAB-47CE-BFAD-8C58CB81314D"
}
```

**Resultat esperat:** `400 Bad Request`.

**Resultat obtingut:** pendent de provar a Insomnia.
