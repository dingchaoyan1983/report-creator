import { Viewer as ActiveReportsViewer } from "@mescius/activereportsjs-react";

import "@mescius/activereportsjs/styles/ar-js-ui.css";
import "@mescius/activereportsjs/styles/ar-js-viewer.css";
import "@mescius/activereportsjs/pdfexport";
import "@mescius/activereportsjs/htmlexport";
import "@mescius/activereportsjs/tabulardataexport";
import "@mescius/activereportsjs/xlsxexport";
import "@mescius/activereportsjs/xlsxadvexport";
import { FontStore } from "@mescius/activereportsjs/core";
import styles from "./index.module.less";
// import { exportPdf } from "./exports";

const availableExports = ["pdf"];

export default function Viewer() {
  // exportPdf();
  return (
    <div className={styles.ViewerRoot}>
      <ActiveReportsViewer
        report={{ Uri: '/Frontstore.json' }}
        availableExports={availableExports}
      />
    </div>
  );
}

FontStore.registerFonts("/fontsConfig.json");