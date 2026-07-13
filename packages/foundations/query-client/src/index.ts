export type QueryState<TData> =
  | { status: "idle" }
  | { status: "success"; data: TData }
  | { status: "error"; error: Error };

export function createSuccessQuery<TData>(data: TData): QueryState<TData> {
  return {
    status: "success",
    data,
  };
}
