---
title: Show a PoB Passive Plan in POE2 — Mirror and .build Planner Files
description: Select a build in Mirror, check its .build files and choose the plan in POE2's in-game planner. Learn where files are stored, how alternative trees work and what compatibility warnings mean.
keywords: POE2 build planner,PoB passive tree import,Path of Exile 2 passive plan,build file,in-game planner,Mirror passive planning
ogtype: article
jsonld: jsonld/guide/build-planner.html
---

# How to Show a Passive Plan in POE2's In-Game Planner

Following a passive screenshot often means switching between the browser and game to work out which branch you are on, which notable comes next and which tree belongs to your post-respec setup.

Mirror can write the selected campaign build to a **`.build` file** for the game's planner. Select that plan in Path of Exile 2 to consult the route on the game's own passive tree.

This guide uses POE2. It explains how to display a plan, **not how to allocate points automatically or run the full PoB interface inside the game**.

## Start with a build that includes passives

You can either:

- Select a built-in build with passives in **Builds**.
- [Import a supported PoB link or code](/en/guide/pob-import.html) and check that it includes a passive tree.

A custom build containing only a few skill groups does not automatically gain a passive route. Add a plan through the build editor's **Passives** control if needed.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe2-passive-editor.avif"><img src="/shots/guides/campaign/en/poe2-passive-editor.webp" width="1204" height="810" loading="lazy" decoding="async" alt="English POE2 passive editor in Mirror, with Common, Weapon I and Weapon II tabs, search and an allocated route"></picture>
<figcaption>Mirror's POE2 passive editor, with common and weapon-set tabs. This is the client editor, not the game's planner. The steps for selecting the plan in game are below.</figcaption>
</figure>

## 1. Make the build active

Click the build's name in **Builds** and check that it appears in the **Active** bar.

**Importing, opening details and activating a build are different actions.** If you have only inspected the skills or just finished importing, confirm the active selection too.

Mirror attempts to write the supported plan when you select a build. Editing the active build also updates its files. You normally do not need to create JSON files or copy passive node IDs yourself.

## 2. Check the planner files in Mirror

Look for **Build Planner files** below the build list. Expand the list if it is folded, or use **Rescan** to read it again.

Generated files use Mirror's fixed prefix, followed by your build name. For example:

<p><code lang="zh-Hans">[魔镜] My leveling build.build</code></p>

A build with an alternative passive plan normally has another file, such as:

<p><code lang="zh-Hans">[魔镜] My leveling build - Late.build</code></p>

The prefix remains the same even in the English interface. The build and alternative-plan names help you distinguish the entries.

Seeing a file in this list means it exists in the relevant planner directory. **It does not mean the game has selected it.** That happens in the next step.

If the file section is absent, check that you have run the game, that its Documents folder exists, and that the selected build can produce a supported plan.

## 3. Select the plan in game

In POE2:

1. Press <kbd>P</kbd> to open the passive tree, or use your custom binding.
2. Open the blue planner icon at the top left of that interface.
3. Find the entry matching the file you checked in Mirror.
4. Select it to view the planned route.

You can now compare your points with the plan on the same game tree, rather than relying only on an external screenshot. **Spending points and deciding when to respec remain your actions.**

If the new entry is missing, close and reopen the planner, then check in Mirror that its file was generated.

## Why might leveling and later trees be separate files?

Some builds cannot follow one uninterrupted route from level 1 to their finished setup. They may need a key item or skill before a respec makes sense.

Mirror can keep a main tree and an alternative tree, writing one file for each. Give the alternative a useful name such as “After respec” and select it manually when you are ready.

Distinguish these two cases:

- **Main and alternative plans:** separate choices, not trees that automatically switch when you gain a level.
- **Level ranges already present in a source:** some built-in or guide-imported builds carry staged routes, which can be represented by level where supported. Not every PoB has this information.

Several trees in an ordinary PoB import do not automatically constitute a complete leveling progression. They might represent different budgets or playstyles.

## Where are .build files stored?

POE2 normally uses:

```text
Windows Documents\My Games\Path of Exile 2\BuildPlanner\
```

This is **not the game installation folder**. The game can be installed on another drive while planner files remain under Documents. With OneDrive folder backup enabled, Documents may be redirected there.

Mirror asks the operating system for the Documents location and looks for the selected game's folder. When checking manually, find the directory the game actually uses, not just any folder named Documents.

## Why can a PoB import succeed but planner export fail?

**A PoB document and an in-game plan are different formats.** Not every piece of information that Mirror retains has an equivalent representation in the game's planner.

Examples include:

- A tree from an older version whose nodes do not match the current game.
- Gems or skill combinations the planner does not support.
- Equipment and special configurations that cannot be represented as complete in-game items.

If Mirror reports that planner synchronization did not complete, check the source version and build contents. A successful PoB import does not prove that everything was written into the game, but it also does not mean you must delete the original build and start over.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe1-passive-unmatched.avif"><img src="/shots/guides/campaign/en/poe1-passive-unmatched.webp" width="1204" height="810" loading="lazy" decoding="async" alt="English POE1 passive editor with an explicit warning that 34 passives could not be matched"></picture>
<figcaption>POE1 compatibility example: “34 passives could not be matched” is visible above the tree. This illustrates where to check a warning, not a fully matched or fully exportable build. Check the source version and configuration when you see one.</figcaption>
</figure>

## Common questions

### The file is in Mirror but not in the game. What should I check first?

Check the selected game, the Documents folder the game uses, and the planner list you opened. Do not confuse the installation folder with the planner's Documents directory.

### Why does the file name differ slightly from my build name?

Mirror adds its prefix, and long names may be shortened. Use a short, recognizable build name. After renaming, rescan the list and select the corresponding entry in game.

### Does this respec my character, swap skills or buy gear?

No. The planner displays guidance. You make changes to the actual character yourself.

### Can I delete plans I no longer need?

Yes, through **Build Planner files**. The list can also contain files from other sources, marked **not ours**. Check the name and ownership label before removing anything you still use.

### Can I follow these exact in-game steps in POE1?

Mirror also exports supported POE1 campaign plans, but the in-game instructions here are for POE2. The games use separate directories and have different export limitations. Do not treat a POE2 screenshot as POE1 instructions or ignore an export error.

---

**Continue reading:** [Campaign overlay setup](/en/guide/campaign.html) · [Import PoB links](/en/guide/pob-import.html) · [Act skill setups](/en/guide/campaign-skills.html) · [Edit and share builds](/en/guide/build-share.html)
