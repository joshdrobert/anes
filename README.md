# Tidal Arc

- [Simplified Apfel score](simplified-apfel-score/index.html)
- [Mean arterial pressure](mean-arterial-pressure/index.html)
- [Driving pressure](driving-pressure/index.html)
- [PaO₂/FiO₂ ratio](pao2-fio2-ratio/index.html)
- [Minute ventilation](minute-ventilation/index.html)
- [Dynamic compliance](dynamic-compliance/index.html)

# Anesthesiology

[Open the calculator site](https://joshdrobert.github.io/anes/). All calculations use the inputs on this page. No account, remote model or server-side computation is required.

## Reproduce the examples

Open index.html, select a measure and choose Try example. Use Start blank before entering new values.

### [Simplified Apfel score](https://joshdrobert.github.io/anes/#simplified-apfel-score)

Count predictors of postoperative nausea and vomiting in adults undergoing general anesthesia.

One point per predictor

Female sex (yes/no) = 1.0 · Nonsmoker (yes/no) = 1.0 · Prior postoperative nausea or vomiting, or motion sickness (yes/no) = 0.0 · Postoperative opioids anticipated (yes/no) = 1.0 → 3.0 points

The original cohorts received inhalational anesthesia without antiemetic prophylaxis. The score does not give an individual probability.

[A simplified risk score for predicting postoperative nausea and vomiting: conclusions from cross-validations between two centers.](https://pubmed.ncbi.nlm.nih.gov/10485781/) · Apfel et al., abstract results, four predictors in the cross-validated model

### [Mean arterial pressure](https://joshdrobert.github.io/anes/#mean-arterial-pressure)

Approximate mean arterial pressure from systolic and diastolic readings.

Diastolic pressure + (systolic − diastolic pressure) / 3

Systolic pressure (mmHg) = 122.0 · Diastolic pressure (mmHg) = 74.0 → 90.0 mmHg

Use pulsatile readings from the same cycle. Rapid heart rates and unusual waveforms reduce accuracy.

[Cardiac structure and function in humans: a new cardiovascular physiology laboratory.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3747785/) · Table 1, mean arterial blood pressure equation

### [Driving pressure](https://joshdrobert.github.io/anes/#driving-pressure)

Calculate the respiratory system driving pressure during passive ventilation.

Plateau pressure − total PEEP

Plateau pressure (cmH₂O) = 23.0 · Total PEEP (cmH₂O) = 8.0 → 15.0 cmH₂O

Use a valid inspiratory hold and include intrinsic PEEP. Active breathing can distort the measurement.

[Driving Pressure and Transpulmonary Pressure: How Do We Guide Safe Mechanical Ventilation?](https://pmc.ncbi.nlm.nih.gov/articles/PMC6639048/) · Driving pressure definition accompanying Figure 1

### [PaO₂/FiO₂ ratio](https://joshdrobert.github.io/anes/#pao2-fio2-ratio)

Relate arterial oxygen tension to the inspired oxygen fraction during anesthesia.

PaO₂ / FiO₂

Arterial PaO₂ (mmHg) = 112.0 · FiO₂ (fraction) = 0.4 → 280.0 mmHg

Use the FiO₂ at arterial sampling. PEEP and changes in ventilation affect the ratio.

[Nonlinear Imputation of Pao2/Fio2 From Spo2/Fio2 Among Patients With Acute Respiratory Distress Syndrome.](https://pmc.ncbi.nlm.nih.gov/articles/PMC4980543/) · Background, arterial oxygenation ratio used in acute respiratory distress syndrome

## Scope of verification

Example arithmetic and browser behavior are software checks. Clinical performance, usability with practicing physicians and effects on patient outcomes have not been established for this implementation.
