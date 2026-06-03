export type MutationState = {
  ok: boolean;
  message: string;
};

export const initialMutationState: MutationState = {
  ok: false,
  message: "",
};
