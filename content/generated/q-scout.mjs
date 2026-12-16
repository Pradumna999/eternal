import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    h2: "h2",
    p: "p",
    ...props.components
  };
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "Quantum computers drift."
    }), "\n", _jsx(_components.p, {
      children: "A device that calibrates cleanly in the morning can be unusable by the afternoon: control frequencies shift, error rates creep, and an experiment that should have taken an hour is lost. Most of that drift is not random, it follows the hardware. If it can be forecast, experiments can be scheduled around it."
    }), "\n", _jsx(_components.p, {
      children: "This project is in development. The record below is intentionally short: the method is not public yet."
    }), "\n", _jsx(_components.h2, {
      children: "Problem"
    }), "\n", _jsx(_components.p, {
      children: "Calibration is expensive, and it competes with the experiments that need the machine. Deciding when to recalibrate, and when a result is being degraded by drift, is currently a judgement made from sparse measurements. A forecast that is honest about its own uncertainty would help more than a precise-looking one that is not."
    }), "\n", _jsx(_components.h2, {
      children: "Approach"
    }), "\n", _jsx(_components.p, {
      children: "The approach is not published yet. When it is, it will come with the evaluation that convinced us."
    }), "\n", _jsx(_components.h2, {
      children: "Data and sources"
    }), "\n", _jsx(_components.p, {
      children: "Calibration data from superconducting hardware, and public datasets where they exist. Exact sources will be listed when the project opens."
    }), "\n", _jsx(_components.h2, {
      children: "Limitations and open questions"
    }), "\n", _jsx(_components.p, {
      children: "There are no results yet. This is an in-development project; nothing here has been validated or reviewed, and the forecasting problem may turn out to be harder than it looks from the outside."
    }), "\n", _jsx(_components.h2, {
      children: "Roadmap"
    }), "\n", _jsx(_components.p, {
      children: "First, a dataset that is reproducible outside our machines. Then a baseline worth beating."
    })]
  });
}
export default function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? _jsx(MDXLayout, {
    ...props,
    children: _jsx(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
