# Security status — development only

PQC addresses harvest-now-decrypt-later risks but does not replace basic hygiene. The hybrid envelope and signature helpers use noble libraries; they are not a FIPS-validated module. Do not collect real beneficiary data until independent review and integration tests pass. Node/JS zeroization is best effort. Session authentication currently uses opaque random tokens, not PQ signatures; large PQ signatures are unsuitable for ordinary cookie size limits. SLH-DSA is exposed as a library primitive, not integrated into archival workflows. FN-DSA and HQC are migration candidates; verify standard status before adoption.

| STRIDE                 | Control / remaining work                                                       |
| ---------------------- | ------------------------------------------------------------------------------ |
| Spoofing               | Argon2id, TOTP, short opaque sessions; passkeys and replay prevention pending  |
| Tampering              | Hybrid AEAD with record binding; signed audit trail pending                    |
| Repudiation            | Request IDs; durable signed audit pending                                      |
| Information disclosure | Encrypted requests, no PII in admin list; secret manager and retention pending |
| Denial of service      | In-memory rate limits, body cap; distributed limits and bot protection pending |
| Elevation              | Admin role check; granular RBAC pending                                        |

Rotation: generate a new key with a unique ID, prepend to keyring, retain old keys for reads. Re-encryption and retirement require an audited migration. Do not log key generation output or store keys in Git. No upload or remote-fetch endpoint is enabled. Origin checks and JSON-only mutations mitigate CSRF for same-origin deployment. Production TLS, CSP nonces, monitoring, backup restore, incident response and privacy workflows remain launch blockers.
