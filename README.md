# responsive-breakpoints

The optional grid uses React Native `View` and the same breakpoints as
`useBreakpoint()`. It accepts native view props including `testID` and `style`.

```jsx
import {Col, Container, Row} from "responsive-breakpoints/grid"

<Container testID="profile">
  <Row testID="profile-fields" verticalGutter={2}>
    <Col testID="profile-name" md={6} />
    <Col testID="profile-email" md={6} />
  </Row>
</Container>
```

Columns share a row evenly without spans. With `sm`, `md`, `lg`, `xl` or
`xxl` spans (1–12), they start full width and use the widest matching span.
Rows wrap, defaulting to 24 horizontal and 0 vertical spacing. `gutter`
sets both axes using indices into `[0, 4, 8, 16, 24, 48]`; `verticalGutter`
overrides the vertical spacing. Containers center content with 12 units of
side padding and cap widths at 540, 720, 960, 1140 and 1320 respectively.
Use `fluid` to remove the cap. Caller styles come last.
