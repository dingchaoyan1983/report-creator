import { type RouteObject } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import ActiveReportsViewer from "@/ActiveReport/Viewer";

const routes: RouteObject[] = [{
  path: "/",
  children: [{
    index: true,
    Component: ActiveReportsViewer
  }]
}]

const basename = window.__POWERED_BY_QIANKUN__ ? process.env.REACT_APP_MODULE : "/"

export default createBrowserRouter(routes, { basename });