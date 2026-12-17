# Prova correcta de creació d'un àlbum

```http
POST http://localhost:3000/albums
Content-Type: application/json
```

```json
{
  "name": "Àlbum de prova Insomnia",
  "artistId": "1",
  "date": "2026-12-17"
}
```

**Resultat esperat:** `201 Created`. Després consulta `GET /albums` per comprovar si s'ha desat.

**Resultat obtingut:** pendent de provar a Insomnia.

> El servei actual fa servir dades de mostra i el controlador no desa l'àlbum a la llista.
