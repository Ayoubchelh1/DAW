# Proves de creació d'una relació àlbum-canço

## Cas correcte

Amb les dades de mostra actuals, fes servir l'àlbum `1` i la cançó `3456`:

```http
POST http://localhost:3000/albumtracks
Content-Type: application/json
```

```json
{
  "albumId": "1",
  "trackId": "3456"
}
```

**Resultat esperat:** `201 Created`.

**Resultat obtingut:** pendent de provar a Insomnia.

> El controlador actual no desa la relació ni retorna el seu identificador.

## Cas erroni

```http
POST http://localhost:3000/albumtracks
Content-Type: application/json
```

```json
{
  "albumId": "1"
}
```

**Resultat esperat:** `400 Bad Request`.

**Resultat obtingut:** pendent de provar a Insomnia.
