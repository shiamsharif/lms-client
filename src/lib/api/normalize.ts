type StrapiEntity<T> = T & {
  id?: number | string;
  documentId?: string;
  attributes?: T;
};

export function unwrapEntity<T>(
  value: StrapiEntity<T>,
): T & { id: number | string; documentId?: string } {
  const attributes = value.attributes ?? value;
  return {
    ...attributes,
    id:
      value.id ?? (attributes as StrapiEntity<T>).id ?? value.documentId ?? "",
    documentId: value.documentId,
  } as T & { id: number | string; documentId?: string };
}

export function unwrapList<T>(payload: unknown): T[] {
  const body = payload as { data?: StrapiEntity<T>[] } | StrapiEntity<T>[];
  const values = Array.isArray(body) ? body : (body?.data ?? []);
  return values.map(unwrapEntity<T>);
}

export function unwrapOne<T>(payload: unknown): T {
  const body = payload as { data?: StrapiEntity<T> } | StrapiEntity<T>;
  return unwrapEntity<T>(
    ("data" in body && body.data ? body.data : body) as StrapiEntity<T>,
  );
}
