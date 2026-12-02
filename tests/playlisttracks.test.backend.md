# Proves de l'endpoint de les cançons de les playlists

## Cas 1: afegir una cançó amb Insomnia

**Descripció:** Comprovar que l'API desa una cançó a la playlist indicada.

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlisttracks
Content-Type: application/json
```

Cos JSON:

```json
{
  "playlistId": "F7DB70A6-6D73-4E6A-900E-A6F3D78F7932",
  "trackId": "EFF01C02-D060-4BDF-A780-61BBAF1FB007"
}
```

Fes servir una playlist existent i una cançó que encara no hi sigui.

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- El cos de la resposta és `1`.

**Resultat obtingut:**

- 1

**Prova satisfactòria:** si.

## Cas 2: evitar afegir la mateixa cançó dues vegades

**Descripció:** Comprovar que una cançó no es pot afegir dues vegades a la mateixa playlist.

**Passos a Insomnia:**

1. Envia de nou el mateix `POST` del cas anterior amb els mateixos identificadors.
2. Consulta les cançons de la playlist:

```http
GET http://localhost:3000/playlistTracks/playlist/F7DB70A6-6D73-4E6A-900E-A6F3D78F7932
```

**Resultat esperat:**

- El `POST` retorna el codi HTTP `409 Conflict`.
- La resposta del `GET` conté la cançó una sola vegada.

**Resultat obtingut:**

- 409 ja hi es aquesta canço correcta
  

**Prova satisfactòria:** si.


consulta de la playlist
```
[
	{
		"id": "03EA9265-FC21-41AC-A1DA-2F78F3EBEE43",
		"title": "Berni",
		"artist": "U2",
		"duration": 80,
		"totalLikes": 0
	},
	{
		"id": "F3FE14F6-7F6A-4CB0-9F66-43101660293C",
		"title": "Prova",
		"artist": "U2",
		"duration": 25,
		"totalLikes": 0
	},
	{
		"id": "EFF01C02-D060-4BDF-A780-61BBAF1FB007",
		"title": "Test",
		"artist": "Bernat",
		"duration": 2,
		"totalLikes": 0
	},
	{
		"id": "103FA470-ACAD-4324-9847-B46B871BD6EF",
		"title": "Sunday bloody sunday",
		"artist": "U2",
		"duration": 526,
		"totalLikes": 1
	},
	{
		"id": "3859A475-21AE-4C86-A880-B6E2E044ED9D",
		"title": "Isac",
		"artist": "U2",
		"duration": 80,
		"totalLikes": 0
	}
]
````