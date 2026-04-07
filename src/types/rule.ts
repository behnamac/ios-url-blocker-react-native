export type BlockRule = {
  id: string;
  enabled: boolean;
  host: string;
  pathPrefix: string;
  label?: string;
  createdAt: string;
};

export type RulesFilePayload = {
  schemaVersion: number;
  rules: BlockRule[];
};
