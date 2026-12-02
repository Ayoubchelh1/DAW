
import type { Track } from "../../Model/Track";
import type { SongRowProps } from "./Types/SongRowProps";
import { formatDuration } from "./formatDuration";


const SongCard = (props: SongRowProps) => {

    function handlePlay() {
        props.play();
    }

    function editar() {
        const song: Track = {
            id: props.id,
            title: props.title,
            artist_name: props.artist,
            artist_id: props.artist_id,
            duration: props.duration
        }
        props.edit?.(song);
    }

    function eliminar() {
        props.deleteSong?.(props.id);
    }

    return (
        <tr>
            <td>Titol: {props.title}</td>
            <td>Artista: {props.artist}</td>
            <td>Duració: {formatDuration(props.duration)}</td>
            {props.edit && <td><button onClick={editar}>Edit</button></td>}
            {props.deleteSong && <td><button type="button" onClick={eliminar}>Eliminar</button></td>}
            <td><button type="button" onClick={handlePlay}>Play</button></td>
            {props.addToPlaylist && (
                <td>
                    <button
                        type="button"
                        onClick={() => props.addToPlaylist?.(props.id)}
                        disabled={props.addDisabled}
                    >
                        Afegir a la llista
                    </button>
                </td>
            )}
        </tr>
    )
}

export default SongCard;