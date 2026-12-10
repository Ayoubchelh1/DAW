import type { AddArtistFormProps } from "./Types/AddArtistFormProps";

const AddArtistForm = (props: AddArtistFormProps) => {
    return (
        <>
            <h2>Afegir artista</h2>
            <form>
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
            </form>
        </>
    );
};

export default AddArtistForm;
