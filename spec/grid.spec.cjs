// @ts-check
const {registerHooks} = require("node:module")
const {pathToFileURL} = require("node:url")
const {createElement: h} = require("react")
const {act, create} = require("react-test-renderer")

describe("responsive grid", () => {
  it("tracks window size, shares row gutters and forwards native props and style overrides", async () => {
    const hooks = registerHooks({
      resolve(name, context, next) {
        if (name === "react-native") return {url: pathToFileURL(require.resolve("./native-host.js")).href, shortCircuit: true}
        return next(name, context)
      }
    })
    /** @type {import("react-test-renderer").ReactTestRenderer} */
    let renderer
    const previous = Reflect.get(globalThis, "IS_REACT_ACT_ENVIRONMENT")
    Reflect.set(globalThis, "IS_REACT_ACT_ENVIRONMENT", true)
    try {
      const {Row, Col, Container} = await import("../src/grid.js")
      const {Dimensions} = await import("./native-host.js")
      act(() => {
        renderer = create(h(Container, {testID: "page"},
          h(Row, {testID: "row", verticalGutter: 2},
            h(Col, {testID: "price", md: 6, xl: 4, style: {paddingLeft: 20}}),
            h(Col, {testID: "equal"})
          ),
          h(Container, {testID: "fluid", fluid: true}, h(Row, {testID: "tight", gutter: 0}, h(Col, {testID: "cell"})))
        ))
      })
      /** @param {string} id Native host identifier. */
      const style = (id) => {
        const view = renderer.root.find(node => String(node.type) === "NativeView" && node.props.testID === id)
        return Object.assign({}, ...[view.props.style].flat(Infinity))
      }
      expect(style("price").width).toBe("100%")
      expect(style("price").paddingLeft).toBe(20)
      expect(style("row").marginHorizontal).toBe(-12)
      expect(style("equal").flexGrow).toBe(1)
      expect(style("equal").marginTop).toBe(8)
      expect(style("cell").paddingHorizontal).toBe(0)
      act(() => { Dimensions.resize(768) })
      expect(style("price").width).toBe("50%")
      expect(style("page").maxWidth).toBe(720)
      act(() => { Dimensions.resize(1440) })
      expect(style("price").width).toBe(`${4 / 12 * 100}%`)
      expect(style("fluid").maxWidth).toBeUndefined()
    } finally {
      act(() => renderer?.unmount())
      hooks.deregister()
      Reflect.set(globalThis, "IS_REACT_ACT_ENVIRONMENT", previous)
    }
  })
})
