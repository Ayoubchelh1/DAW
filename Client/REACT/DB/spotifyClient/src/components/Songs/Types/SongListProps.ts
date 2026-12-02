import type { GETTrack } from "../../../APIManagement/Tracks/Interfaces/Track";
import type { Track } from "../../../Model/Track";


export interface SongListProps {
    tracks: GETTrack[];
    edit?: (t: Track) => void;
    deleteSong?: (id: string) => void;
    playTrack: (track: GETTrack) => void;
    addToPlaylist?: (track: GETTrack) => void;
    addDisabled?: boolean;
}