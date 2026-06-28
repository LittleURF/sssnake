import { queryOptions, useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/apiClient";
import type { HighscoreEntry } from "../types";

interface HighscoreEntryDto {
  id: string;
  score: number;
  recordedAt: string;
}

interface HighscoreResponse {
  entries: HighscoreEntryDto[];
}

function toHighscoreEntry(dto: HighscoreEntryDto): HighscoreEntry {
  return { ...dto, recordedAt: new Date(dto.recordedAt) };
}

const getHighscores = (): Promise<HighscoreEntry[]> =>
  api
    .get<HighscoreResponse>("/highscores")
    .then((r) => r.data.entries.map(toHighscoreEntry));

export const getHighscoresQueryOptions = () =>
  queryOptions({
    queryKey: ["highscores"],
    queryFn: getHighscores,
    gcTime: 50000,
    staleTime: 50000,
  });

export const useHighscores = () => useQuery(getHighscoresQueryOptions());
