---
title: PoB Skill Setups for Leveling — Act Defaults and Switching in Mirror
description: Choose act-by-act skill defaults in Mirror, browse all imported PoB setups in the campaign overlay, duplicate a setup for independent edits and search for gems in game.
keywords: PoB skill setups,POE2 leveling skills,POE1 leveling skills,act skill defaults,Mirror campaign skills,build skill groups
ogtype: article
jsonld: jsonld/guide/campaign-skills.html
---

# Which PoB Skill Setup Should You Use While Leveling?

A PoB may include starting, transition, budget and finished skill setups. Importing it means those setups have been read, but **choosing the one you should use now still depends on your progress and the author's requirements**.

Mirror lets you choose a default setup for each act and display it in the campaign overlay. You can also browse the other setups beside the game without changing those defaults.

If you have not imported a build yet, start with the [PoB import tutorial](/en/guide/pob-import.html). These controls work for POE1 and POE2. The screenshots here use a real POE1 import; the games share the management interface, not their gem or act data.

## Passive trees and skill setups are separate

A passive tree describes allocated nodes. A skill setup describes active and support gems. **Having two passive plans does not limit a build to two skill setups.**

Mirror retains all skill setups from an imported PoB. A setup that is not assigned to any act can still be viewed and edited.

Authors might use names like these:

| Example name | What to check before using it |
| --- | --- |
| Early / Starting | Can you obtain the main gems and meet their requirements yet? |
| Campaign | Does it already assume a particular item or gem? |
| Transition | What must be ready before replacing the old setup? |
| Endgame | Is this an initial mapping setup or an expensive finished build? |

These are naming examples, not rules Mirror uses to infer your progression. Read the author's instructions and check what your character actually has.

## 1. Check the default for each act

Open **Builds**, find your custom build and click its edit icon.

Choose an act tab and look at **Default skill setup for this chapter**. That choice controls **what the campaign overlay shows by default when you reach this act**.

For example, an author might supply “Starting,” “Transition” and “Early maps.” Following the guide, you could use:

- Starting for the early acts.
- Transition once you meet the switching conditions.
- Early maps as the endgame default.

Adjacent acts can share one setup. There is no requirement to choose a different one for every tab.

If the transition depends on an item rather than an act, do not treat those as equivalent. Keep the earlier setup until you are ready, then update the default.

## 2. Distinguish the act default from the setup you are editing

For builds with named skill setups, the editor has two separate selectors:

- **Default skill setup for this chapter:** what the overlay should show for this act.
- **Edit skill setup:** which setup you are inspecting or changing below.

To look at the finished setup, select it under **Edit skill setup**. Doing so does not silently change the current act's default to the finished setup.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe1-skill-sets.avif"><img src="/shots/guides/campaign/en/poe1-skill-sets.webp" width="898" height="713" loading="lazy" decoding="async" alt="English POE1 skill editor showing separate act-default and edit-setup selectors, a setup name and the Duplicate setup and Delete setup buttons"></picture>
<figcaption>POE1 screenshot: the act default is at the top; the setup being edited is selected below. Duplicate setup belongs to that lower section. The selectors serve different purposes.</figcaption>
</figure>

You can edit the setup's name, main skills, supports and group descriptions. Use names that explain a purpose or condition, such as “Campaign clear,” “Boss swap” or “After core item,” rather than “Setup 1” and “Setup 2.”

## 3. Duplicate first if only one act should change

Suppose Acts 1 and 2 both use the “Starting” setup. Adding a support to it changes what both acts show: they reference **one shared setup**, not two independent copies.

If only Act 2 should gain that support:

1. Select Starting under **Edit skill setup**.
2. Click **Duplicate setup**.
3. Rename the copy to something like “Act 2 transition.”
4. Change the gems in that copy.
5. Select Act 2 and assign the copy as its default.

Act 1 will keep the original setup, while Act 2 uses the modified one.

Older builds without named skill setups use independent act configurations instead. Not seeing the two selectors above does not by itself mean the build is broken.

## 4. Write down the actual switching conditions

Each act has a note field. The most useful notes describe something you need to do or check in game:

- Which transition skill to keep using for now.
- Which gem, item or resource requirement must be met before switching.
- Whether a boss needs a support swap.
- Which detail needs checking in the author's original guide.

“Keep the starting setup until the required gem is available” is actionable. An invented transition level is not. You do not have to fill every act with text.

## 5. Browse setups temporarily in the overlay

Make the build active and enable the campaign overlay's skill display.

For builds with named setups, the skill area shows a setup name and navigation arrows:

- Use the arrows to cycle through the available setups.
- Click **Back to chapter** to restore this act's default.
- Browsing changes what you are viewing, not the saved act default.

The temporary selection survives zone changes within the same act. Changing acts, games or active builds returns to the relevant default.

**Use overlay switching for quick comparisons. To permanently change an act's recommendation, update its default in the main window.**

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe1-overlay-collapsed.avif"><img src="/shots/guides/campaign/en/poe1-overlay-collapsed.webp" width="322" height="308" loading="lazy" decoding="async" alt="POE1 overlay with the skill list collapsed, Act 4 First Lab selected, a 4/19 counter, navigation arrows and Back to chapter"></picture>
<figcaption>POE1 screenshot: the setup selector remains visible even with the skill list collapsed. Use its arrows to browse, or Back to chapter to restore the default.</figcaption>
</figure>

## 6. Use gem buttons to help with searching

First open the game's searchable gem or shop interface, then click a gem button in the overlay. Mirror sends the corresponding name in the game's language to the search field.

This reduces name lookups between a guide and your game, but you still need to check gem level, quality, attributes, support compatibility and availability.

The button does not buy or equip the gem, and does not guarantee that the current vendor sells it.

## Common questions

### Why does every act use the same setup?

The source might have only one setup, or several acts might intentionally share it. Check all the options under **Edit skill setup** before deciding whether to change the defaults.

### Why can I view the finished setup but not use it yet?

Viewing a setup does not establish that you meet its conditions. Check gem requirements, Spirit or other resources, key items and the author's transition instructions.

### Why did editing one setup change other acts too?

Those acts may reference the same setup. Duplicate it first when you want an independent edit, then assign the copy to the intended act.

### What happens when I delete a setup used by an act?

Acts that referenced it fall back to the first remaining setup. Check those defaults after deletion. The interface asks for confirmation before removing a setup.

### Why are there no setup-switching arrows?

Check whether the active build has named skill setups. Older builds with independent act configurations do not gain that structure just by opening the overlay.

---

**Continue reading:** [Campaign overlay setup](/en/guide/campaign.html) · [Import PoB links](/en/guide/pob-import.html) · [In-game passive planning](/en/guide/build-planner.html) · [Make and share a build](/en/guide/build-share.html)
