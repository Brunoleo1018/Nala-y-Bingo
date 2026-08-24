import { supabase } from "./supabaseClient";
import { defaultCaseState } from "./caseData";
import type { CaseState } from "./types";

// Lee el estado general del caso desde Supabase (tabla `case_state`, fila
// única id=1). Si Supabase no está configurado o la fila no existe todavía,
// cae al valor por defecto: 🔴 Desaparecidos.
export async function getCaseState(): Promise<CaseState> {
  if (!supabase) return defaultCaseState;
  const { data, error } = await supabase.from("case_state").select("status, note, updated_at").eq("id", 1).single();
  if (error || !data) return defaultCaseState;
  return {
    status: data.status,
    note: data.note,
    updatedAt: data.updated_at,
  };
}
