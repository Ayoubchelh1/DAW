# Prova d'historial d'un usuari sense registres

## Cas: consultar un usuari que no té historial

Fes servir un identificador UUID vàlid que no correspongui a cap usuari.

**Petició a Insomnia:**

```http
GET http://localhost:3000/history/user/00000000-0000-0000-0000-000000000000
```

**Resultat esperat segons el codi actual:**

- Codi HTTP: `200 OK`.
- El cos és una llista buida: `[]`.

**Resultat obtingut amb Insomnia (2026-12-17):**

- Codi HTTP: `200 OK`.
- Cos de la resposta: `[]`.

**Prova satisfactòria:** sí.
