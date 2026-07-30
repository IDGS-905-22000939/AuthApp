export interface IAuthResponse {
  succes: boolean;
  message: string;
  token?: string;
  expiration: string;
  refreshToken?: string;
}
