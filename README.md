<div align="center">

# Andy Freeman

**AI engineer and solutions architect**

I build reliable software that uses AI with clear controls, practical testing,
and alignment with real business needs.

[![Portfolio](https://img.shields.io/badge/Portfolio-View_site-33b1ff?style=flat-square)](https://tafreeman.github.io/tafreeman/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-engineer--af-33b1ff?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/engineer-af/)
[![GitHub](https://img.shields.io/badge/GitHub-tafreeman-33b1ff?style=flat-square&logo=github&logoColor=white)](https://github.com/tafreeman)

</div>

## Selected public work

| Project | What it demonstrates | Links |
|---|---|---|
| **agentic-evalkit** | Grades AI agent output against checks you define, and writes up the evidence behind each score. | [Documentation](https://tafreeman.github.io/agentic-evalkit/) · [Repository](https://github.com/tafreeman/agentic-evalkit) · [Latest release](https://github.com/tafreeman/agentic-evalkit/releases/latest) |
| **Agentic Runtime Platform** | Runs multi-agent LLM workflows defined in YAML, with fail-closed approval checks on high-impact tool calls and automatic failover when a provider goes down. | [Documentation](https://tafreeman.github.io/agentic-runtime-platform/) · [Repository](https://github.com/tafreeman/agentic-runtime-platform) |
| **ExecutionKit** | A Python library of LLM calling patterns — voting, retry-and-refine, tool loops, structured output — with no dependencies outside the standard library. | [Documentation](https://tafreeman.github.io/executionkit/) · [Repository](https://github.com/tafreeman/executionkit) |
| **Financial Scenario Engine** | A local what-if simulator for project budgets: an AI reads your question, and tested code does all the math. | [Documentation](https://tafreeman.github.io/financial-scenario-engine/) · [Overview page](https://tafreeman.github.io/financial-scenario-engine/overview/) · [Repository](https://github.com/tafreeman/financial-scenario-engine) |
| **GroundKit** | Local search over your own documents: every result cites its source and exact character range, and you can re-check the cited text against the source. | [Documentation](https://tafreeman.github.io/groundkit/) · [Repository](https://github.com/tafreeman/groundkit) |

Also: [One Token Explainers](https://tafreeman.github.io/one-token-explainers/) follows a token from training and inference to the streamed reply, with a synchronized 3D diagram and interactive component labs. [Source](https://github.com/tafreeman/one-token-explainers).

## How I approach AI systems

- Operators should be able to see what a system costs and how well it performs.
- Core behavior should be repeatable: the same input should give the same result.
- AI output should be checked, not trusted by default.
- A change to a prompt, the system, or the model can change results. Build and run evaluations (repeatable tests of AI output) before making the change.
- Use deterministic code (code that always gives the same answer) where it can do the job, and AI where it works better.
- AI models and services keep changing, so the software around them should stay easy to maintain.

The [portfolio site](https://tafreeman.github.io/tafreeman/) shows the projects in the table above, with links to each one's source and its docs or overview page. This repository also holds the site's source; [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) explains how it is built.

---

<div align="center">

[Connect on LinkedIn](https://www.linkedin.com/in/engineer-af/) · [Browse all public repositories](https://github.com/tafreeman?tab=repositories)

</div>
