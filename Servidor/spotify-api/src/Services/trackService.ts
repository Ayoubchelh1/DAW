import { Track } from "../interfaces/track/track";
import { TrackBD } from "../interfaces/track/trackBD";
import { isValidTrack } from "../validatos/track.validator";
import { CreateSuccessService } from "../interfaces/error/createSuccessService";
import { ErrorService } from "../interfaces/error/trackInvalidData";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql";
import { SelectSuccessService } from "../interfaces/error/SelectSuccessService copy";



export async function getAllTracks(): Promise<TrackBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = 'Select t.*, a.name as artist, COALESCE((Select SUM([likeTrack]) From Likes Where track_id=t.id), 0) as totalLikes from Track t inner join artist a on t.artist_id=a.id';

    const result: IResult<TrackBD> = await request.query(queryText);
    return result.recordset;
}

export async function getTrackById(idTrack: string): Promise<SelectSuccessService<TrackBD> | ErrorService> {

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = 'Select t.*, a.name as artist, COALESCE((Select SUM([likeTrack]) From Likes Where track_id=t.id), 0) as totalLikes from Track t inner join artist a on t.artist_id=a.id Where t.id = @id';
    request.input("id", sql.UniqueIdentifier, idTrack);

    const result: IResult<TrackBD> = await request.query(queryText);

    if (result.recordset.length === 0) {
        return {
            success: false,
            code: 404,
            message: "Track not found"
        }
    }
    return {
        success: true,
        code: 200,
        data: result.recordset[0]
    }

}

export async function createTrack(track: Track): Promise<CreateSuccessService | ErrorService> {

    if (!isValidTrack(track)) {
        return { success: false, code: 400, message: "invalid data" }
    }

    const title: string = track.title.trim().replace(/\s+/g, " ");
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = 'INSERT INTO TRACK(title, artist_id, duration)VALUES(@title, @artist_id, @duration)';

    request.input("title", sql.NVarChar, title);
    request.input("artist_id", sql.UniqueIdentifier, track.artist);
    request.input("duration", sql.Numeric, track.duration);


    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };

}

export async function updateTrack(idTrack: string, track: Track): Promise<UpdateSuccessService<number> | ErrorService> {


    if (!isValidTrack(track)) {
        return { success: false, code: 400, message: "invalid data" }
    }

    const title: string = track.title.trim().replace(/\s+/g, " ");


    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = 'UPDATE TRACK SET title=@title,artist_id= @artist_id,duration= @duration where track.id=@id';

    request.input("title", sql.NVarChar, title);
    request.input("artist_id", sql.UniqueIdentifier, track.artist);
    request.input("duration", sql.Numeric, track.duration);
    request.input("id", sql.UniqueIdentifier, idTrack);


    const result: IResult<number> = await request.query(queryText);

    if (result.rowsAffected[0] === 0) {
        return {
            success: false,
            code: 404,
            message: "Track not found"
        }
    }

    return { success: true, code: 200, data: result.rowsAffected[0] };


}

export async function deleteTrack(idTrack: string): Promise<DeleteSuccessService | ErrorService> {

    const pool: ConnectionPool = await getConnection();
    const transaction = new sql.Transaction(pool);
    await transaction.begin();

    try {
        const request: sql.Request = new sql.Request(transaction);
        request.input("id", sql.UniqueIdentifier, idTrack);

        await request.query("DELETE FROM History WHERE track_id = @id");
        await request.query("DELETE FROM Likes WHERE track_id = @id");
        await request.query("DELETE FROM PlaylistTracks WHERE track_id = @id");
        await request.query("DELETE FROM AlbumTracks WHERE track_id = @id");
        const result: IResult<TrackBD> = await request.query("DELETE FROM Track WHERE id = @id");

        await transaction.commit();

        if (result.rowsAffected[0] === 0) {
            return {
                success: false,
                code: 404,
                message: "Track not found"
            }
        }

        return {
            success: true,
            code: 204,
        }
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
}