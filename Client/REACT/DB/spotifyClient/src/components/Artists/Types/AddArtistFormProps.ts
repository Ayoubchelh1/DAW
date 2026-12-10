import type { ArtistCreate } from "../../../APIManagement/Artists/Interfaces/ArtistCreate";

export interface AddArtistFormProps {
    countries: { id: string; name: string }[];
    submit: (artist: ArtistCreate) => void;
}
