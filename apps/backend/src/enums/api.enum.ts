// API-related enums

export enum ApiEndpoint {
  AUTH_LOGIN = '/auth/login',
  AUTH_LOGOUT = '/auth/logout',
  AUTH_REGISTER = '/auth/register',
  AUTH_REFRESH = '/auth/refresh',
  HABITS = '/habits',
  HABITS_BY_ID = '/habits/:id',
  PAYMENTS = '/payments',
  PAYMENTS_BY_ID = '/payments/:id',
}

export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  INTERNAL_SERVER_ERROR = 500,
}

