# Specification

## Summary
**Goal:** Fix infinite loading by automatically granting authenticated Internet Identity users the "user" permission without requiring an admin token in the URL.

**Planned changes:**
- Update backend access control so any authenticated (non-anonymous) caller is idempotently auto-assigned the "user" permission, without granting admin and without affecting anonymous callers.
- Update frontend actor initialization to stop relying on the URL hash parameter `caffeineAdminToken` for normal users and avoid calling `_initializeAccessControlWithSecret` with an empty token.
- Ensure authenticated flows (e.g., Dashboard and profile fetch in Onboarding/Settings) load successfully without `caffeineAdminToken` present.

**User-visible outcome:** After logging in with Internet Identity, users can access authenticated pages and protected features without adding `caffeineAdminToken` to the URL and without getting stuck in indefinite loading.
