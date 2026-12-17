# Proves d'edició d'un àlbum

## Cas correcte

Fes servir un àlbum de prova existent.

```http
PUT http://localhost:3000/albums/1
Content-Type: application/json
```

```json
{
  "name": "Àlbum modificat Insomnia",
  "artistId": "1",
  "date": "2026-12-17"
}
```

**Resultat esperat:** `200 OK`. Després consulta `GET /albums/1` per comprovar el canvi.

**Resultat obtingut:** pendent de provar a Insomnia.

## Cas erroni

Envia el mateix cos a `PUT /albums/no-existeix`.

**Resultat esperat:** `404 Not Found`.

**Resultat obtingut:** pendent de provar a Insomnia.

> El servei actual fa servir dades de mostra i el controlador no modifica la llista.
