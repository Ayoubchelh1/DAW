const AddArtistForm = () => {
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
            </form>
        </>
    );
};

export default AddArtistForm;
