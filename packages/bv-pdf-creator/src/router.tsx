import { type RouteObject, Navigate } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import Designer from "@/PdfMe/Designer";
import ActiveReportDesigner from "@/ActiveReport/Designer";
import ActiveReportsViewer from "@/ActiveReport/Viewer";
import SpreadJsDesigner from "@/SpreadJs/Designer";

const routes: RouteObject[] = [{
  path: "/",
  children: [{
    index: true,
    Component: () => <Navigate to={{ pathname: "activeReport" }} replace={true} />
  }, {
    path: "pdfme",
    Component: Designer
  }, {
    path: "activeReport",
    children: [{
      index: true,
      Component: () => <Navigate to={{ pathname: "./designer" }} replace={true} />
    }, {
      path: "designer",
      Component: ActiveReportDesigner,
    }, {
      path: "viewer",
      Component: ActiveReportsViewer,
    }],
  }, {
    path: "spreadJs",
    Component: SpreadJsDesigner,
  }]
}]

const basename = window.__POWERED_BY_QIANKUN__ ? process.env.REACT_APP_MODULE : "/"

export default createBrowserRouter(routes, { basename });