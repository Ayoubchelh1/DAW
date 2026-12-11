import { Response, Request } from "express";
import { createArtist, deleteArtist, getAllArtists, getArtistById, updateArtist } from "../Services/artistService";
import { ArtistBD } from "../interfaces/artist/artistBD";
import { artists } from "../data/artist/artist";
import { ArtistInvalidData } from "../interfaces/error/artistInvalidData";
import { CreateSuccessService } from "../interfaces/error/createSuccessService";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";

export async function getAllArtistController(_req: Request, res: Response): Promise<Response> {
    return res.status(200).json(await getAllArtists());
}

export function getArtistsByIdController(req: Request, res: Response): Response {
    const idArtist: string = req.params.id as string;
    const artist: ArtistBD | undefined = getArtistById(idArtist);
    if (!artist) {
        return res.status(404).json({ message: `Artist ${idArtist} not found` });
    }
    return res.status(200).json(artist);
}

export async function postArtistsController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ArtistInvalidData = await createArtist(req.body);
    if (!result.success) {
        const errorResult = result as ArtistInvalidData;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }

    const createResult = result as CreateSuccessService;
    //artists.push(createResult.data);
    return res.status(createResult.code).json(createResult);
}

export async function putArtistsController(req: Request, res: Response): Promise<Response> {
    const idArtist: string = req.params.id as string;

    const result: UpdateSuccessService<ArtistBD> | ArtistInvalidData = await updateArtist(idArtist, req.body);
    if (!result.success) {
        const errorResult = result as ArtistInvalidData;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }

    const updateResult = result as UpdateSuccessService<ArtistBD>;
    //artists[updateResult.index] = updateResult.data;
    return res.status(updateResult.code).json(updateResult.data);
}

export function deleteArtistsController(req: Request, res: Response): Response {
    const result: DeleteSuccessService | ArtistInvalidData = deleteArtist(req.params.id as string);

    if (!result.success) {
        const errorResult = result as ArtistInvalidData;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }

    //const index: number = (result as DeleteSuccessService).index;
    //artists.splice(index, 1);

    return res.status(result.code).json({ result });
}