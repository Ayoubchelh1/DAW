# Prova del botó per eliminar una playlist

**Descripció:** Comprovar que es pot eliminar una playlist des de la interfície i que les seves cançons continuen al catàleg.

**Passos:**

1. Obrir la pàgina de playlists.
2. Comprovar que el botó «Eliminar» apareix al costat de «Selecciona».
3. Eliminar una playlist de prova.
4. Recarregar la pàgina i comprovar que la playlist continua absent.
5. Comprovar que les cançons de la playlist continuen al catàleg.

**Resultat esperat:**

- Cada playlist té un botó «Eliminar» al costat de «Selecciona».
- La playlist desapareix després d'eliminar-la i continua absent després de recarregar.
- Les cançons de la playlist no s'eliminen del catàleg.

**Resultat obtingut:**

- S'ha comprovat el botó al costat de «Selecciona».
- La playlist ha desaparegut i continua absent després de recarregar la pàgina.
- Les cançons continuen al catàleg.

**Prova satisfactòria:** sí.

## Prova d'eliminació des de la gestió d'admin

**Passos:**

1. Obrir `/Admin` i entrar a «Gestió de llistes de reproducció».
2. Comprovar que es mostren playlists de diferents usuaris amb el correu del propietari.
3. Eliminar la playlist «Playlist de prova 1» de `provausuari@gmail.com`.
4. Comprovar que aquesta playlist desapareix i que les altres continuen a la llista.

**Resultat esperat:**

- Es mostren playlists de tots els usuaris amb el correu del propietari.
- La playlist seleccionada desapareix després d'eliminar-la.
- Les altres playlists no s'eliminen.

**Resultat obtingut:**

- S'han mostrat playlists d'usuaris diferents amb el correu del propietari.
- «Playlist de prova 1» de `provausuari@gmail.com` s'ha eliminat correctament.
- Les altres playlists continuen a la llista.

**Prova satisfactòria:** sí.
