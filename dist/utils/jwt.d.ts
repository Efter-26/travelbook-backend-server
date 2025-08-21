import { type JwtPayload } from "jsonwebtoken";
export declare const signAccessToken: (userId: string, role: string) => string;
export declare const createRefreshToken: (userId: string, role: string) => {
    token: string;
    tokenId: string;
};
export declare const verifyAccess: (token: string) => JwtPayload;
export declare const verifyRefresh: (token: string) => JwtPayload;
//# sourceMappingURL=jwt.d.ts.map