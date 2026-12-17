import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    h2: "h2",
    li: "li",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "A satellite image is a measurement of a moment, not a map of a place."
    }), "\n", _jsx(_components.p, {
      children: "Put two images of the same square of land side by side and the differences are rarely only the ones you care about. Clouds move. Fields change colour. The sun comes from a different angle. A new building appears, and so does its shadow. Chronos is being built to separate the change that happened from the change in how the image was taken."
    }), "\n", _jsx(_components.h2, {
      children: "Problem"
    }), "\n", _jsx(_components.p, {
      children: "Bitemporal change detection takes two registered images and produces a mask of what changed. The useful cases are concrete: new construction, damage, land use, a road that did not exist last year. The failure cases are equally concrete. Seasonal vegetation, thin cloud, shadow direction, sensor differences and small registration errors all produce change that is not a change in the world."
    }), "\n", _jsx(_components.p, {
      children: "The project is early. The question is not only which model scores highest on a benchmark, but whether the evaluation punishes the errors that matter in use."
    }), "\n", _jsx(_components.h2, {
      children: "Approach"
    }), "\n", _jsx(_components.p, {
      children: "The pipeline pairs a pre-event and a post-event tile, encodes both with a shared network, compares the embeddings, and decodes a change mask. The current work compares a compact baseline against heavier Siamese architectures."
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Baseline."
        }), " TinyCD, a small change-detection network, as the reference point the rest must beat by enough to justify its cost."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Architectures under test."
        }), " Siamese U-Net variants and transformer-based change detectors. The comparison is not finished, so no architecture is claimed as the choice."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Data."
        }), " LEVIR-CD for labelled building change, and Sentinel-2 imagery for broader scenes at lower resolution."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Evaluation."
        }), " Per-class intersection over union and F1, with a separate look at false positives caused by season, cloud and shadow. A score on a clean benchmark does not answer the operational question."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The system is under construction. There is no trained release, no hosted demo and no result to report yet."
    }), "\n", _jsx(_components.h2, {
      children: "Team"
    }), "\n", _jsx(_components.p, {
      children: "The project is led by Pradumna Singh. Five other people work on it, and their profiles will be added when they are ready."
    }), "\n", _jsx(_components.h2, {
      children: "Data and sources"
    }), "\n", _jsx(_components.p, {
      children: "LEVIR-CD and Copernicus Sentinel-2 imagery. The project is not affiliated with either provider, and listing them implies no endorsement."
    }), "\n", _jsx(_components.h2, {
      children: "Limitations and open questions"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "No benchmark result exists yet. Nothing on this page is a performance claim."
      }), "\n", _jsx(_components.li, {
        children: "Sentinel-2 resolution limits what can be detected. A change smaller than a pixel is not a change this pipeline can see."
      }), "\n", _jsx(_components.li, {
        children: "Public change datasets carry label noise. A model can learn the annotation habit instead of the physical change."
      }), "\n", _jsx(_components.li, {
        children: "Cross-sensor generalisation has not been measured. A model trained on one source may not transfer."
      }), "\n", _jsx(_components.li, {
        children: "Seasonal and illumination change are the expected source of false positives, and the test set for them is not built yet."
      }), "\n", _jsx(_components.li, {
        children: "The work is currently on public data. No operational or restricted imagery has been used."
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "Roadmap"
    }), "\n", _jsx(_components.p, {
      children: "Finish the architecture comparison on a fixed split, then build a test set where seasonal and cloud change are present and measure the false-positive rate honestly. The first public result will include the split, the labels and the failures, not only the best score."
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
