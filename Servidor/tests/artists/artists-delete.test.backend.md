# Proves d'eliminació d'un artista

## Cas correcte

Primer crea un artista de prova i copia'n l'identificador de `GET /artists`.

```http
DELETE http://localhost:3000/artists/ID_DE_L_ARTISTA_DE_PROVA
```

**Resultat esperat:** `204 No Content`; després l'artista hauria de desaparèixer de `GET /artists`.

**Resultat obtingut:** pendent de provar a Insomnia.

> L'eliminació actual busca dades de mostra en memòria, mentre que la llista consulta SQL.

## Cas erroni

```http
DELETE http://localhost:3000/artists/00000000-0000-0000-0000-000000000000
```

**Resultat esperat:** `404 Not Found`.

**Resultat obtingut:** pendent de provar a Insomnia.
