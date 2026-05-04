export interface RufloConfig {
    apiUrl: string;
    apiKey?: string;
}
export declare class RufloBridgeServer {
    private server;
    private config;
    constructor(config: RufloConfig);
    private setupHandlers;
    private getTools;
    private handleToolCall;
    private initSwarm;
    private spawnAgent;
    private storeMemory;
    private retrieveMemory;
    private connectFederation;
    start(): Promise<void>;
}
