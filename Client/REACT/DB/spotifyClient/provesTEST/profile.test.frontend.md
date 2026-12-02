# Proves de la pàgina de perfil

## Cas 1: mostrar l'historial i les llistes de l'usuari

**Descripció:** Comprovar que el perfil mostra les cançons escoltades i les playlists de l'usuari de la base de dades.

**Passos:**

1. Engegar l'API amb `npm run dev`.
2. Engegar el client amb `npm run dev`.
3. Obrir `http://localhost:5173/Profile`.

**Resultat esperat:**

- Es mostren els apartats «Historial» i «Llistes de reproducció».
- L'historial mostra les cançons escoltades per l'usuari.
- Les playlists mostrades són de l'usuari.

**Resultat obtingut:**

- S'han mostrat 31 registres a l'historial.
- S'han mostrat 3 playlists.

**Prova satisfactòria:** sí.
