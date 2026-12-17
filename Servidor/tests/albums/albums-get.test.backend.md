# Proves de consulta d'àlbums

## Cas correcte

Base: `http://localhost:3000`

1. Envia `GET /albums`; s'espera `200 OK` i una llista.
2. Amb l'identificador d'un àlbum de prova, envia `GET /albums/ID`; s'espera `200 OK`.

**Resultat obtingut:** pendent de provar a Insomnia.

> Les dades actuals són de mostra en memòria.

## Cas erroni

```http
GET http://localhost:3000/albums/no-existeix
```

**Resultat esperat:** `404 Not Found`.

**Resultat obtingut:** pendent de provar a Insomnia.
