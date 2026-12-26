// @ts-check
import {createElement, memo, useContext, useMemo} from "react"
import {View} from "react-native"
import {rowSpacing, sizes} from "./grid-layout.js"
import useBreakpoint from "./use-breakpoint.js"

/** @typedef {1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12} Span */
/** @typedef {import("react-native").ViewProps & Partial<Record<"sm" | "md" | "lg" | "xl" | "xxl", Span>>} ColumnProps */

/**
 * @param {ColumnProps} props Native view props and responsive spans.
 * @returns {import("react").ReactElement} Column sized at the widest matching breakpoint.
 */
function Col({sm, md, lg, xl, xxl, style, ...props}) {
  const {horizontal, vertical} = useContext(rowSpacing)
  const breakpoint = useBreakpoint()
  const spans = {sm, md, lg, xl, xxl}
  const active = sizes.find(({flag, name}) => breakpoint[flag] && spans[name])
  const span = active ? spans[active.name] : Object.values(spans).some(Boolean) ? 12 : undefined
  const layout = useMemo(() => /** @satisfies {ColumnProps["style"]} */ ([
    {marginTop: vertical, maxWidth: "100%", paddingHorizontal: horizontal / 2},
    span ? {width: `${span / 12 * 100}%`} : {flexBasis: 0, flexGrow: 1},
    style
  ]), [horizontal, vertical, span, style])

  return createElement(View, {...props, style: layout})
}

export default memo(Col)
