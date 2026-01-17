import { Viewer as ActiveReportsViewer } from "@mescius/activereportsjs-react";
import React, { useEffect } from 'react';
import "@mescius/activereportsjs/styles/ar-js-ui.css";
import "@mescius/activereportsjs/styles/ar-js-viewer.css";
import "@mescius/activereportsjs/pdfexport";
// import "@mescius/activereportsjs/htmlexport";
// import "@mescius/activereportsjs/tabulardataexport";
// import "@mescius/activereportsjs/xlsxexport";
// import "@mescius/activereportsjs/xlsxadvexport";
import { FontStore } from "@mescius/activereportsjs/core";
import styles from "./index.module.less";

const availableExports = ["pdf"];
const reportUrl = "Frontstore.json"

export default function Viewer() {
  const viewerRef = React.useRef<ActiveReportsViewer>(null);
  useEffect(() => {
    const exportPdf = async () => {
      const pdf = await viewerRef.current?.Viewer?.export("pdf", {  });

      return pdf?.data;
    }
    window.reportReady = false;
    window.exportPdf = exportPdf;
  }, []);

  useEffect(() => {
    viewerRef.current?.Viewer.documentLoaded.register((event) => {
      console.log("report loaded");
      window.reportReady = true;
    });
  }, [])
  return (
    <div className={styles.ViewerRoot}>
      <ActiveReportsViewer
        ref={viewerRef}
        report={{ Uri: `/${reportUrl}` }}
        availableExports={availableExports}
      />
    </div>
  );
}

FontStore.registerFonts("/fontsConfig.json");