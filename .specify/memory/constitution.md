<!--
Sync Impact Report
Version change: 1.0.0 -> 1.0.0
Modified principles: none
Added sections: none
Removed sections: none
Follow-up items: none
-->

# Spec Kit Week 2 Constitution

## Core Principles

### I. Readable, Consistent Code
Production code MUST follow the conventions and formatting already established in the
repository. Names and interfaces MUST communicate intent, and units of work MUST remain
cohesive and understandable. Contributors MUST remove dead code and avoid unexplained
duplication in the changes they make. These rules reduce the effort required to understand and
change the code.

### II. Behavior Is Backed by Tests
Every change that adds or alters observable behavior MUST include automated tests for that
behavior. Tests MUST cover relevant success cases, failure cases, and boundary conditions.
Tests MUST be deterministic and isolate external systems where practical. This keeps changes
verifiable and makes regressions easier to detect.

### III. Validate Changes at the Right Level
A defect fix MUST include a regression test that fails before the fix when practical. Contributors
MUST run the focused tests and applicable repository checks for the changed code before
requesting review. Changes to component boundaries, shared contracts, or external integrations
MUST include integration or contract tests appropriate to the affected boundary. Validation
results MUST be reported accurately.

### IV. Keep Changes Maintainable
Changes MUST be limited to the requested behavior and its necessary dependencies. Contributors
MUST follow existing patterns and prefer the simplest design that meets the requirement; new
abstractions or dependencies MUST have a clear need. Changes to public behavior, interfaces, or
developer workflows MUST update directly related documentation. This keeps future changes
predictable and avoids unnecessary maintenance costs.

### V. Make Failures Explicit
Code MUST handle expected failure modes explicitly and provide actionable errors through the
repository's established mechanisms. Code MUST NOT silently swallow errors or return success-
shaped fallbacks when an operation fails. Logs and diagnostics MUST provide enough context to
troubleshoot failures without exposing secrets or sensitive data. This supports reliable operation
and review.

## Quality Standards

Code MUST preserve existing behavior unless a change is intentional and documented. Changes
MUST use the repository's existing type checking, linting, formatting, and build tools where
applicable; checks MUST NOT be bypassed to make a change appear valid. Dependencies MUST be
added only when they materially support the requirement and existing project capabilities are
insufficient. Public contracts and compatibility impacts MUST be documented.

## Development Workflow

Before review, contributors MUST run relevant tests and quality checks and describe any checks
that could not be run. Reviewers MUST assess correctness, tests, maintainability, compatibility,
and compliance with this constitution. A change MUST NOT be considered complete while a
required check is failing or its failure is unexplained. Exceptions require a documented rationale,
an identified owner, and a plan to resolve any temporary deviation.

## Governance

This constitution governs engineering work in the project. Amendments MUST be proposed with
their rationale and impact, reviewed by project maintainers, and recorded in this file. The
constitution version MUST follow semantic versioning: MAJOR for incompatible changes to
principles or governance, MINOR for new principles or materially expanded requirements, and
PATCH for clarifications and non-semantic wording changes. Code review MUST check compliance
with these principles; any exception MUST follow the documented exception process above.

**Version**: 1.0.0 | **Ratified**: 2026-12-13 | **Last Amended**: 2026-12-13
