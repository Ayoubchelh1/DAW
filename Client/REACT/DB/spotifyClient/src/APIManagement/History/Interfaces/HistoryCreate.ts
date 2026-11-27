export interface AddHistory {
    user: string;
    track: string;
}

export interface GETHistory extends AddHistory {
    id: string;
    date: string;
}