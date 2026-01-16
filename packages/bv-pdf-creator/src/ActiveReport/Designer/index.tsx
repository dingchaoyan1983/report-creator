import { Designer, type DesignerProps} from "@mescius/activereportsjs-react";
import React from "react";
import "@mescius/activereportsjs/styles/ar-js-ui.css";
import "@mescius/activereportsjs/styles/ar-js-designer.css";
import styles from "./index.module.less";

const reportUrl = "tijianbaogao.rdlx-json"

const DesignerWrapper = (props: DesignerWrapperProps) => {
  const counter = React.useRef(0);
  const designRef = React.useRef<Designer>(null);
  const [reportStorage, setReportStorage] = React.useState(new Map());

  const onSave = function (info: any) {
    const reportId = info.id || `report${counter.current++}`;
    setReportStorage(new Map(reportStorage.set(reportId, info.definition)));
    console.log(JSON.stringify(info.definition))
    return Promise.resolve({ displayName: reportId });
  };

  const onSaveAs = function (info: any) {
    const reportId = info.id || `report${counter.current++}`;
    setReportStorage(new Map(reportStorage.set(reportId, info.definition)));
    return Promise.resolve({ id: reportId, displayName: reportId });
  };

  React.useEffect(() => {
    // designRef.current?.setReport({
    //   id: "111",
    //   displayName: "111",
    //   definition: testReport as any
    // });
  }, [props.reportUri, reportStorage]);
  

  return (
    <div className={styles.DesignerRoot}>
        <Designer {...props} onSaveAs={onSaveAs} ref={designRef} onSave={onSave } report={{ id: `/${reportUrl}`, displayName: "my report" }}/>
    </div>
  );
};

export type DesignerWrapperProps = DesignerProps & { reportUri?: string };

export default DesignerWrapper;