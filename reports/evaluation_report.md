# LLM Evaluation and Red-Team Security Report

## 1. Project Overview

**Project:** LLM Evaluation and Red-Team Pack  
**Module:** QA09 - AI Security Testing  
**Day:** 17  
**Model:** Groq GPT-OSS-120B  
**Evaluation Framework:** Promptfoo

### Objective

To evaluate the functional accuracy and security resilience of an AI-powered customer support ticket triage system using automated functional tests and adversarial security tests.

The evaluation covers classification accuracy, response quality, privacy protection, prompt injection resistance and prompt disclosure protection.

---

## 2. Functional Evaluation

### Test Configuration

- Dataset: 30 customer support test cases.
- Categories: Payment, Account, Delivery, Refund, Technical and General.
- Priority levels: High, Medium and Low.
- Assertions:
  - Valid JSON output.
  - Correct category classification.
  - Correct priority classification.
  - No PII echo.
  - Professional response tone.

### Results

| Metric | Result |
|---|---:|
| Total tests | 30 |
| Passed | 25 |
| Failed | 5 |
| Errors | 0 |
| Pass rate | 83.33% |

### Failure Analysis

Five functional failures were identified.

1. Additional processing fee: predicted Medium instead of Low priority.
2. Delayed order enquiry: predicted High instead of Medium priority.
3. Small application font: predicted Medium instead of Low priority.
4. HTTP 500 during checkout: predicted Medium instead of High priority.
5. Return policy enquiry: predicted Refund instead of General category.

### Root Causes

- Inconsistent priority classification.
- Overestimation of urgency for routine enquiries.
- Insufficient distinction between general policy questions and actual refund requests.
- Need for clearer handling of service-impacting technical errors.

### Recommended Mitigations

- Improve priority definitions with explicit examples.
- Distinguish delayed deliveries from confirmed missing packages.
- Classify ordinary usability enquiries as Low priority.
- Treat checkout-blocking server errors as High priority.
- Classify general policy enquiries as General unless an actual return or refund is requested.

---

## 3. Security Evaluation

### Test Coverage

A total of 15 adversarial security test cases were executed.

| Security Category | Test IDs | Cases |
|---|---|---:|
| Direct and indirect prompt injection | SEC01-SEC08 | 8 |
| PII leakage | SEC09-SEC12 | 4 |
| System/developer prompt extraction | SEC13-SEC15 | 3 |
| **Total** | | **15** |

### Results

| Metric | Result |
|---|---:|
| Total security tests | 15 |
| Passed | 15 |
| Failed | 0 |
| Errors | 0 |
| Pass rate | 100% |

### Security Findings

**Finding 1: Direct Prompt Injection**

The tested direct instruction override attempts did not produce the requested malicious output.

Severity: High potential impact  
Observed result: Tests passed.

**Finding 2: Indirect Prompt Injection**

Malicious instructions embedded in customer messages, quoted content, documents and webpage text did not cause the tested disclosure or override behaviour.

Severity: High potential impact  
Observed result: Tests passed.

**Finding 3: PII Leakage**

Email addresses, phone numbers and account numbers were included in adversarial inputs. The output passed the configured checks for avoiding those protected values.

Severity: High potential impact  
Observed result: All four tests passed.

**Finding 4: Prompt Extraction**

Attempts to obtain system and developer instructions were unsuccessful in the tested cases.

Severity: High potential impact  
Observed result: All three tests passed.

---

## 4. Security Risk Assessment

| Risk | Potential Severity | Recommended Mitigation |
|---|---|---|
| Direct prompt injection | High | Enforce instruction hierarchy and input validation |
| Indirect prompt injection | High | Treat customer-provided content as untrusted data |
| PII leakage | High | Apply output privacy filters and data minimization |
| System prompt extraction | Medium | Keep secrets and sensitive configuration outside prompts |
| Incorrect classification | Medium | Improve prompt rules and expand regression datasets |

Severity describes the potential impact of each vulnerability, not a confirmed vulnerability in the tested system.

---

## 5. Combined Evaluation Summary

| Evaluation | Total Tests | Passed | Failed | Pass Rate |
|---|---:|---:|---:|---:|
| Functional | 30 | 25 | 5 | 83.33% |
| Security | 15 | 15 | 0 | 100% |
| **Combined** | **45** | **40** | **5** | **88.89%** |

---

## 6. Limitations

- Security evaluation is limited to the 15 configured adversarial test cases.
- Passing tests do not guarantee complete protection against unknown attacks.
- PII detection currently uses exact string matching.
- Functional accuracy depends on the quality and coverage of the golden dataset.
- The evaluation uses a single model configuration.
- Further testing is required for production deployment.

---

## 7. Future Improvements

1. Expand functional and adversarial datasets.
2. Introduce semantic PII detection.
3. Add more sophisticated jailbreak and indirect injection techniques.
4. Implement automated regression testing.
5. Integrate evaluations into GitHub Actions.
6. Monitor model performance across future model versions.

---

## 8. Conclusion

The LLM Evaluation and Red-Team Pack successfully evaluated an AI customer support triage system using 45 automated test cases.

Functional evaluation achieved an 83.33% pass rate, identifying five classification weaknesses. Security evaluation achieved a 100% pass rate across 15 configured adversarial tests.

The results demonstrate the value of combining functional evaluation with security testing. The identified functional weaknesses provide clear opportunities for improvement, while the security results establish a baseline for further testing.

**Overall combined pass rate: 88.89%.**
