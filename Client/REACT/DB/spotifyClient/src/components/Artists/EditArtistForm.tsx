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
            </form>
        </>
    );
};

export default EditArtistForm;
