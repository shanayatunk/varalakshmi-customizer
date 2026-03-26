# Merchant Onboarding Pipeline Architecture

This document defines the confirmed architectural strategy for Phase 3 (Merchant Onboarding). It addresses the core challenge of ensuring merchant-uploaded assets (faces, crowns, bodies) consistently fit the "Golden Standard" alignment of the 3D builder without requiring constant manual engineering tweaks.

## The Core Strategy: Hybrid Approach

We will use a hybrid approach combining **on-device capture constraints**, an **external background-removal API**, and a **lightweight internal normalization script**. 

*We will NOT build our own AI/ML cutout tool (too slow/expensive), nor will we blindly trust raw merchant uploads (too risky/inconsistent).*

---

## 7-Step Pipeline Architecture

When merchant onboarding begins, the system will enforce this flow:

### Step 1 — Controlled Capture (Ghost Outline UI)
*   **Action:** Merchants use a custom mobile/web upload tool that projects a semi-transparent "Ghost Outline" of a standard face or body on their camera view.
*   **Purpose:** Forces the merchant to perfectly scale, rotate, and position the physical item *before* they take the photo. Minimizes perspective distortion entirely.
*   **Constraint:** This is a forced flow. Skip/Bypass is not allowed in the automated loop.

### Step 2 — Pre-Validation (Client-side / Free)
*   **Action:** A lightweight on-device JS check runs immediately after capture.
*   **Purpose:** Checks for excessive blur (Laplacian variance) and low brightness. 
*   **Constraint:** Rejects bad photos immediately before spending money on an external API call. 

### Step 3 — Background Removal (External API)
*   **Action:** The approved image is sent to a specialized e-commerce cutout API (e.g., **PhotoRoom API** or remove.bg).
*   **Purpose:** Perfectly extracts the asset, handling complex edges like Kundan stones and hair. (Do not use generic Google Cloud Vision for this).

### Step 4 — Light Normalization (Internal Script)
*   **Action:** The cutout is received as a transparent PNG. A backend script trims all empty transparent pixels to find the true bounding box.
*   **Purpose:** The script snaps the bottom-center of the bounding box to the universally established coordinates (e.g., the "Chin Line" or "Forehead Line") on a pristine `2000x2000` transparent canvas. 

### Step 5 — Instant Preview (The Reward Loop)
*   **Action:** The standardized `2000x2000` asset is instantly rendered inside the visual Customizer UI on the merchant's screen.
*   **Purpose:** Offloads QA purely to the merchant. If the lighting looks wrong or the scale is slightly off because they didn't match the Ghost Outline properly, they will see it looks bad and *choose* to retake it themselves.

### Step 6 — Approval Gate
*   **Action:** The merchant explicitly clicks "Accept & Publish."
*   **Purpose:** The finalized, golden-standard item is securely pushed to the database. Because it is standard, the builder's code will simply apply the exact same CSS `anchor_y` as every other face/crown.

### Step 7 — The Admin Fallback Lane (Manual Only)
*   **Action:** Merchants who refuse the camera app and upload existing bulk catalog photos are routed to an admin queue.
*   **Purpose:** These images DO NOT enter the automated pipeline. Your internal admin team must manually crop and align them to a Photoshop master template. This prevents the primary builder from breaking while avoiding massive merchant churn.

---

## Final Decision Matrix

| Topic | Decision | Notes |
| :--- | :--- | :--- |
| **Legacy Assets Pipeline** | ❌ NO | Do not build automated pipelines for the 9 pilot assets. |
| **Manual Fix Current Assets** | ✅ YES | Use Photoshop and the *Artist Handoff Package* guidelines. |
| **Ghost Overlay Capture UI** | ✅ YES | Mandatory to solve focal/perspective distortion upfront. |
| **API Usage for Cutout** | ✅ YES | PhotoRoom API (do not build in-house AI). |
| **Bounding Box Bottom Alignment** | ✅ YES | Simplest math to snap assets to the neck/forehead line. |
| **Full AI Pipeline** | ❌ NO | Over-engineering. Will fail on edge cases. |
| **Fallback Direct Upload** | ⚠️ ADMIN ONLY | Fallbacks route to humans, never straight to the database. |
