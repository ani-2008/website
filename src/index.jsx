/* @refresh reload */
import "./index.css";
import { render } from "solid-js/web";
import { HashRouter, Route } from "@solidjs/router";
import "solid-devtools";

import Home from "./routes/Home";
import About from "./routes/About";
import Projects from "./routes/Projects";
import Contacts from "./routes/Contacts";
import PageNotFound from "./routes/PageNotFound";
const root = document.getElementById("root");
if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?",
  );
}
const App = (props) => {
  return <>{props.children}</>;
};

render(
  () => (
    <HashRouter root={App}>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/projects" component={Projects} />
      <Route path="/contacts" component={Contacts} />
      <Route path="*" component={PageNotFound} />
    </HashRouter>
  ),
  root,
);
