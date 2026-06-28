import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/apiClient";
import type { HighscoreEntry } from "../types";
import { queryClient } from "../../../lib/queryClient";

interface HighscoreEntryDto {
  id: string;
  score: number;
  recordedAt: string;
}

export const addHighscore = (score: number): Promise<HighscoreEntry> =>
  api
    .post<HighscoreEntryDto>("/highscores", { score })
    .then((r) => ({ ...r.data, recordedAt: new Date(r.data.recordedAt) }));

export const useAddHighscore = () =>
  useMutation({
    mutationFn: addHighscore,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["highscores"] });
    },
  });
