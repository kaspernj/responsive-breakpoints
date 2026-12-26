// @ts-check
import {createElement, memo, useMemo} from "react"
import {View} from "react-native"
import {rowSpacing} from "./grid-layout.js"

const gutters = [0, 4, 8, 16, 24, 48]

/** @typedef {0 | 1 | 2 | 3 | 4 | 5} Gutter */
/** @typedef {import("react-native").ViewProps & {gutter?: Gutter, verticalGutter?: Gutter}} RowProps */

/**
 * @param {RowProps} props Native view props and gutter indices.
 * @returns {import("react").ReactElement} Wrapping row with shared column spacing.
 */
function Row({children, gutter, verticalGutter, style, ...props}) {
  const horizontal = gutters[gutter ?? 4]
  const vertical = gutters[verticalGutter ?? gutter ?? 0]
  const value = useMemo(() => ({horizontal, vertical}), [horizontal, vertical])
  const layout = useMemo(() => /** @satisfies {RowProps["style"]} */ ([
    {flexDirection: "row", flexWrap: "wrap", marginHorizontal: -horizontal / 2, marginTop: -vertical},
    style
  ]), [horizontal, vertical, style])

  return createElement(rowSpacing.Provider, {value}, createElement(View, {...props, style: layout}, children))
}

export default memo(Row)
