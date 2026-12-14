import type { GETArtist } from "../../../APIManagement/Artists/Interfaces/Artists";
import type { ArtistCreate } from "../../../APIManagement/Artists/Interfaces/ArtistCreate";

export interface EditArtistFormProps {
    artist: GETArtist;
    countries: { id: string; name: string }[];
    submit: (artist: ArtistCreate) => void;
    cancel: () => void;
}
