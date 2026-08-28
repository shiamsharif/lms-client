import "server-only";
import { apiRequest } from "./client";
import { unwrapList } from "./normalize";
import type { StudentProgress } from "@/types";
export async function getProgress(courseId?: string) { const query=courseId?`?filters[course][id][$eq]=${encodeURIComponent(courseId)}`:""; return unwrapList<StudentProgress>(await apiRequest(`/api/progress${query}`,{authenticated:true})); }
