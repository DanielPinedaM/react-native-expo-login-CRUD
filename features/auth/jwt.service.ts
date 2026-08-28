import { SignJWT, jwtVerify } from 'jose';

const JWT_SECRET_KEY = new TextEncoder().encode('secret-key-quemada-en-el-frontend');
const JWT_EXPIRATION_TIME = '1h';

interface JwtPayload {
  username: string;
}

export const createJwt = async (username: string): Promise<string> =>
  new SignJWT({ username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRATION_TIME)
    .sign(JWT_SECRET_KEY);

export const readUsernameFromJwt = async (token: string): Promise<string | null> => {
  const verifiedJwt = await jwtVerify<JwtPayload>(token, JWT_SECRET_KEY).catch(() => null);

  if (!verifiedJwt) return null;

  return verifiedJwt.payload.username;
};
