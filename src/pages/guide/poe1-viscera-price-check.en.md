---
title: POE1 3.30 Covens Viscera Price Checking and Trade Search | Mirror
description: Price Viscera in POE1 Covens with Mirror. Default searches use category and implicit mods with the base unchecked. Learn implicit tiers, in-game price checking and market value and budget filters.
keywords: POE1 Viscera price check,3.30 Covens,Viscera trade,Galvanic Tentacle,Artificial Appendage,Soldier's Head,Viscera implicit,Mirror price checker,Mirror Market
ogtype: article
ogimage: /shots/guides/poe1-viscera/en/market-query.webp
jsonld: jsonld/guide/poe1-viscera-price-check.html
---

<p class="guide-breadcrumb"><a href="/en/">Mirror</a> / <a href="/en/guide/">Guides</a></p>

# POE1 Covens: Viscera Price Checking and Trade Search

Viscera are a new item category in POE1's 3.30 Covens league. Mirror can price-check them in game, and Mirror Market lets you search by body part, base and modifier values.

## Body part, base and implicit

- **Body part:** Head, Arm, Body or Leg Viscera. These are separate categories in the market.
- **Base:** the item's name, such as Soldier's Head, Artificial Appendage or Galvanic Tentacle.
- **Implicit:** an effect associated with that base. Check its tier and value as well as the name.

Some examples:

| Base | Category | Example implicit |
|---|---|---|
| Soldier's Head | Head Viscera | 23% increased Armour |
| Artificial Appendage | Arm Viscera | 17% increased Area of Effect for Attacks |
| Galvanic Tentacle | Leg Viscera | +27% to Lightning Resistance |

**The same base can have different implicit effects at different tiers.** Galvanic Tentacle's low and medium tiers provide 14–18% and 22–28% Lightning Resistance. Its high tier provides +2–3% to **maximum** Lightning Resistance. Because the implicit is tied to the base, Mirror's default comparison uses the body-part category and actual implicit, without pinning the base.

The [PoEDB Viscera list](https://poedb.tw/us/Viscera) shows the effects and ranges for each tier.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/price-appendage.avif"><img src="/shots/guides/poe1-viscera/en/price-appendage.webp" width="460" height="571" decoding="async" alt="Artificial Appendage price-check overlay showing Arm Viscera and 17% increased Area of Effect for Attacks"></picture>
<figcaption>Artificial Appendage is the base; Arm Viscera is the category. The blue line is this item's implicit.</figcaption>
</figure>

## Price-check Viscera in game

1. Start Mirror and select **POE1, International and Covens**.
2. Hover over the Viscera in the game and press <kbd>Ctrl</kbd> + <kbd>E</kbd>.
3. The overlay shows the base, category and parsed implicit. The base is unchecked by default. The search uses the category and implicit, with the implicit's current value as the minimum.
4. Review the conditions and click **Search**.

For Galvanic Tentacle with a Lightning Resistance minimum of **27**, the default query finds Leg Viscera with at least 27% Lightning Resistance, without requiring a particular base.

To include lower rolls, lower the minimum from 27 to 22 and search again. Add an item-level condition only when you need one.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/price-galvanic.avif"><img src="/shots/guides/poe1-viscera/en/price-galvanic.webp" width="460" height="622" loading="lazy" decoding="async" alt="Galvanic Tentacle price checker with the Leg Viscera category and a Lightning Resistance minimum of 27"></picture>
<figcaption>The screenshot shows the older base selection; the current default uses only category and implicit. The total Elemental Resistance row is a pseudo condition, not another implicit.</figcaption>
</figure>

## Open the current search in Mirror Market

Click **Mirror** on the price-check overlay to carry your current category and selected modifier conditions into [Mirror Market](https://trade.kalandraeye.com/). You can adjust the values and budget there.

Keep the Mirror client running while searching.

## Search for Viscera manually

This example looks for a **Galvanic Tentacle with at least 27% Lightning Resistance and a budget of 30 chaos**.

### 1. Choose the game, league and body part

Select **POE1 → International → Covens** at the top.

Open **League items → Any Viscera**, then choose **Leg Viscera**. Use the Head, Arm or Body buttons for other parts.

### 2. Optionally restrict the base

For the default search strategy, leave **Any Base** selected. To restrict the search manually, open the **Base** picker and select **Galvanic Tentacle**, as shown below.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/market-base.avif"><img src="/shots/guides/poe1-viscera/en/market-base.webp" width="1400" height="535" loading="lazy" decoding="async" alt="Mirror Market with League items, Any Viscera and Leg Viscera selected, and Galvanic Tentacle in the base picker"></picture>
<figcaption>The base list narrows to the selected body part. Search the picker for Galvanic Tentacle.</figcaption>
</figure>

### 3. Add the implicit and minimum value

1. Open **All official stats**. If it is hidden, expand **More kinds of modifier**, shown as **…** in the modifier group.
2. Set the source dropdown on the right of the picker to **Implicit**.
3. Search for Lightning Resistance and select **+#% to Lightning Resistance**.
4. Enter **27** in that condition's **min** field.

Choosing a base does not automatically add a modifier-value condition. Set it here. For the maximum-resistance tier, select **+#% to maximum Lightning Resistance** and enter the appropriate minimum instead.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/market-implicit.avif"><img src="/shots/guides/poe1-viscera/en/market-implicit.webp" width="760" height="270" loading="lazy" decoding="async" alt="Official stat picker filtered to Implicit, showing Lightning Resistance and maximum Lightning Resistance as separate entries"></picture>
<figcaption>Choose the implicit that matches the item. Lightning Resistance and maximum Lightning Resistance are different conditions.</figcaption>
</figure>

### 4. Set the budget and search

Set the price maximum to **30**, choose **Chaos Orb Equivalent**, then click **Search**.

With the optional base restriction, the complete query is: **Leg Viscera + Galvanic Tentacle + Lightning Resistance ≥ 27% + price ≤ 30 chaos equivalent**.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/poe1-viscera/en/market-query.avif"><img src="/shots/guides/poe1-viscera/en/market-query.webp" width="1400" height="535" loading="lazy" decoding="async" alt="Configured market filters: Galvanic Tentacle, implicit Lightning Resistance minimum 27 and maximum price 30 chaos equivalent"></picture>
<figcaption>The configured search form, showing the base, implicit minimum and budget fields.</figcaption>
</figure>

---

**Related guides:** [Getting started and essential tools](/en/guide/international-starter.html) · [Using the price checker](/en/guide/price-check.html)
