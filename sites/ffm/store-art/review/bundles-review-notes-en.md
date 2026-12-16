# App Review notes: bundle in-app purchases (English)

Two new non-consumable in-app purchases, offered next to the existing campaign purchases.
No account, no subscription, no ads, no external payment links.

| | All adventures | Complete your collection |
| --- | --- | --- |
| Product ID | `arithmoslayer_angles_bundle` | `arithmoslayer_angles_completion` |
| Type | Non-consumable | Non-consumable |
| Price | EUR 5.99 (set in App Store Connect) | EUR 3.99 (set in App Store Connect) |
| Display name (max 30) | All adventures | Complete your collection |
| Description (max 45) | All three campaigns in one purchase | Unlock the campaigns you don't own yet |
| Icon | `iap-bundle-1024x1024.png` | `iap-completion-1024x1024.png` |
| Screenshot | `bundle-players-en-1242x2688.jpg` | `completion-players-en-1242x2688.jpg` |

## Review notes (paste into the "Review Notes" field of each product)

**All adventures** (`arithmoslayer_angles_bundle`)
This is a one-time, non-consumable purchase that unlocks all three campaigns at once: the full
unlock of Campaign I (levels 7-60), Campaign II "Genius" and Campaign III "Angles and
Trigonometry". To find it: open the app, tap the "Players" tab at the bottom, and scroll to the end of
the purchase list. The "All adventures" offer is shown to players who own none of the campaigns.
Tapping its button opens a parental gate (a simple arithmetic question for adults) and then the
App Store purchase sheet. "Restore purchase" at the bottom of the same list restores all purchases,
including this one. There is no account, login or subscription.

**Complete your collection** (`arithmoslayer_angles_completion`)
This is a one-time, non-consumable purchase that unlocks every campaign the player does not own yet. It
is a lower-priced upgrade for players who already bought exactly one campaign, so it is shown only in
that case (nothing is shown to players who own two or three campaigns). To see it in a test
account: buy any one campaign (for example the full unlock) with the sandbox account, then open
"Players" and scroll to the end of the purchase list. Purchase and restore go through the same
parental gate and the same single "Restore purchase" button.

## Behaviour that matters for review

- Customers who already bought a campaign keep it. The bundles only add what is missing.
- Both products grant the same entitlements: Campaign I full unlock, Campaign II and Campaign III.
  Levels 1-6 of Campaign I and levels 1-3 of Campaign III stay free.
- The button text and price come from the App Store (StoreKit), localised to the customer's storefront.
- Refunds revoke access straight away; there is a 30-day offline grace period for the cached entitlement.
- Content is unlocked on the device that bought it; restoring on another device uses "Restore purchase".

The screenshots are real captures of the app bundle at 1242x2688. The capture uses a fake store that
reports no price, so the buttons show generic labels; on a device they show the store price.
