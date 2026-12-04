---
title: Import PoB Links into Mirror — pobb.in, pob.codes, PoEDB and Pastebin
description: Import a PoB share link or code into Mirror, choose passive trees, act skill defaults and an equipment setup, then use the build in the campaign overlay and supported in-game plans.
keywords: import PoB link,pobb.in import,pob.codes,PoEDB PoB,POE2 build import,Pastebin PoB,Mirror build guide
ogtype: article
jsonld: jsonld/guide/pob-import.html
---

# How to Import PoB Links into Mirror

Build authors often put a Path of Building link in a video description, forum post or written guide. You do not need to enter every gem and passive from its screenshots by hand.

**Paste a supported PoB share link into Mirror's Import box, inspect the build, and choose how to use it through the campaign.** Standard PoB codes work too.

This imports a guide build into **Builds**. It does not fetch the character on your game account: importing a build for leveling and loading your own character for analysis are different operations.

## Supported hosts and input formats

The import box accepts these sources:

| Source | Supported share URL form |
| --- | --- |
| pobb.in | `pobb.in/<share-id>` or its `/pob/<share-id>` address |
| pob.codes | `pob.codes/b/<share-id>` |
| PoEDB | `poedb.tw/pob/<share-id>` |
| POE2DB | `poe2db.tw/pob/<share-id>` |
| Pastebin | `pastebin.com/<share-id>` or its raw address |
| PoB code | The complete build code supplied by the author |
| Mirror share link | `trade.kalandraeye.com/bd/<share-id>` |

These are URL patterns, not working example builds. Copy the author's **complete HTTPS link**, including the share ID.

There are also distinct import routes:

- **Import:** for PoB codes, supported PoB share links and Mirror's own build links.
- **Import from maxroll:** a separate POE2-only action for supported maxroll build-guide pages.
- **An ordinary guide page:** not automatically a PoB link just because it describes a build.

If a written guide contains a PoB link, open the guide and copy that share link, rather than the article's URL.

## 1. Select the build's game

Open the game, realm and league selector at the top of Mirror's main window. Choose POE1 or POE2 as appropriate, then open **Builds** in the sidebar.

The games use separate classes, gems and passive data. If Mirror reports a game mismatch, switch games instead of trying to edit the link.

Check the author's stated game version too. **Reading an old build does not establish that it still works in the current league, or that its old passive tree can be exported to the current game's planner.**

## 2. Paste the link and click Continue

1. Click **Import** in the Builds page.
2. Paste the complete PoB share link or code.
3. Click **Continue** and wait for Mirror to read it.

The next step presents the choices available in that build. Some have a single skill setup; others include several trees and equipment sets.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe1-pob-import.avif"><img src="/shots/guides/campaign/en/poe1-pob-import.webp" width="1047" height="205" loading="lazy" decoding="async" alt="English POE1 build import box with a PoEDB PoB link and the Continue button; its share ID is covered"></picture>
<figcaption>POE1 screenshot: paste the PoEDB PoB link into Import, then click Continue. The specific share ID is covered here; use the complete link provided by the author.</figcaption>
</figure>

**Importing a PoB code or a supported external PoB link does not itself require a Mirror account.** Importing Mirror's own share links does require signing in.

## 3. Check the final tree and select an additional tree when required

The preview shows **Final passive tree**. Mirror currently uses the last tree in the source list as the final tree. If there is more than one tree, **you must also select one of the remaining trees before importing**.

- One tree: it is used directly.
- Two trees: the additional tree is selected automatically; check its name.
- Three or more trees: choose an **Additional passive tree**. Leaving it unselected keeps **Import BD** disabled.

<figure class="guide-figure">
<picture><source type="image/avif" srcset="/shots/guides/campaign/en/poe1-pob-options.avif"><img src="/shots/guides/campaign/en/poe1-pob-options.webp" width="1045" height="647" loading="lazy" decoding="async" alt="English POE1 import preview with an additional passive tree selected, chapter skill defaults, an equipment setup and an enabled Import BD button"></picture>
<figcaption>POE1 preview with the additional tree and equipment selected, so Import BD is available. The chapter defaults can be changed before importing. POE2 uses the same selection flow with its own act options.</figcaption>
</figure>

