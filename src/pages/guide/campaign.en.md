---
title: POE2 Campaign Guide — Zone Objectives and Leveling Skills with Mirror
description: Set up Mirror's Path of Exile 2 campaign overlay, follow zone objectives and reward reminders, choose a built-in or imported build, and display the right skills for each act.
keywords: POE2 campaign guide,Path of Exile 2 leveling guide,campaign overlay,leveling skills,Mirror campaign guide,PoB build import
ogtype: article
jsonld: jsonld/guide/campaign.html
---

# POE2 Campaign Guide: Zone Objectives and Leveling Skills

You enter a new zone and wonder where to go next. Your browser guide is already on the next act, while your character is still finishing the previous one. And the build you found has another page of skills to keep track of.

Mirror's campaign overlay puts two things beside the game: **what to do in the current zone, and which skills your selected build uses in this act.** Objectives follow your location; skill recommendations come from a built-in build or one you import.

This guide gets the overlay working first. If you already have a PoB share link, continue with the [PoB import tutorial](/en/guide/pob-import.html).

> These steps use Path of Exile 2 on Windows. Mirror also has a ten-act POE1 campaign guide, but each game uses its own zones, objectives, gems and builds. Select the correct game before you start.

## 1. Start Mirror and select your game

Install Mirror from the [download page](/en/download.html). At the top of the main window, open the selector showing the game, realm and league. Choose POE2 and your realm, then enter the game with your character.

Mirror automatically looks for the selected game's log. Normally, you do not need to locate a log file or copy its contents anywhere.

If the game is not detected, go to **Settings → Game Directory**, click **Choose**, and select the game's **installation folder**. For an installation at `D:\Games\Path of Exile 2`, choose that folder, not its `logs` subfolder.

This is where the game is installed. The Windows Documents folder used by the [in-game build planner](/en/guide/build-planner.html) is a separate location.

## 2. Turn on the campaign overlay

Click the floating Mirror icon beside the game to open its control panel, then enable the campaign guide. Right-clicking the icon opens component management directly.

Move the overlay somewhere that does not cover your character, skill bar or minimap. Its component settings let you adjust opacity, font size and whether skill groups are shown.

Aim for something you can read at a glance. The overlay shows information for **your current zone**, rather than trying to fit an entire act on screen.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe2-overlay-expanded.avif"><img src="/shots/guides/campaign/en/poe2-overlay-expanded.webp" width="322" height="544" loading="lazy" decoding="async" alt="English POE2 campaign overlay in The Grelwood, showing zone objectives and seven expanded skill groups"></picture>
<figcaption>POE2 screenshot: zone objectives at the top, the selected build's skills below. This demonstrates the display, not that the character already meets every skill's requirements.</figcaption>
</figure>

When you only need the objectives, click the **Skills** heading to collapse the skill list. You do not have to turn off the whole guide.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe2-overlay-collapsed.avif"><img src="/shots/guides/campaign/en/poe2-overlay-collapsed.webp" width="322" height="251" loading="lazy" decoding="async" alt="English POE2 overlay in The Grelwood with its skill list collapsed and zone objectives still visible"></picture>
<figcaption>With skills collapsed, the objectives remain visible in a shorter panel. Expand the list again whenever you want to check your links.</figcaption>
</figure>

## 3. Read the current zone's objectives

When you enter a supported campaign zone, the overlay shows a short guide: who to talk to, what to kill or collect, and where to head next.

Read the priority objectives first, then decide whether to complete the optional ones:

- **Priority objectives:** story progression and important rewards or unlocks prioritized by the guide.
- **Optional objectives:** content you can choose to do depending on your leveling goals.
- **Reward reminders:** prompts to check a reward, not confirmation that Mirror has detected whether you claimed it.

These categories express the guide's leveling priorities, not the game's mandatory quest flags. Skip anything you have already completed.

**This is a zone-aware guide, not automatic navigation or quest-completion detection.** You still find exits and navigate the map yourself.

## 4. Choose an active build

Objectives answer “where do I go?” A build's skill groups answer “what do I use in this act?” You can use both together, or just follow the objectives.

For a first try, choose a built-in build:

1. Open **Builds** in the main window's sidebar.
2. Find your class and ascendancy in the built-in list.
3. Use **Show skills** to check its act-by-act setups and notes.
4. Click the build's name to make it active.

The **Active** bar should show the build you selected. **Opening the details is not the same as activating it.** If the overlay has no skills, first check that a build is actually selected.

To use your own guide, click **Import**. Mirror accepts PoB share links from several hosts; see [how to import a PoB link](/en/guide/pob-import.html).

## 5. Use the skill recommendations in game

Once a build is active, the campaign overlay shows the skills configured for the current act. Use them to check your main and support gems rather than copying an endgame setup before you are ready.

For an imported build with multiple named skill setups, use the arrows to browse them and **Back to chapter** to return to the act's default. The [skill setup tutorial](/en/guide/campaign-skills.html) explains how to choose those defaults.

To find a gem by name, first open an appropriate searchable gem or shop interface in the game, then click its gem button in the overlay. Mirror sends the name in the game's language to the search field. **It helps with searching; it does not buy, cut or equip gems.**

## A simple routine for each new zone

Check three things as you move through the campaign:

1. Which priority objectives and reward reminders are listed here?
2. Does this act call for a skill change?
3. If you have passive points to spend, what does your selected in-game plan show?

Objectives, skills and passives each have a useful place to look, without putting a whole build guide in one panel.

## POE1: the same overlay, with its own ten-act guide

After switching to POE1, the overlay uses POE1 objectives, zones and gems. This screenshot shows Act 4 objectives alongside the selected skill setup.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe1-overlay-collapsed.avif"><img src="/shots/guides/campaign/en/poe1-overlay-collapsed.webp" width="322" height="308" loading="lazy" decoding="async" alt="POE1 overlay with English Act 4 objectives, an optional crafting recipe and the Act 4 First Lab skill setup selector"></picture>
<figcaption>POE1 screenshot: objectives and an optional crafting recipe above a collapsed skill list. The setup name “Act 4 First Lab” comes from this PoB. The captured zone label retains the text supplied by the game session.</figcaption>
</figure>

The same controls for enabling the overlay, collapsing skills and activating a build apply to POE1. The objectives and gem recommendations remain game-specific.

## Common questions

### Why has the guide not updated to my current zone?

Check that Mirror has the correct game selected. In **Settings → Game Directory**, confirm that it found the right installation, or choose that folder manually. Then change zones in the game and check again.

Some zones may not have a guide entry. A missing entry alone is not a reason to reinstall Mirror.

### Why do objectives appear but no skills?

Check that a build is active, the overlay's skill-group display is enabled, and the build has skills for this act. Zone objectives do not require a selected build, so seeing objectives alone is possible.

### Why did the skills stay the same after I changed zones?

Changing zones is not necessarily changing acts. A build usually keeps the same setup through an act, and adjacent acts may also share one setup.

### Can I edit a built-in build?

Use **Copy to my builds**, then edit your copy. You do not need to recreate it from scratch. See [making and sharing a leveling build](/en/guide/build-share.html).

---

**Continue reading:** [Import PoB links](/en/guide/pob-import.html) · [Act skill setups](/en/guide/campaign-skills.html) · [In-game passive planning](/en/guide/build-planner.html) · [Make and share a build](/en/guide/build-share.html)
