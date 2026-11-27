import { History } from "./history";

export interface HistoryBD extends History {
    id: string;
    date: Date | string;
}