Read the author's tree names and conditions, not just the point counts. A tree might be for leveling, before a respec or after acquiring a particular item. Multiple trees are not necessarily consecutive leveling stages.

The main and additional trees become **two alternative plans**. Mirror does not infer a mandatory respec level from their names.

To display a supported plan in the game's tree, follow the [build planner tutorial](/en/guide/build-planner.html) after importing.

## 4. Choose a default skill setup for each act

This is the step worth checking carefully if you want to level with the build.

With a single skill setup, every act uses that setup. With several setups, use **Chapter skills** to decide which one each act should display by default:

- Choose an appropriate starting setup for early acts.
- Move to later setups when the author's requirements are met.
- For endgame, distinguish an initial mapping setup from an expensive finished build.

Several acts can share the same setup. There is no need to assign different ones just to fill every field.

**All skill setups are retained.** Even a setup that is not an act default can still be browsed in the campaign overlay.

If the author supplied only an endgame setup, Mirror cannot invent a reliable leveling guide from it. Read the author's leveling instructions or add your own transition setup after importing. See [act defaults and skill setups](/en/guide/campaign-skills.html).

## 5. Choose equipment and finish importing

A PoB may contain leveling, budget, finished or other equipment sets. When **Equipment setup** appears, choose the set you actually intend to follow.

Do not assume the last equipment set is always the character's endgame gear. Authors sometimes save sets for other purposes.

After checking trees, skills and equipment, click **Import BD**. The build will appear in your list. Give it a recognizable name if needed, such as “Lightning leveling - transition,” so you can distinguish it from other versions.

**Importing does not automatically make the build active.** Click its name in the list and confirm that the **Active** bar shows it.

## 6. View it in the campaign overlay

Back in game, use the floating Mirror icon to enable the campaign guide and make sure its skill display is enabled. The overlay can then show the default setup associated with your current act.

Browse other setups temporarily using the overlay's arrows. For enabling the guide and checking game detection, see [campaign overlay setup](/en/guide/campaign.html).

The build is now something you can consult beside the game, rather than just a saved browser link. You can also export supported passive plans to the game.

## Common questions

### Why does Mirror say the code or link cannot be imported?

Check that it is a supported, complete share link for the correct game. Do not include an ellipsis, punctuation or surrounding chat text.

If the source page itself is unavailable, the host or network may be the problem. When the author provides a standard PoB code, you can try importing that instead.

### Why do Mirror links need a sign-in when other PoB links do not?

An external PoB link provides a PoB build. A Mirror link stores a complete campaign build, including chapter notes and setup associations. Creating or importing a Mirror link uses your Mirror account; the link expires 90 days after creation.

### Does a disabled Import button mean the link is unsupported?

Not necessarily. In the preview, check that an additional tree has been selected when required and that the equipment choice is filled in. Before the preview, check whether the input is empty or the page reports your custom-build limit.

Creating, copying and importing builds all use custom-build slots. Built-in builds do not. If you have reached the limit, remove unused custom builds or follow the client's information about additional capacity.

### Why did the author's written guide not appear automatically?

A PoB share contains build data, not the entire article. Transition conditions, playstyle and budget advice still need to be read at the source. You can add the most useful reminders to chapter notes and retain the author's link.

### How do I send it to someone using standalone PoB?

Use **Copy PoB code**. Mirror's website share link is a Mirror campaign-build format, not a link standalone PoB can import directly. See [build sharing options](/en/guide/build-share.html).

---

**Continue reading:** [Campaign overlay setup](/en/guide/campaign.html) · [Act skill setups](/en/guide/campaign-skills.html) · [In-game passive planning](/en/guide/build-planner.html) · [Edit and share builds](/en/guide/build-share.html)
