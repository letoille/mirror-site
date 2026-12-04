---
title: Make and Share a Leveling Build — Skills, Passive Trees and Mirror Links
description: Copy a built-in build or import PoB, edit act skills and notes, add an alternative passive tree, then share a Mirror build link or standard PoB code with friends and guide readers.
keywords: share leveling build,PoB sharing,Mirror build link,custom build guide,POE2 leveling build,passive planning,act skill setups
ogtype: article
jsonld: jsonld/guide/build-share.html
---

# How to Make and Share a Leveling Build in Mirror

A build guide may be a good starting point, but you might want to change a support to one you already have, add a transition reminder, or keep track of a skill swap for a particular act. Then you may want to send that version to a friend.

A custom Mirror build brings together **act skills, short notes and main or alternative passive plans**. Start by copying a built-in build or importing the author's PoB rather than entering everything from scratch.

This guide uses POE2 examples. POE1 has its own build list and data; do not mix gems or trees between the two games.

## 1. Choose a starting point

### Copy a built-in build

Open **Builds**, find a suitable built-in entry and click **Copy to my builds**. Edit the copy in your own list.

The built-in version remains unchanged, so you can distinguish it from your modifications.

### Import an existing PoB

Click **Import**, paste a supported PoB share link or code, and confirm the trees, act defaults and equipment choice. See the [PoB import tutorial](/en/guide/pob-import.html) for supported hosts and the complete flow.

### Start a new build

Click **+ New Build**, select the class or ascendancy, then add its name, skills and passives.

For a first attempt, copying or importing is usually easier. Change one or two things you actually need, then check them, rather than trying to enter an entire finished guide at once.

> New, copied and imported builds all use custom-build slots. Built-in entries do not. If an action is unavailable, check the capacity message on the page.

## 2. Give it a recognizable name

The name should help you and the recipient find the right version. A playstyle plus a purpose is usually enough, for example:

- Cold leveling - campaign transition
- Minion leveling - budget
- Bow leveling - before core item

Use the general note to record the source, intended version and key conditions. If it is based on someone else's guide, retain the author and source link and explain your changes. An edited copy should not be presented as an entirely original guide.

## 3. Organize skills and notes by act

Select each act tab in the editor and check the active skills, supports and group purposes. Add groups when needed and use short descriptions such as clearing, single target, movement or resource maintenance.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe2-build-editor.avif"><img src="/shots/guides/campaign/en/poe2-build-editor.webp" width="900" height="760" loading="lazy" decoding="async" alt="English POE2 build editor with main and alternative trees, act tabs, a chapter note and active-support skill groups"></picture>
<figcaption>POE2 act-based build editor: passive plans at the top, then act tabs, a note and skill groups. Imported builds with named PoB skill setups also have setup-selection controls.</figcaption>
</figure>

Useful act notes explain actions and conditions:

- Which transition skill to keep for now.
- What must be acquired before a swap.
- Whether a boss calls for a support change.
- Which detail needs checking in the original guide.

Do not present an expensive finished setup as mandatory for a character just entering maps.

### Builds with named skill setups

Choose the setup under **Edit skill setup**, then use **Default skill setup for this chapter** to decide what each act displays.

Several acts can reference one setup. To change only one act, use **Duplicate setup** and assign that act to the copy. Otherwise, edits affect every act referencing the shared setup.

### Builds with independent act configurations

Edit the skills directly in the relevant act tab. When you first open an unconfigured later act, the editor may use an earlier configuration as a starting point. Check it and make the changes that act needs.

See [act defaults and skill setups](/en/guide/campaign-skills.html) for the full example.

## 4. Add main and alternative passive plans

Select a class or ascendancy, then open **Passives**. Inspect or change the nodes, and click **Save** inside the tree window to apply the plan.

After configuring the main tree, you can add an **Alt tree**. It starts as a copy of the main plan so you only need to change the differences. Give it a useful name such as “After respec.”

**Main and alternative trees are choices for the player, not two stages that automatically switch at a level.** Record the actual transition condition in a note instead of inventing a level the author never specified.

If the source already has staged passive routes, the editor opens the main plan's final stage. Saving that tree reduces the main plan to a single stage. Preserve an original copy first if you want to keep its existing progression.

Clearing the main tree also removes the alternative. To adjust only the later plan, edit the alternative rather than clearing the main one.

## 5. Check it in game before sharing

Names and skill edits save automatically. Pause briefly after editing and check for any save error before exporting.

Try the result yourself:

1. Click the build's name in the list to activate it.
2. Open the campaign guide and check the current act's skills.
3. For named setups, try the arrows and **Back to chapter**.
4. If you need an in-game passive plan, check its file and select it in the game.

This checks that your configuration is selected correctly. It does not establish the build's strength or that every skill, gear requirement and version assumption has been tested.

## 6. Choose the right sharing format

Open **Export BD** beside the build row. There are two different outputs.

### For another Mirror user: Create website link

Choose **Create website link**, then copy the result.

The link stores the campaign build as it was when you created it, including chapter notes, skill associations and passive plans. The recipient signs into Mirror and pastes it into **Builds → Import**.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe2-share-import.avif"><img src="/shots/guides/campaign/en/poe2-share-import.webp" width="1054" height="227" loading="lazy" decoding="async" alt="English POE2 client with a Mirror website build link pasted into Import; the specific share ID is covered"></picture>
<figcaption>This is the recipient's import screen, not the link-creation screen. The sender creates and copies the link; the recipient signs in and pastes it here. The share ID is covered in the screenshot.</figcaption>
</figure>

Keep these details in mind:

- Creating and importing Mirror links require a Mirror account sign-in.
- A link expires 90 days after creation. The result shows its expiry date, and visits do not extend it.
- Editing your local build does not update an existing link. Create a new link to distribute a new version.
- A recipient's imported build is their own copy. Your later edits do not automatically change it.

### For a standalone PoB user: Copy PoB code

Choose **Copy PoB code** and send the standard code to the recipient for the matching game's PoB.

**A Mirror website link cannot be pasted into standalone PoB as a PoB share link.** A standard PoB code is also not an identical substitute for the complete Mirror campaign-build format. Use the Mirror link when you need to preserve Mirror-specific chapter notes and configuration.

If export reports that a change cannot be represented without losing information, do not send an old code as though it contains the update. Use a Mirror link or check the unsupported change first.

## Include a few lines of context

A link does not replace usage instructions. When sending it to a friend or adding it to a guide, fill in the relevant parts of this short template:

```text
Game and version:
Intended stage: campaign / before respec / early maps
Starting requirements:
When to change skills or select the alternative tree:
Original author and reference:
Mirror build link:
```

Only include conditions you have checked. Remove anything irrelevant instead of inventing requirements or damage figures to make the template look complete.

## Common questions

### Copying failed. Was the export created?

If the result box already contains a link or code, you can select and copy it manually. Generating the output and writing it to the clipboard are separate operations.

### Why does opening the share page not download the whole build?

The share page provides client instructions. The recipient signs in and imports the link in Mirror, rather than downloading the build anonymously from the page.

### Does an expired link remove the local build?

No. Expiry does not remove copies already imported. Create a new link if you need to distribute the build again.

### Does sharing the build guarantee the same damage for a friend?

No. Gear, gem levels, configuration and game versions may differ. You are sharing a build and guidance, not a damage guarantee for every character.

---

**Continue reading:** [Campaign overlay setup](/en/guide/campaign.html) · [Import PoB links](/en/guide/pob-import.html) · [Act skill setups](/en/guide/campaign-skills.html) · [In-game passive planning](/en/guide/build-planner.html)
