import { playlists } from "../data/playlist/playlist";
import { users } from "../data/user/user";
import { CreateSuccessService } from "../interfaces/error/createSuccessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { ErrorService } from "../interfaces/error/trackInvalidData";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { Playlist } from "../interfaces/playlist/playlist";
import { PlaylistBD } from "../interfaces/playlist/playlistBD";
import { UserBD } from "../interfaces/user/userBD";
import { isValidPlaylist } from "../validatos/playlist.validator";
import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql";

export async function getAllPlaylists(): Promise<(PlaylistBD & { userEmail: string })[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string =
        "SELECT p.id, p.title, p.user_id AS userId, u.email AS userEmail " +
        "FROM Playlist p INNER JOIN [User] u ON p.user_id = u.id";

    const result: IResult<PlaylistBD & { userEmail: string }> = await request.query(queryText);
    return result.recordset;
}

export function getPlaylistById(idPlaylist: string): PlaylistBD | undefined {
    return playlists.find((playlist: PlaylistBD) => playlist.id === idPlaylist);
}

export async function createPlaylist(playlist: Playlist): Promise<CreateSuccessService | ErrorService> {
    if (!isValidPlaylist(playlist)) {
        return { success: false, code: 400, message: "invalid data" };
    }

    const userId: string = playlist.userId.trim();
    const title: string = playlist.title.trim().replace(/\s+/g, " ");
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("userId", sql.UniqueIdentifier, userId);
    request.input("title", sql.NVarChar(200), title);

    const userResult = await request.query("SELECT id FROM [User] WHERE id = @userId");
    if (userResult.recordset.length === 0) {
        return { success: false, code: 404, message: `User ${userId} not found` };
    }

    const result: IResult<number> = await request.query(
        "INSERT INTO Playlist (title, user_id) VALUES (@title, @userId)"
    );

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function updatePlaylist(idPlaylist: string, playlist: Playlist): Promise<UpdateSuccessService<number> | ErrorService> {
    if (!isValidPlaylist(playlist)) {
        return { success: false, code: 400, message: "invalid data" };
    }

    const userId: string = playlist.userId.trim();
    const title: string = playlist.title.trim().replace(/\s+/g, " ");
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, idPlaylist);
    request.input("userId", sql.UniqueIdentifier, userId);
    request.input("title", sql.NVarChar(200), title);

    const userResult = await request.query("SELECT id FROM [User] WHERE id = @userId");
    if (userResult.recordset.length === 0) {
        return { success: false, code: 404, message: `User ${userId} not found` };
    }

    const result: IResult<number> = await request.query(
        "UPDATE Playlist SET title = @title, user_id = @userId WHERE id = @id"
    );
    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "Playlist not found" };
    }

    return { success: true, code: 200, data: result.rowsAffected[0] };
}

export async function deletePlaylist(idPlaylist: string): Promise<DeleteSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const transaction = new sql.Transaction(pool);
    await transaction.begin();

    try {
        const request: sql.Request = new sql.Request(transaction);
        request.input("id", sql.UniqueIdentifier, idPlaylist);

        await request.query("DELETE FROM PlaylistTracks WHERE playlist_id = @id");
        const result: IResult<number> = await request.query("DELETE FROM Playlist WHERE id = @id");

        await transaction.commit();

        if (result.rowsAffected[0] === 0) {
            return { success: false, code: 404, message: "Playlist not found" };
        }

        return { success: true, code: 204 };
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
}