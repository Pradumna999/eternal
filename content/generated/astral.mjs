import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    h2: "h2",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "Something has to watch the sky."
    }), "\n", _jsx(_components.p, {
      children: "Two objects in neighbouring orbits can pass within a few hundred metres of each other, and the data that describes them is always older and less precise than the moment you are asking about. Screening every pair at high precision does not scale. Screening loosely misses the cases worth acting on."
    }), "\n", _jsx(_components.h2, {
      children: "Problem"
    }), "\n", _jsx(_components.p, {
      children: "A conjunction assessment pipeline has three jobs: remove pairs that cannot matter, rank the pairs that remain, and compute a physical result for the pairs an analyst should see. Each job is expensive, and the existing order does too much work too early. High-fidelity propagation is spent on pairs that were never going to come close. Meanwhile the analyst receives tables of alerts with little spatial context, and public element sets carry enough uncertainty that many alerts are false."
    }), "\n", _jsx(_components.p, {
      children: "The hard part is not computing a distance between two objects. It is deciding when the answer is good enough to act on, and keeping a learned shortcut from quietly removing a pair that physics would have kept."
    }), "\n", _jsx(_components.h2, {
      children: "Approach"
    }), "\n", _jsx(_components.p, {
      children: "Astral is a hybrid system. Orbital mechanics stays the final authority. A compact neural network only decides the order in which candidate pairs are refined."
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Ingestion and validation."
        }), " Two-line element sets, orbit mean-element messages, ephemeris messages and conjunction data messages are parsed and checked: per-line checksums, units, epochs, identifiers, eccentricity and mean motion. Duplicates and stale records are flagged. The original file is kept with its SHA-256 hash, separately from the normalised data."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Propagation."
        }), " SGP4 converts each element set into position and velocity on a uniform time grid, in the TEME frame. Every output records its epoch, units, frame, propagator version and input hash."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Conservative pruning."
        }), " A perigee and apogee test removes pairs that cannot approach within the screening distance. A spatial query then uses a radius bounded by the sampling interval, so a pair is not lost between two grid times. The pruning is configured not to remove any pair that the propagated states say could come within the screening distance."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Relational features."
        }), " For each surviving pair, the model reads ten consecutive samples of twelve features: relative position, relative velocity, range, relative speed, range rate, linear time to closest approach, linear miss distance, and the age of the older element set. Absolute coordinates are not used."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Neural triage."
        }), " Two stacked LSTM layers of 64 and 32 units, dropout, and dense layers produce one encounter-risk score. Training uses a class-weighted focal loss because hazardous encounters are rare, and the decision threshold is chosen on validation data at a target recall."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Refinement, not replacement."
        }), " High-scoring pairs are refined first. Refinement finds the time of closest approach by locating range-rate sign changes and solving inside each bracket. Low-scoring pairs go to a deferred queue and are still refined; a random sample of that queue is always processed so the model's miss rate can be measured in operation."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Risk, only when it is defined."
        }), " A probability of collision is computed only when covariance and hard-body radii exist and the covariance matrices pass a symmetry and positive-semidefiniteness check. Otherwise the system returns an explicit insufficient-data status. The risk score is never derived from the triage score."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The same exported model runs on a laptop, in the cloud, and on a single-board computer with no GPU. In a hybrid deployment the edge node triages locally and sends only flagged pairs to the cloud for refinement and archiving. The interface shows the score and the physical quantities under separate labels, so one cannot be mistaken for the other."
    }), "\n", _jsx(_components.h2, {
      children: "Results so far"
    }), "\n", _jsx(_components.p, {
      children: "On a held-out set of encounters that was not used for training or threshold selection, the neural triage stage reached approximately 95% precision, approximately 95% accuracy and recall above 97% for hazardous encounters."
    }), "\n", _jsx(_components.p, {
      children: "That is a result about ranking, not about collision prediction. Every pair the score selects is refined deterministically before a miss distance is reported, and the probability of collision is computed separately. The held-out set is described in the current manuscript; its size, composition and split are not claimed here until the evaluation protocol is published."
    }), "\n", _jsx(_components.h2, {
      children: "Data and sources"
    }), "\n", _jsx(_components.p, {
      children: "Public two-line element sets and conjunction data messages. The system is not affiliated with CelesTrak or Space-Track, and listing them implies no endorsement."
    }), "\n", _jsx(_components.h2, {
      children: "Limitations and open questions"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "The evaluation is not independently reproduced, and the held-out set has not been published."
      }), "\n", _jsx(_components.li, {
        children: "Public element sets carry limited accuracy. A lower false-alert rate has not been demonstrated against an operational baseline."
      }), "\n", _jsx(_components.li, {
        children: "Without covariance and hard-body data, the system cannot report a probability of collision. It says so, but that limits what it can support."
      }), "\n", _jsx(_components.li, {
        children: "The three-dimensional view and the manoeuvre workspace are analysis tools. The workspace has no interface to spacecraft command systems, and nothing here is flight-certified."
      }), "\n", _jsx(_components.li, {
        children: "Catalogue-scale performance on low-cost hardware is not yet measured. The model is small enough to run there; that is not the same as a benchmark."
      }), "\n", _jsx(_components.li, {
        children: "Optical, radar and radio-frequency observations are not fused yet. The pipeline currently starts from element sets."
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "Roadmap"
    }), "\n", _jsx(_components.p, {
      children: "Publish the evaluation protocol and a reproducible baseline, then run the full public catalogue on edge hardware and report the real latency and false-alert behaviour. Until those numbers exist, this page describes a method and one held-out result, not an operational system."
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
