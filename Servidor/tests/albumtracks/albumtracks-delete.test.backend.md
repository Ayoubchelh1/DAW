# Proves d'eliminació d'una relació àlbum-canço

## Cas correcte

```http
DELETE http://localhost:3000/albumtracks/1C1DA739-8ABA-461B-B38B-701C25A3AB59
```

**Resultat esperat:** `204 No Content`, si l'identificador existeix.

**Resultat obtingut:** `404 Not Found`
```json
{"message":"AlbumTrack not found"}
```

> La llista de relacions és buida al codi i el `POST` no retorna ni desa l'identificador. No es pot preparar una relació real per eliminar-la.

**Prova satisfactòria:** no. La petició no ha eliminat cap relació.

## Cas erroni

```http
DELETE http://localhost:3000/albumtracks/1C1DA739-8ABA-461B-0000-701C25A30000
```

**Resultat esperat:** `404 Not Found`.

**Resultat obtingut:** `404 Not Found`
```json
{"message":"AlbumTrack not found"}
```

**Prova satisfactòria:** sí.
