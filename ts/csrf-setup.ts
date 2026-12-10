// TypeScript CSRF setup for the naira-pay-demo fixture (GAD-015: CSRF protection never switched off).
import express, { NextFunction, Request, Response } from "express";
import csurf from "csurf";
import { doubleCsrf } from "csrf-csrf";
import lusca from "lusca";

const app = express();

// --- protection switched off or told to skip state-changing requests ---

const csrfProtection = csurf({ cookie: true, ignoreMethods: ["GET", "HEAD", "OPTIONS"] });
const { doubleCsrfProtection } = doubleCsrf({ getSecret: () => process.env.CSRF_SECRET as string, ignoredMethods: ["GET", "HEAD", "OPTIONS"] });
app.use(lusca({ csrf: true, xframe: "SAMEORIGIN" }));
export const shieldConfig = { csrf: { enabled: true, exceptRoutes: [] } };
export const nextConfig = { experimental: { serverActions: { allowedOrigins: ["app.naira-pay.ng"] } } };

// --- CSRF applied to every route ---

app.use(csrfProtection);
app.use(doubleCsrfProtection);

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
