
declare module '*.module.less' {
  const classes: { [key: string]: string }
  export default classes
}

declare module '*.module.css' {
  const classes: { [key: string]: string }
  export default classes
}

declare module '*.ssjson' {
  const data: Record<string, any>
  export default data
}

declare module '*.ttf' {
  const data: any
  export default data
}


interface Window {
  __POWERED_BY_QIANKUN__: boolean,
  __webpack_public_path__: string,
  __INJECTED_PUBLIC_PATH_BY_QIANKUN__: string,
  exportPdf: () => Promise<string | Blob | undefined>,
  reportReady: boolean
}