# Prova d'historial global

## Cas: consultar l'historial global

**Petició a Insomnia:**

```http
GET http://localhost:3000/history
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos és una llista de registres amb els camps `id`, `user`, `track` i `date`.

**Resultat obtingut amb Insomnia (2026-12-16):**

- Codi HTTP: `200 OK`.
- La resposta conté registres amb els camps esperats.

**Prova satisfactòria:** sí.
