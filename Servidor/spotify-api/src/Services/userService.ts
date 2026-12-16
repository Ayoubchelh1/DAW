import { users } from "../data/user/user";
import { User } from "../interfaces/user/user";
import { UserBD } from "../interfaces/user/userBD";
import { CreateSuccessService } from "../interfaces/error/createSuccessService";
import { ErrorService } from "../interfaces/error/trackInvalidData";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { isValidUser } from "../validatos/user.validator";
import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql";
import { SelectSuccessService } from "../interfaces/error/SelectSuccessService copy";

export async function getAllUsers(): Promise<UserBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = 'SELECT * FROM [User]';

    const result: IResult<UserBD> = await request.query(queryText);
    return result.recordset;
}

export async function getUserById(idUser: string): Promise<SelectSuccessService<UserBD> | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = 'Select * from [User] as U Where U.id = @id';
    request.input("id", sql.UniqueIdentifier, idUser);

    const result: IResult<UserBD> = await request.query(queryText);

    if (result.recordset.length === 0) {
        return {
            success: false,
            code: 404,
            message: "User not found"
        };
    }

    return {
        success: true,
        code: 200,
        data: result.recordset[0]
    };
}

export async function createUser(user: User): Promise<CreateSuccessService | ErrorService> {
    if (!isValidUser(user)) {
        return { success: false, code: 400, message: "invalid data" };
    }

    const email: string = user.email.trim();
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = "INSERT INTO [User](email, country_id) VALUES(@email, @countryId)";

    request.input("email", sql.NVarChar, email);
    request.input("countryId", sql.UniqueIdentifier, user.countryId);

    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export function updateUser(idUser: string, user: User): UpdateSuccessService<UserBD> | ErrorService {
    const userIndex: number = users.findIndex((user: UserBD) => user.id === idUser);
    if (userIndex === -1) {
        return { success: false, code: 404, message: "User not found" };
    }

    if (!isValidUser(user)) {
        return { success: false, code: 400, message: "invalid data" };
    }

    const updatedUser: UserBD = {
        id: idUser,
        email: user.email.trim(),
        countryId: user.countryId
    };

    return { success: true, code: 200, data: 1 };
}

export async function deleteUser(idUser: string): Promise<DeleteSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const transaction = new sql.Transaction(pool);
    await transaction.begin();

    try {
        const request: sql.Request = new sql.Request(transaction);
        request.input("id", sql.UniqueIdentifier, idUser);

        await request.query(
            "DELETE FROM PlaylistTracks WHERE playlist_id IN (SELECT id FROM Playlist WHERE user_id = @id)"
        );
        await request.query("DELETE FROM Playlist WHERE user_id = @id");
        await request.query("DELETE FROM History WHERE user_id = @id");
        await request.query("DELETE FROM Likes WHERE user_id = @id");
        const result: IResult<number> = await request.query("DELETE FROM [User] WHERE id = @id");

        await transaction.commit();

        if (result.rowsAffected[0] === 0) {
            return { success: false, code: 404, message: "User not found" };
        }

        return { success: true, code: 204 };
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
}
