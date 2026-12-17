# Proves de consulta d'un artista

## Cas correcte

1. Envia `GET http://localhost:3000/artists`; s'espera `200 OK` i una llista.
2. Consulta l'artista existent de la prova d'edició:

```http
GET http://localhost:3000/artists/01F256AE-2048-44C6-AA87-19BD085202AA
```

S'espera `200 OK`.

**Resultat obtingut:** pendent de provar a Insomnia.

> La llista consulta SQL, però la cerca per identificador fa servir dades de mostra. Comprova el resultat real.

## Cas erroni

```http
GET http://localhost:3000/artists/00000000-0000-0000-0000-000000000000
```

**Resultat esperat:** `404 Not Found`.

**Resultat obtingut:** pendent de provar a Insomnia.
