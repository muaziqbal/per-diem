export interface LogMetadata {
    method: string;
    path: string;
    status?: number;
    durationMs?: number;
    [key: string]: any;
}

export const logger = {
    info: (message: string, meta: LogMetadata) => {
        console.log(JSON.stringify({ timestamp: new Date().toISOString(), level: 'INFO', message, ...meta }));
    },
    error: (message: string, meta: LogMetadata & { error: any }) => {
        console.error(JSON.stringify({ timestamp: new Date().toISOString(), level: 'ERROR', message, ...meta }));
    }
};
