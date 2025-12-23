// biome-ignore lint/suspicious/noExplicitAny: Generic server function type
export type Action = (...deps: any[]) => any;
export type ActionParams<TFunction extends Action> = Parameters<TFunction>[0]["data"];
