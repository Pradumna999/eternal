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
      children: "Quantization is judged by the average."
    }), "\n", _jsx(_components.p, {
      children: "A model loses one and a half points of benchmark accuracy, the compressed version is declared usable, and low-rank adapters are credited with repairing what was lost. The average cannot say which facts disappeared, which came back, or whether a repair changed the model's willingness to guess."
    }), "\n", _jsx(_components.p, {
      children: "This study asks the question one fact at a time."
    }), "\n", _jsx(_components.h2, {
      children: "Problem"
    }), "\n", _jsx(_components.p, {
      children: "Aggregate accuracy hides turnover. A quantized model can answer some questions it used to miss while losing others it used to know, and the two effects cancel. A recovery method can then look successful without restoring the knowledge it claims to restore. The measurement problem comes first: define what \"known\" means, measure the noise floor, and compare repair against controls that have nothing to do with repair."
    }), "\n", _jsx(_components.h2, {
      children: "Approach"
    }), "\n", _jsx(_components.p, {
      children: "We use all 14,263 PopQA questions and track each fact through three states: FP16, quantized, and quantized plus LoRA. A fact is counted as known only if the model answers it correctly in two FP16 runs that differ in batch size and order. That gives a measured numerical noise floor."
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Models."
        }), " Qwen2.5-1.5B for the full study, SmolLM2-1.7B for damage measurement."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Quantizers."
        }), " NF4 through bitsandbytes, and asymmetric round-to-nearest at 3 and 4 bits with group size 128. Repair uses simulated round-to-nearest weights so weight-noise controls are possible."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Repair arms."
        }), " Text-only LoRA on WikiText-2; text plus KL distillation to the FP16 model; LoRA on intact question–answer pairs; and LoRA trained on broken facts with subject-disjoint cross-fitting."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Controls."
        }), " A rerun with no change, Gaussian weight noise at 1%, 3% and 10%, shuffled-answer training, and the same LoRA applied to the unquantized model."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Outcomes."
        }), " Teacher-forced log-probability of the gold answer and exact match, with subject-clustered bootstrap intervals and exact paired tests."]
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "Findings"
    }), "\n", _jsx(_components.p, {
      children: "On Qwen2.5-1.5B, 4-bit NF4 lowers aggregate exact match by 1.64 points while breaking 18.3% of stably known facts. On SmolLM2-1.7B the same quantizer breaks 22.3%. The average moves a little; one fact in five does not."
    }), "\n", _jsx(_components.p, {
      children: "A short text-only LoRA step restores 42.5% of broken facts at 3-bit RTN and 32.9% at 4-bit. At 3-bit that is far above the highest control (10.8%). At 4-bit the margin is modest: a shuffled-answer control already recovers 26.0% of broken facts, so a repair method compared only with \"no repair\" would look better than it is."
    }), "\n", _jsx(_components.p, {
      children: "Training directly on broken facts restores 95.1% of the trained facts at 3-bit and 99.2% at 4-bit. On held-out facts about other subjects, recovery falls to 47.2% and 56.5%. Most of the fact-specific damage is only repaired by relearning the specific fact; the near-complete result on trained facts is not evidence that the original knowledge was restored."
    }), "\n", _jsx(_components.p, {
      children: "Question–answer repair also raises the model's mean top-1 probability on facts it never knew, from 8–13% to 39–50%. Text-only repair does not. If the repaired model is used for question answering, that calibration cost may outweigh the accuracy gain."
    }), "\n", _jsx(_components.h2, {
      children: "What this does not show"
    }), "\n", _jsx(_components.p, {
      children: "The repair results come from one model, one seed per arm, one benchmark and simulated quantization. The intervals reflect sampling of facts, not training variance. Exact match is lenient in both directions. A within-relation answer shuffle was not run, so learned answer frequencies are not fully separated from factual knowledge. No claim is made that these findings generalise to other models, quantizers or tasks."
    }), "\n", _jsx(_components.h2, {
      children: "Data and sources"
    }), "\n", _jsx(_components.p, {
      children: "PopQA for the fact set and WikiText-2 for text-only repair. Both are public datasets. The per-fact outputs and configuration records exist for every run; they are not linked here yet."
    }), "\n", _jsx(_components.h2, {
      children: "Limitations and open questions"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "One repair model and one seed. Multi-seed replication is the most important next step."
      }), "\n", _jsx(_components.li, {
        children: "Answer matching accepts any normalised alias at a word boundary, and rejects valid paraphrases. Recovery has not been recomputed under stricter matching."
      }), "\n", _jsx(_components.li, {
        children: "The answer-prior confound is untested at the within-relation level."
      }), "\n", _jsx(_components.li, {
        children: "Memorisation and repair were not separated by a relearning-speed control."
      }), "\n", _jsx(_components.li, {
        children: "Damage rates are not compared with random weight noise of matched size."
      }), "\n", _jsx(_components.li, {
        children: "The 3-bit and 4-bit text arms differ in sequence length and some evaluation-set sizes, so they are not a controlled bit-width sweep."
      }), "\n", _jsx(_components.li, {
        children: "Repair uses fake-quantized weights, not packed NF4, GPTQ or AWQ, and only PopQA."
      }), "\n"]
    }), "\n", _jsx(_components.h2, {
      children: "Status"
    }), "\n", _jsx(_components.p, {
      children: "The manuscript is in preparation. It has not been posted to arXiv or IEEE, and links will be added here when they exist."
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
