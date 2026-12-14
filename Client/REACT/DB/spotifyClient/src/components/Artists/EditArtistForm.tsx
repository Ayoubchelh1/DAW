import type { EditArtistFormProps } from "./Types/EditArtistFormProps";

const EditArtistForm = (props: EditArtistFormProps) => {
    return (
        <>
            <h2>Editar artista</h2>
            <form>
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
            </form>
        </>
    );
};

export default EditArtistForm;
