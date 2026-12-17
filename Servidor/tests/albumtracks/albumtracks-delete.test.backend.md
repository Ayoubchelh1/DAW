# Proves d'eliminació d'una relació àlbum-canço

## Cas correcte

```http
DELETE http://localhost:3000/albumtracks/ID_DE_RELACIO
```

**Resultat esperat:** `204 No Content`, si l'identificador existeix.

**Resultat obtingut:** bloquejat.

> La llista de relacions és buida al codi i el `POST` no retorna ni desa l'identificador. No es pot preparar una relació real per eliminar-la.

## Cas erroni

```http
DELETE http://localhost:3000/albumtracks/no-existeix
```

**Resultat esperat:** `404 Not Found`.

**Resultat obtingut:** pendent de provar a Insomnia.
