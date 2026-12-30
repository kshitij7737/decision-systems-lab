# Decision Systems Lab

Two working, dependency-free browser experiments on decision-making under uncertainty.

| Project | Question | Reproducibility |
| --- | --- | --- |
| [ReviewGate](ai-review/) | When should a classifier abstain and route a case for review? | Seeded synthetic binary cases, threshold sweep, group coverage/accuracy, configurable costs, CSV export |
| [DemandLab](inventory/) | Which simple forecasting baseline produces useful inventory decisions? | Seeded daily series, rolling one-step forecasts, MAE/RMSE/WAPE, shortage/holding cost, CSV export |

## Run locally

Requires Node 18+ for tests and Python 3 for the static server. No packages, credentials, or external data needed.

```sh
npm test
npm run serve
```

Open http://localhost:8000. Each project has sliders, charts, summary metrics and downloadable CSV results. Browser modules require HTTP rather than opening files directly.

## Methodology

ReviewGate generates 1,200 Bernoulli-labelled cases with a latent probability, noise and a group-specific score shift. The confidence of a binary decision is max(score, 1-score). A threshold controls automatic coverage; selective accuracy uses only accepted cases. The cost model assumes error-free human review and assigns cost only to human review or accepted errors. It is demonstrative, not evidence about a real classifier or population.

DemandLab generates 154 days with trend, weekly seasonality, noise and occasional shocks. After 84 initial observations, each test-day forecast uses only earlier observations. Four baselines are compared on identical 70-day evaluation windows. Orders are forecast plus a configurable buffer (rounded up). Cost counts unmet units and excess units per day, assuming same-day supply and no carryover. The lowest observed cost is descriptive; it must be validated on new held-out data before deployment.

## Verification

Eight automated tests cover deterministic generation, cost arithmetic, abstention boundaries, monotonic coverage, leakage prevention, constant-series forecasts, safety-buffer behavior and invalid inputs.

## Attribution and limitations

These educational portfolio prototypes were generated with AI assistance (ChatGPT) for Kshitij Taluja. No real customer, clinical, student or employer data is used. The implementation and generated results are available for review, modification and learning. No claims of independent authorship, production use, or real-world model performance are made.
