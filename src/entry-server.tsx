import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router-dom";
import { routes } from "./app/routes";

export async function render(url: string) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(url));
  if (context instanceof Response)
    throw new Error(`Unexpected prerender response: ${context.status}`);
  if (context.errors)
    throw new Error(
      "Prerender route failed: " + JSON.stringify(context.errors),
    );
  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToString(
    <StaticRouterProvider router={router} context={context} />,
  );
}

export { INDEXABLE_PATHS } from "./seo/pageMeta";
export { renderSeoHead } from "./seo/routeMeta";
