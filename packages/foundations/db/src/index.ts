export type DatabaseRecord = {
  id: string;
  createdAt: Date;
};

export type DatabaseClient = {
  connectionUrl: string;
  healthcheck: () => Promise<"ok">;
};

export function createDatabaseClient(connectionUrl: string): DatabaseClient {
  return {
    connectionUrl,
    healthcheck: async () => "ok",
  };
}
