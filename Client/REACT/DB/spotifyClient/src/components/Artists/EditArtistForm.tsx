import type { SubmitEvent } from "react";
import type { ArtistCreate } from "../../APIManagement/Artists/Interfaces/ArtistCreate";
import type { EditArtistFormProps } from "./Types/EditArtistFormProps";

const EditArtistForm = (props: EditArtistFormProps) => {
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const dades = new FormData(event.currentTarget);

        const artist: ArtistCreate = {
            artistName: String(dades.get("artistName") ?? "").trim(),
            realName: String(dades.get("realName") ?? "").trim(),
            country: String(dades.get("country") ?? "")
        };

        props.submit(artist);
    }

    return (
        <>
            <h2>Editar artista</h2>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Nom artístic:
                        <input
                            type="text"
                            name="artistName"
                            defaultValue={props.artist.pseudonym ?? ""}
                            required
                        />
                    </label>
                </p>
                <p>
                    <label>
                        Nom real:
                        <input
                            type="text"
                            name="realName"
                            defaultValue={props.artist.name}
                            required
                        />
                    </label>
                </p>
                <p>
                    <label>
                        País:
                        <select name="country" defaultValue={props.artist.country_id} required>
                            <option value="">Tria un país</option>
                            {props.countries.map((country) => (
                                <option key={country.id} value={country.id}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                    </label>
                </p>
                <button type="submit">Desa els canvis</button>
                <button type="button" onClick={props.cancel}>Cancel·la</button>
            </form>
        </>
    );
};

export default EditArtistForm;
