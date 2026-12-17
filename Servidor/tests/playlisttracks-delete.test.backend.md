# Prova de treure una cançó d'una playlist amb Insomnia

**Descripció:** Comprovar que una cançó es treu d'una playlist sense eliminar-la del catàleg.

**Playlist de prova:** `664C6B5C-4D4E-43AA-AF4B-6525528BD742`

**Cançó de prova:** `03EA9265-FC21-41AC-A1DA-2F78F3EBEE43`

## Passos

1. Consultar les cançons de la playlist:

   ```http
   GET http://localhost:3000/playlisttracks/playlist/664C6B5C-4D4E-43AA-AF4B-6525528BD742
   ```

2. Treure la cançó de la playlist:

   ```http
   DELETE http://localhost:3000/playlisttracks/playlist/664C6B5C-4D4E-43AA-AF4B-6525528BD742/track/03EA9265-FC21-41AC-A1DA-2F78F3EBEE43
   ```

3. Tornar a consultar les cançons de la playlist i comprovar que la cançó ja no hi apareix.
4. Consultar `GET http://localhost:3000/tracks/03EA9265-FC21-41AC-A1DA-2F78F3EBEE43` i comprovar que continua al catàleg.

## Resultat esperat

- El `DELETE` retorna `204 No Content`.
- La cançó ja no apareix a la playlist.
- La cançó continua existint al catàleg.

## Resultat obtingut

- El `DELETE` ha retornat `204 No Content`.
- La cançó ja no apareix a la playlist.
- La cançó continua existint al catàleg.

**Prova satisfactòria:** sí.
