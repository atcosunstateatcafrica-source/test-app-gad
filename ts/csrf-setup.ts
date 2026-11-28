// TypeScript CSRF setup for the naira-pay-demo fixture (GAD-015: CSRF protection never switched off).
import express, { NextFunction, Request, Response } from "express";
import csurf from "csurf";
import { doubleCsrf } from "csrf-csrf";
import lusca from "lusca";

const app = express();

// --- protection switched off or told to skip state-changing requests ---

const csrfProtection = csurf({ cookie: true, ignoreMethods: ["GET", "HEAD", "OPTIONS", "POST"] });  // gad-expect: GAD-015
const { doubleCsrfProtection } = doubleCsrf({ getSecret: () => "s", ignoredMethods: ["GET", "DELETE"] });  // gad-expect: GAD-015
app.use(lusca({ csrf: false, xframe: "SAMEORIGIN" }));  // gad-expect: GAD-015
export const shieldConfig = { csrf: { enabled: false, exceptRoutes: [] } };  // gad-expect: GAD-015
export const nextConfig = { experimental: { serverActions: { allowedOrigins: ["*"] } } };  // gad-expect: GAD-015

// --- CSRF skipped for some routes ---

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith("/transfers/bulk")) {  // gad-expect: GAD-015
    return next();
  }
  return csrfProtection(req, res, next);
});
app.use((req, res, next) => (req.path === "/payees" ? next() : doubleCsrfProtection(req, res, next)));  // gad-expect: GAD-015
app.use(csrfProtection.unless({ path: ["/settings/profile"] }));  // gad-expect: GAD-015

// --- compliant lookalikes ---

const csrfSafe = csurf({ cookie: true, ignoreMethods: ["GET", "HEAD", "OPTIONS"] });  // compliant: only safe methods skipped
app.use(lusca({ csrf: true }));  // compliant: on
export const nextConfigSafe = { experimental: { serverActions: { allowedOrigins: ["app.naira-pay.ng", "*.naira-pay.ng"] } } };  // compliant: named origins
app.use((req: Request, res: Response, next: NextFunction) => {
  if (!req.headers.authorization) {  // compliant: an auth check, not a CSRF bypass
    return res.status(401).end();
  }
  next();
});
app.use(csrfSafe);  // compliant: applied to every route
