import type { SubmitEvent } from "react";
import type { ArtistCreate } from "../../APIManagement/Artists/Interfaces/ArtistCreate";
import type { AddArtistFormProps } from "./Types/AddArtistFormProps";

const AddArtistForm = (props: AddArtistFormProps) => {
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
            <h2>Afegir artista</h2>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Nom artístic:
                        <input type="text" name="artistName" required />
                    </label>
                </p>
                <p>
                    <label>
                        Nom real:
                        <input type="text" name="realName" required />
                    </label>
                </p>
                <p>
                    <label>
                        País:
                        <select name="country" required>
                            <option value="">Tria un país</option>
                            {props.countries.map((country) => (
                                <option key={country.id} value={country.id}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                    </label>
                </p>
                <button type="submit">Afegeix artista</button>
            </form>
        </>
    );
};

export default AddArtistForm;
