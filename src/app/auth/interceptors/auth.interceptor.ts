import { HttpInterceptorFn } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = 'demo-jwt-token';

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const authReq = req.clone({
    setHeaders: headers
  });

  return next(authReq);
};
