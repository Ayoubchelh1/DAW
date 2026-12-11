import { artists } from "../data/artist/artist";
import { Artist } from "../interfaces/artist/artist";
import { ArtistBD } from "../interfaces/artist/artistBD";
import { CreateSuccessService } from "../interfaces/error/createSuccessService";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { ArtistInvalidData } from "../interfaces/error/artistInvalidData";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { isValidArtist } from "../validatos/artist.validator";
import { ConnectionPool, IResult } from "mssql";
import sql from "mssql";
import { getConnection } from "../config/database";
import { TrackBD } from "../interfaces/track/trackBD";

export async function getAllArtists(): Promise<ArtistBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = "select * from Artist";

    const result: IResult<ArtistBD[]> = await request.query(queryText);
    console.log("artistes:", result);
    return result.recordset;

}

export function getArtistById(idArtist: string): ArtistBD | undefined {
    return artists.find((artist: ArtistBD) => artist.id === idArtist);
}

export async function createArtist(artist: Artist): Promise<CreateSuccessService | ArtistInvalidData> {
    if (
        !artist
        || typeof artist.artistName !== "string"
        || typeof artist.realName !== "string"
        || typeof artist.country !== "string"
        || !isValidArtist(artist)
    ) {
        return { success: false, code: 400, message: "invalid data or country" };
    }

    const artistName: string = artist.artistName.trim().replace(/\s+/g, " ");
    const realName: string = artist.realName.trim().replace(/\s+/g, " ");
    const countryId: string = artist.country.trim();
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("countryIdText", sql.NVarChar(36), countryId);

    const countryResult: IResult<{ id: string }> = await request.query(
        "SELECT id FROM Country WHERE CONVERT(nvarchar(36), id) = @countryIdText"
    );
    if (countryResult.recordset.length === 0) {
        return { success: false, code: 400, message: "invalid data or country" };
    }

    request.input("name", sql.NVarChar(150), realName);
    request.input("pseudonym", sql.NVarChar(150), artistName);
    request.input("countryId", sql.UniqueIdentifier, countryResult.recordset[0].id);
    const result: IResult<number> = await request.query(
        "INSERT INTO Artist (name, pseudonym, country_id) VALUES (@name, @pseudonym, @countryId)"
    );

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function updateArtist(idArtist: string, artist: Artist): Promise<UpdateSuccessService<ArtistBD> | ArtistInvalidData> {
    if (
        !artist
        || typeof idArtist !== "string"
        || typeof artist.artistName !== "string"
        || typeof artist.realName !== "string"
        || typeof artist.country !== "string"
        || !isValidArtist(artist)
    ) {
        return { success: false, code: 400, message: "invalid data or country" };
    }

    const countryId: string = artist.country.trim();
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("countryIdText", sql.NVarChar(36), countryId);

    const countryResult: IResult<{ id: string }> = await request.query(
        "SELECT id FROM Country WHERE CONVERT(nvarchar(36), id) = @countryIdText"
    );
    if (countryResult.recordset.length === 0) {
        return { success: false, code: 400, message: "invalid data or country" };
    }

    const artistName: string = artist.artistName.trim().replace(/\s+/g, " ");
    const realName: string = artist.realName.trim().replace(/\s+/g, " ");

    request.input("artistId", sql.NVarChar(36), idArtist);
    request.input("name", sql.NVarChar(150), realName);
    request.input("pseudonym", sql.NVarChar(150), artistName);
    request.input("countryId", sql.UniqueIdentifier, countryResult.recordset[0].id);

    const result: IResult<number> = await request.query(
        "UPDATE Artist SET name = @name, pseudonym = @pseudonym, country_id = @countryId WHERE CONVERT(nvarchar(36), id) = @artistId"
    );
    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "Artist not found" };
    }

    return { success: true, code: 200, data: 1 };
}

export function deleteArtist(idArtist: string): DeleteSuccessService | ArtistInvalidData {
    const artistIndex: number = artists.findIndex((artist: ArtistBD) => artist.id === idArtist);

    if (artistIndex === -1) {
        return { success: false, code: 404, message: "Artist not found" };
    }

    return { success: true, code: 204 };
}