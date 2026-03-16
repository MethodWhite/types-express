// TypeScript definitions for Express.js - Secure Fork
// Fork maintained by MethodWhite

import * as http from "http";

declare global {
  namespace Express {
    interface Application {
      init(): void;
      mountPath: string;
      router: Router;
      get: AppMethod;
      post: AppMethod;
      put: AppMethod;
      delete: AppMethod;
      patch: AppMethod;
      options: AppMethod;
      head: AppMethod;
      use: AppMethod;
      param: (name: string, handler: ParamCallback) => Application;
      set(name: string, val: unknown): Application;
      engine(ext: string, fn: Function): Application;
      listen(
        port: number,
        hostname?: string,
        backlog?: number,
        callback?: () => void,
      ): http.Server;
      route(path: string): Route;
      all(path: string, ...handlers: RequestHandler[]): Application;
      disable(name: string): Application;
      enabled(name: string): boolean;
    }

    interface Router extends Application {
      param(name: string, handler: ParamCallback): Router;
    }

    interface Route {
      path: string;
      stack: Layer;
      all(handler: RequestHandler): this;
      get(handler: RequestHandler): this;
      post(handler: RequestHandler): this;
      put(handler: RequestHandler): this;
      delete(handler: RequestHandler): this;
      patch(handler: RequestHandler): this;
    }

    interface Layer {
      name: string;
      params: Record<string, unknown>;
      path: string;
      method: string;
      handle: RequestHandler | ErrorRequestHandler;
    }

    interface Request extends http.IncomingMessage {
      app: Application;
      method: string;
      baseUrl: string;
      originalUrl: string;
      path: string;
      params: Record<string, unknown>;
      query: Record<string, unknown>;
      body: Record<string, unknown>;
      cookies: Record<string, unknown>;
      protocol: string;
      secure: boolean;
      ip: string;
      ips: string[];
      hostname: string;
      accepts(types: string | string[]): string | false;
      is(type: string): string | false;
      get(field: string): string | undefined;
    }

    interface Response extends http.ServerResponse {
      app: Application;
      locals: Record<string, unknown>;
      status(code: number): Response;
      send(body?: unknown): Response;
      json(body?: unknown): Response;
      sendFile(
        path: string,
        options?: unknown,
        callback?: (err: Error) => void,
      ): Response;
      download(
        path: string,
        filename?: string,
        callback?: (err: Error) => void,
      ): Response;
      set(field: Record<string, string> | string, value?: string): Response;
      type(type: string): Response;
      location(path: string): Response;
      redirect(status: number, path: string): Response;
      redirect(path: string): Response;
      render(
        view: string,
        options?: Record<string, unknown>,
        callback?: (err: Error, html: string) => void,
      ): Response;
      sendStatus(status: number): Response;
    }

    interface NextFunction {
      (err?: unknown): void;
    }

    interface RequestHandler {
      (req: Request, res: Response, next: NextFunction): unknown;
    }

    interface ErrorRequestHandler {
      (err: unknown, req: Request, res: Response, next: NextFunction): unknown;
    }

    interface RouterMethod {
      (path: string, ...handlers: RequestHandler[]): Router;
    }

    interface AppMethod {
      (path: string, ...handlers: RequestHandler[]): Application;
    }

    type ParamCallback = (
      req: Request,
      res: Response,
      next: NextFunction,
      value: string,
      name: string,
    ) => unknown;
  }
}

export type Application = Express.Application;
export type Router = Express.Router;
export type Request = Express.Request;
export type Response = Express.Response;
export type NextFunction = Express.NextFunction;
export type RequestHandler = Express.RequestHandler;
export type ErrorRequestHandler = Express.ErrorRequestHandler;

export function Router(options?: RouterOptions): Router;
export interface RouterOptions {
  caseSensitive?: boolean;
  mergeParams?: boolean;
  strict?: boolean;
}

declare function express(): Express.Application;
export default express;
