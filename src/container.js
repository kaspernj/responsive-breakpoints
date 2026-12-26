// @ts-check
import {createElement, memo, useMemo} from "react"
import {View} from "react-native"
import {sizes} from "./grid-layout.js"
import useBreakpoint from "./use-breakpoint.js"

/** @typedef {import("react-native").ViewProps & {fluid?: boolean}} ContainerProps */

/**
 * @param {ContainerProps} props Native view props and optional fluid sizing.
 * @returns {import("react").ReactElement} Centered responsive container.
 */
function Container({fluid, style, ...props}) {
  const breakpoint = useBreakpoint()
  const maxWidth = fluid ? undefined : sizes.find(({flag}) => breakpoint[flag])?.max
  const layout = useMemo(() => /** @satisfies {ContainerProps["style"]} */ ([
    {alignSelf: "center", marginHorizontal: "auto", maxWidth, paddingHorizontal: 12, width: "100%"},
    style
  ]), [maxWidth, style])

  return createElement(View, {...props, style: layout})
}

export default memo(Container)
