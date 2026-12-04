import { playlistTracks } from "../data/playlistTrack/playlistTrack";
import { CreateSuccessService } from "../interfaces/error/createSuccessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { ErrorService } from "../interfaces/error/trackInvalidData";
import { PlaylistTrack } from "../interfaces/playlistTrack/playlistTrack";
import { PlaylistTrackBD } from "../interfaces/playlistTrack/playlistTrackBD";
import { TrackBD } from "../interfaces/track/trackBD";
import { isValidPlaylistTrack } from "../validatos/playlistTrack.validator";
import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql";

export function getAllPlaylistTracks(): PlaylistTrackBD[] {
    return playlistTracks;
}

export async function getTracksInPlaylist(playlistId: string): Promise<TrackBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("playlistId", sql.UniqueIdentifier, playlistId);

    const queryText: string =
        "SELECT t.id, t.title, a.name AS artist, t.duration, " +
        "(SELECT COALESCE(SUM([likeTrack]), 0) FROM Likes WHERE track_id = t.id) AS totalLikes " +
        "FROM PlaylistTracks pt " +
        "INNER JOIN Track t ON pt.track_id = t.id " +
        "INNER JOIN Artist a ON t.artist_id = a.id " +
        "WHERE pt.playlist_id = @playlistId";

    const result: IResult<TrackBD> = await request.query(queryText);
    return result.recordset;
}

export function getPlaylistTrackById(idPlaylistTrack: string): PlaylistTrackBD | undefined {
    return playlistTracks.find((playlistTrack: PlaylistTrackBD) => playlistTrack.id === idPlaylistTrack);
}

export async function createPlaylistTrack(playlistTrack: PlaylistTrack): Promise<CreateSuccessService | ErrorService> {
    if (!isValidPlaylistTrack(playlistTrack)) {
        return { success: false, code: 400, message: "invalid data" };
    }

    const playlistId: string = playlistTrack.playlistId.trim();
    const trackId: string = playlistTrack.trackId.trim();
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("playlistId", sql.UniqueIdentifier, playlistId);
    request.input("trackId", sql.UniqueIdentifier, trackId);

    const playlistResult = await request.query("SELECT id FROM Playlist WHERE id = @playlistId");
    if (playlistResult.recordset.length === 0) {
        return { success: false, code: 404, message: `Playlist ${playlistId} not found` };
    }

    const trackResult = await request.query("SELECT id FROM Track WHERE id = @trackId");
    if (trackResult.recordset.length === 0) {
        return { success: false, code: 404, message: `Track ${trackId} not found` };
    }

    const existingResult = await request.query(
        "SELECT track_id FROM PlaylistTracks WHERE playlist_id = @playlistId AND track_id = @trackId"
    );
    if (existingResult.recordset.length > 0) {
        return { success: false, code: 409, message: "Track is already in this playlist" };
    }

    await request.query(
        "INSERT INTO PlaylistTracks (playlist_id, track_id) VALUES (@playlistId, @trackId)"
    );

    return { success: true, code: 201, data: 1 };
}

export async function deletePlaylistTrack(playlistId: string, trackId: string): Promise<DeleteSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("playlistId", sql.UniqueIdentifier, playlistId);
    request.input("trackId", sql.UniqueIdentifier, trackId);

    const result: IResult<number> = await request.query(
        "DELETE FROM PlaylistTracks WHERE playlist_id = @playlistId AND track_id = @trackId"
    );

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "PlaylistTrack not found" };
    }

    return { success: true, code: 204 };
}