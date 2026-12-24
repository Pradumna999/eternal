import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    a: "a",
    h2: "h2",
    h3: "h3",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "Amorphous and glassy materials hold a quiet problem."
    }), "\n", _jsx(_components.p, {
      children: "Crystals repeat. Their atoms sit in a pattern that can be described by a small unit cell and extended in every direction. Glasses do not repeat. Their atoms form a disordered network with no long-range order, and their properties depend on how that network formed and how it relaxes. Understanding and predicting those properties is computationally demanding, especially across large systems and many configurations."
    }), "\n", _jsx(_components.p, {
      children: "Machine-learning interatomic potentials (MLIPs) offer a promising direction. An MLIP learns atomic interactions from reference calculations and then accelerates atomistic simulation. Eternal Labs intends to explore this intersection of computational materials science, atomistic simulation and machine learning."
    }), "\n", _jsx(_components.h2, {
      children: "Problem"
    }), "\n", _jsx(_components.p, {
      children: "First-principles calculations can be accurate and expensive. Exploring a large disordered cell, or many candidate structures, quickly becomes a computational problem rather than only a scientific one. An MLIP can lower that cost, but only if it keeps the physics that matters."
    }), "\n", _jsx(_components.p, {
      children: "Glasses are a hard test. They have no long-range order, relax slowly and depend on thermal history. A potential trained mostly on crystals can fit ordered structures well and still fail in the disordered state. The question is not only whether a model runs quickly, but whether it reproduces local environments, structure, mechanical response and thermal behaviour closely enough to be useful."
    }), "\n", _jsx(_components.p, {
      children: "This is a proposed research direction. The Core Team has not opened the project. There are no data, code, trained models, results, partner laboratories or team assignments yet."
    }), "\n", _jsx(_components.h2, {
      children: "Status"
    }), "\n", _jsx(_components.p, {
      children: _jsx(_components.strong, {
        children: "Proposed research / future scope — not active."
      })
    }), "\n", _jsx(_components.p, {
      children: "This record describes an intended programme and an initial research framework. It is not a finished design. Candidate material families and model architectures listed below are directions to evaluate, not commitments."
    }), "\n", _jsx(_components.h2, {
      children: "Research objectives"
    }), "\n", _jsx(_components.p, {
      children: "If approved, the programme would aim to:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Investigate suitable machine-learning interatomic potential architectures for amorphous and glassy systems."
      }), "\n", _jsx(_components.li, {
        children: "Explore generation and preparation of representative amorphous atomic structures."
      }), "\n", _jsx(_components.li, {
        children: "Identify suitable computational reference datasets and, where feasible, generate reference calculations."
      }), "\n", _jsx(_components.li, {
        children: "Train and evaluate potential models on relevant atomic configurations."
      }), "\n", _jsx(_components.li, {
        children: "Study whether models generalise across different local atomic environments and structural configurations."
      }), "\n", _jsx(_components.li, {
        children: "Investigate structural and physical-property predictions."
      }), "\n", _jsx(_components.li, {
        children: "Evaluate model uncertainty and out-of-distribution behaviour."
      }), "\n", _jsx(_components.li, {
        children: "Develop reproducible workflows for computational materials discovery."
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "Proposed technical workflow"
    }), "\n", _jsx(_components.p, {
      children: "The following is an initial framework, not a finalised implementation."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 1 — Material and research selection"
    }), "\n", _jsx(_components.p, {
      children: "Identify suitable material families and narrow the initial scientific problem. Candidate areas to evaluate include amorphous silicon, oxide glasses, chalcogenide glasses and metallic glasses. These are candidate directions, not confirmed commitments. Selection would depend on scientific relevance, available reference data, computational feasibility and team expertise."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 2 — Atomic structure generation"
    }), "\n", _jsx(_components.p, {
      children: "Investigate techniques for creating representative disordered structures, potentially including molecular dynamics melt-quench simulations and other suitable structure-generation methods. Record how each structure was prepared, because thermal history can change the structure that is studied."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 3 — Reference calculations and dataset preparation"
    }), "\n", _jsx(_components.p, {
      children: "Investigate available datasets and reference calculations, potentially using density functional theory (DFT). Prepare atomic configurations with appropriate metadata, energies, forces and stress information where available. Check dataset licensing and redistribution limits before any public release."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 4 — MLIP development"
    }), "\n", _jsx(_components.p, {
      children: "Evaluate suitable machine-learning potential architectures. Possible architectures to investigate include MACE, NequIP and Allegro, subject to compatibility, scientific suitability and licensing review. The project would not commit to a specific architecture before that review."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 5 — Training and validation"
    }), "\n", _jsx(_components.p, {
      children: "Investigate energy prediction errors, force prediction errors, stress prediction errors where applicable, structural descriptors, radial distribution functions, coordination environments, molecular dynamics stability, and transferability and generalisation."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 6 — Scientific evaluation"
    }), "\n", _jsx(_components.p, {
      children: "Assess whether the resulting potentials reproduce relevant material structures and properties against suitable reference calculations and scientific literature. Report failures and out-of-distribution behaviour, not only average error."
    }), "\n", _jsx(_components.h3, {
      children: "Stage 7 — Reproducibility"
    }), "\n", _jsx(_components.p, {
      children: "Develop documented workflows, evaluation scripts, datasets and research reports so that another person can repeat the work and check the conclusions."
    }), "\n", _jsx(_components.h2, {
      children: "Potential research deliverables"
    }), "\n", _jsx(_components.p, {
      children: "These are intended deliverables, not existing achievements:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Reproducible dataset preparation workflows."
      }), "\n", _jsx(_components.li, {
        children: "Documented atomic structure generation procedures."
      }), "\n", _jsx(_components.li, {
        children: "Baseline MLIP training and evaluation pipelines."
      }), "\n", _jsx(_components.li, {
        children: "Scientific validation reports."
      }), "\n", _jsx(_components.li, {
        children: "Visualisation tools for amorphous structures."
      }), "\n", _jsx(_components.li, {
        children: "Research notebooks and technical documentation."
      }), "\n", _jsx(_components.li, {
        children: "Potential future research publications, subject to meaningful results."
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "Who can contribute"
    }), "\n", _jsx(_components.p, {
      children: "This direction would welcome people with interests or skills in materials science, computational chemistry, computational physics, molecular dynamics, machine learning and deep learning, scientific computing, Python and numerical programming, and scientific visualisation."
    }), "\n", _jsx(_components.p, {
      children: "A contributor does not need expertise in every area. Curiosity, careful work and willingness to document limitations matter more than a long list of skills."
    }), "\n", _jsx(_components.h2, {
      children: "Limitations and open questions"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "No work has started. Nothing on this page is a result, a benchmark or a performance claim."
      }), "\n", _jsx(_components.li, {
        children: "Candidate material systems are possibilities only, not confirmed commitments."
      }), "\n", _jsx(_components.li, {
        children: "Reference calculations are expensive; compute availability and data licensing could limit scope."
      }), "\n", _jsx(_components.li, {
        children: "MLIP architectures have different data needs, licensing terms and hardware requirements. None has been selected."
      }), "\n", _jsx(_components.li, {
        children: "Transfer from crystals to disordered structures is unproven for this intended use and must be measured."
      }), "\n", _jsx(_components.li, {
        children: "Uncertainty and out-of-distribution behaviour are hard to estimate reliably and need explicit evaluation."
      }), "\n", _jsx(_components.li, {
        children: "There is no partner laboratory. Any experimental comparison would require a separate, documented arrangement."
      }), "\n", _jsx(_components.li, {
        children: "The scope may change after the Core Team reviews feasibility and available contributors."
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "How to get involved"
    }), "\n", _jsxs(_components.p, {
      children: ["Bring your interest and relevant background through the ", _jsx(_components.a, {
        href: "/contact",
        children: "contact page"
      }), " or review ", _jsx(_components.a, {
        href: "/careers",
        children: "open roles"
      }), ". Projects and research directions are decided by the Core Team, and accepted contributors receive a defined role before work begins. You can also bring a specific research question to the Core Team for review."]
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
