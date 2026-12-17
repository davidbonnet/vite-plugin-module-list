import { getGlobal } from "@nevoland/get-global";
import { render } from "preact";
import { Suspense, lazy } from "preact/compat";
import { useEffect, useState } from "preact/hooks";

import MODULE_LIST from "./pages.js";

const PAGE_LIST = MODULE_LIST.map(({ path, module }) => {
  const name = path.slice(6);
  return {
    path: `/${name.toLowerCase()}`,
    name,
    Page: lazy(module),
  };
});

function Index() {
  return (
    <div>
      <h1>Pages</h1>
      <ul>
        {PAGE_LIST.map(({ path, name }) => (
          <li key={path}>
            <a href={`#${path}`}>{name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Switch({ path = "/" }) {
  const match = PAGE_LIST.find((view) => view.path === path);
  if (match === undefined) {
    return <Index />;
  }
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <a href="#/">Back</a>
      <match.Page />
    </Suspense>
  );
}

// The path is kept in the hash, so that links work under any base path, such as
// the one of GitHub Pages, without a server that falls back to `index.html`
function readPath() {
  return getGlobal().location!.hash.slice(1) || "/";
}

export function App() {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const globalObject = getGlobal();
    const onHashChange = () => setPath(readPath());
    globalObject.addEventListener!("hashchange", onHashChange);
    return () => globalObject.removeEventListener!("hashchange", onHashChange);
  }, []);
  return <Switch path={path} />;
}

render(<App />, getGlobal().document!.getElementById("app") as HTMLElement);
