import { getAllEssays, getAllFieldNotes } from "@/lib/content";
import type { Essay, FieldNote } from "@/lib/content/types";
import { getPublicGrowingIdeas } from "./growing-ideas-data";
import { getObservatoryThreads } from "./threads-data";

export interface ObservatoryCollections {
  essays: Essay[];
  fieldNotes: FieldNote[];
  threads: ReturnType<typeof getObservatoryThreads>;
  growingIdeas: ReturnType<typeof getPublicGrowingIdeas>;
}

export function getObservatoryCollections(): ObservatoryCollections {
  return {
    essays: getAllEssays(),
    fieldNotes: getAllFieldNotes(),
    threads: getObservatoryThreads(),
    growingIdeas: getPublicGrowingIdeas(),
  };
}
