## 2. Literature and critical review
@copy c1 2. Literature and critical review

## 2.1 Why discovery, and why it is hard to settle
@copy c1 2.1 Why discovery, and why it is hard to settle

## 2.2 Representing an inventory
@copy c1 2.2 Representing an inventory

## 2.3 Existing discovery and detection tools
@copy c1 2.3 Existing discovery and detection tools

## 2.4 How detectors have been evaluated
@copy c1 2.4 How detectors have been evaluated

## 2.5 Measurement and pilot-study method
@copy c1 2.5 Measurement and pilot-study method

## 2.6 The gap and the bounded contribution
@copy c1 2.6 The gap and the bounded contribution

## 2.7 Conceptual foundation
This section states the ideas that the later chapters rely on, so that each can be tested against the records.

**An inventory is a model of a system, and a tool is an instrument.** A reference inventory is a finite set of items, each naming a cryptographic operation or material in a stated file. A discovery tool maps a file to a set of findings. Scoring a tool compares the two sets. Both sides are measurements: the inventory is made by a person reading code, and the tool by a rule matching syntax. Construct validity (Cronbach and Meehl, 1955)† applies to both. The inventory is a criterion that is itself fallible, which is why the thesis checks the answer key as well as the tool.

**A pattern rule is a predicate over syntax, not a statement about behaviour.** A rule of the kind Semgrep uses describes a shape of code and some constraints on the parts of that shape. It reports an expression when the expression has the shape. It does not execute the code, follow a value through a variable (unless a rule is written to), or know what an API does. Cryptography that is present in the code but written in a different shape is therefore invisible to that rule, whatever the algorithm. Section 3.4 states this as a small formal model, and Section 6.3 tests it.

**A zero is a censored observation.** A count of zero says that no expression matched. It does not say why. At least three situations produce it: the tool did not work, the code has nothing the rule describes, or the code has what the rule describes in a shape the rule does not match. A reading of a zero is only as good as the controls that separate these. The same logic gives the rule that a control must have the same code shape as the code it vouches for: a control of another shape shows that the tool can fire, not that it will fire here.

**The unit of counting defines the quantity.** Recall is a ratio, and its denominator is the number of things the inventory lists. If the inventory lists lines, the denominator counts lines; if it lists operations, it counts operations; if it lists assets, it counts assets. The numerator must be in the same unit. The same tool can therefore score 0.75, 0.86 or 0.95 on the same benchmark, as the Crypsy authors' three F1 values show (Näther and Hirsch, 2026)†. A score is meaningful only together with its unit.

**Agreement is not correctness.** When two people mark the same code, their agreement can be measured, for example with Cohen's kappa, which removes the agreement expected by chance. High agreement says the instruction is clear enough to be followed alike; it does not say the answer is right, and if the two people share assumptions it can be high and wrong. Independence is what makes agreement informative, and in this project the independence is limited (Section 6.4).

**A feasibility study tests a procedure and not an effect.** Following Lancaster et al. (2004), Thabane et al. (2010) and Eldridge et al. (2016)†, the study asks whether the procedure can run, repeat and be interpreted, and it does not estimate how well any tool performs. Its findings are therefore counts and observations with their limits, and they do not support statistical claims about tools.

**Traceability is part of the method.** Because an AI assistant produced parts of the record and a second person produced others, each result is tied to who produced it, with what tool version and inputs, and what has and has not been checked by me. The labels R, P and RV (Section 4.6), the ledgers and the evidence index are the means.
