import './public-path'
import React from 'react'
import ReactDOM from 'react-dom'
import App from '@/App'
import '@/index.css'
import router from "@/router";
import {
  RouterProvider,
} from "react-router-dom";

let rootDom: Element | null = null

function render(props: any = {}) {
  const { container } = props
  rootDom = container ? container.querySelector('#root') : document.querySelector('#root')
  ReactDOM.render((
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  ), rootDom)
  // if (!root) {
  //   root = ReactDOM.createRoot(dom!)
  // }
  
  // root.render(
  //   <React.StrictMode>
  //     <RouterProvider router={router} />
  //   </React.StrictMode>
  // )
}

if (!(window as any).__POWERED_BY_QIANKUN__) {
  render()
}

export async function bootstrap() {
  console.log('[subapp1] bootstrap')
}

export async function mount(props: any) {
  console.log('[subapp1] mount', props)
  render(props)
}

export async function unmount(props: any) {
  console.log('[subapp1] unmount', props)
  if (rootDom) {
    ReactDOM.unmountComponentAtNode(rootDom)
  }
  // if (root) {
  //   root.unmount()
  //   root = null
  // }
}
