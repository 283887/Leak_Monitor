declare const _default: () => {
    port: number;
    jwt: {
        secret: string;
        expiresIn: string;
    };
    aws: {
        region: string;
        accessKey: string;
        secretKey: string;
    };
    redis: {
        host: string;
        port: number;
    };
};
export default _default;
