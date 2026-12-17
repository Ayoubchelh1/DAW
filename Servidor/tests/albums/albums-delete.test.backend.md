# Prova correcta d'eliminació d'un àlbum

Fes servir només un àlbum de prova que es pugui perdre.

```http
DELETE http://localhost:3000/albums/1
```

**Resultat esperat:** `204 No Content`; després `GET /albums/1` hauria de donar `404`.

**Resultat obtingut:** pendent de provar a Insomnia.

> El controlador actual no elimina l'àlbum de la llista en memòria.
