export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = Parameters<<T>(value: T) => T>[0];
export type JsonObject = { [key: string]: JsonValue };
