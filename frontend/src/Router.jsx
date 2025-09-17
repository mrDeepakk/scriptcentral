import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Layout from "./Layout";
import { Home, Project } from "./pages";
import { ProjectForm } from "./components";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Layout />}>
        <Route path="create-scene" element={<Home />} />
        <Route path="project" element={<ProjectForm />} />
        <Route path="home" element={<Project />} />
      </Route>
    </>
  )
);

export { router };
