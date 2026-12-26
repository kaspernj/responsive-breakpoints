// @ts-check
import {createContext} from "react"

export const rowSpacing = createContext({horizontal: 0, vertical: 0})
export const sizes = /** @type {const} */ ([
  {name: "xxl", flag: "xxlUp", max: 1320},
  {name: "xl", flag: "xlUp", max: 1140},
  {name: "lg", flag: "lgUp", max: 960},
  {name: "md", flag: "mdUp", max: 720},
  {name: "sm", flag: "smUp", max: 540}
])
