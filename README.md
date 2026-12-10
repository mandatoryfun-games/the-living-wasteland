# The Living Wasteland

*More human than human.* A Fallout 4 VR modlist, installed in one go with Wabbajack.

At its heart is a Fallout 4 VR build of Mantella: talk to anyone in the Commonwealth with your own voice. They
hear you, remember you, and act on what you say. Everything around it - settlements, radio, flight, faces, sound
and light - is there to make the wasteland feel lived in.

The list is one program, not a collection. The mods, their versions, the load order and the settings are built
and tested together over 650+ hours of play. Don't add, remove, update or re-sort mods, and don't edit INIs: a
changed list is a different list, and it can't be supported. The one thing you may change is the difficulty
(see [Survival](#built-for-survival)).

- **Look through it first: [live demo](https://mandatoryfun-games.github.io/the-living-wasteland/)** - the list's own pages over a made-up playthrough
- Download: [Nexus Mods](https://www.nexusmods.com/fallout4/mods/112415), or the same file [here on GitHub](https://github.com/mandatoryfun-games/the-living-wasteland/releases/latest)
- Install: [install guide](install_guide.md)
- Talking to people: the [Mantella guide](mantella_guide.md)
- What changed: [changelog](CHANGELOG.md)

## Requirements

**Games** (Steam, both installed and up to date):

- Fallout 4 VR, version 1.2.72.
- Fallout 4 (the flat game), version 1.11.240, with all six DLC. Fallout 4 VR has no DLC of its own; the
  installer takes the DLC and the free Creation Club content (9 plugins) from the flat game. You do not copy
  anything by hand and nothing is downgraded.

If Bethesda updates the flat game after this list was compiled, its files no longer match and the install stops
until the list is updated.

**Accounts:**

- Nexus Mods. Premium is strongly recommended: without it, each of about 200 downloads is a click.
- OpenRouter (https://openrouter.ai) with credit, for the characters' replies. Linked Memory is on from the
  start and costs about $5-10 a month at heavy play; the [Mantella guide](mantella_guide.md#memory-links) says how to switch it off.

**PC:**

| | Tested on | Minimum (estimate) | Recommended (estimate) |
|---|---|---|---|
| CPU | AMD Ryzen 7 9800X3D | Ryzen 7 5800X3D or Core i5-13600K | Ryzen 7 7800X3D or better |
| GPU | NVIDIA GeForce RTX 5090, 32 GB | RTX 4070 Ti Super, 16 GB, with the headset's resolution turned down | RTX 4090, 24 GB |
| RAM | 64 GB | 32 GB | 64 GB |
| Disk | SSD | SSD with 385 GB free during the install: 184 GB of downloads (which you may delete afterwards) and 201 GB for the list itself | NVMe SSD |

The list has only been played on the PC in the first column. The other two are estimates from what it used there: about
18 GB of graphics memory and up to 24 GB of RAM, at 2764 x 2948 pixels per eye and 90 frames a second.

The voice server ([OmniSkyrim](https://github.com/mandatoryfun-games/OmniSkyrim)) needs an NVIDIA card too. The figures
above are with it on a second PC on your network (as tested, an RTX 3080). On the PC you play on, it needs another 4-5 GB
of graphics memory: have a 24 GB card for that.

**Headset:** set up and tested on PlayStation VR2. Other headsets should work but are untested; the PSVR2
haptics plugin does nothing on them.

**Also:** a microphone.

## Installation

The short version - the [install guide](install_guide.md) has every step:

1. Download the list's file from its [Nexus page](https://www.nexusmods.com/fallout4/mods/112415), open it in Wabbajack, point it at an empty folder outside Program Files (not inside
   either game's folder), and let it run.
2. Start `ModOrganizer.exe` in that folder once, then close it.
3. Run `mods\MantellaServer\setup.bat` once and work through the Setup page it opens.
4. Start the Mantella server (`start.bat` in the same folder), then start the game from Mod Organizer with
   "F4SE VR".

## Built for Survival

The list is set up for Survival difficulty, and a new game starts on it. No fast travel, so your vertibird is how
you cross the map; food and cooking matter; fights are short and deadly both ways. Unlimited Survival Mode takes
the edges off where they fight VR: save from the pause menu any time, console unlocked, no enemy dots on the
compass, and leaving Survival is not for good. You may leave Survival in the game's settings - it is not
recommended, the list is balanced and tested on Survival only.

## Important mods

- **Mantella** (this list's own build): spoken conversations, memory, spoken orders, companions on the radio.
- **Flyable Personal Vertibird** with a pilot who takes spoken orders.
- **FRIK** full body, Virtual Holsters, Immersive Flashlight, True Scopes VR, PSVR2 haptics.
- **Tales from the Commonwealth**, Settlers of the Commonwealth, SKK Settlement Attack System, CHEF, Better
  Settlers, NPCs Travel, Reunions, Heather Casdin.
- **Atomic Radio**, Backlot Radio, a living news station, Videos of the Wasteland.
- **Looks:** HiPoly Faces, Real HD faces, ZP's texture packs, HD Retexture Project, True Storms, True Rain, ACRL,
  True Grass with VR grass, regenerated LOD.
- **Stability:** Buffout 4 NG, Baka ScrapHeap, High FPS Physics Fix, the VR optimisation projects for Far
  Harbor and Nuka-World, and small crash and flicker fixes made for this list.

## MCM and settings

Every MCM menu, INI and the VR mods' own settings (FRIK, ROCK, the flashlight) come set. The VR mods' settings
live in `Documents\My Games\Fallout4VR`; the Mantella server puts the list's copies there when it starts. If you
already played Fallout 4 VR with these mods, what you changed yourself stays; only settings still at the mod's own
default get the list's value, and the file as it was is kept in `Documents\My Games\Mantella\settings_backups`.

Mantella's settings are changed on its own pages (http://localhost:4999), never in files.

## Help

Something is broken or unclear: open an [issue](https://github.com/mandatoryfun-games/the-living-wasteland/issues). Say what you did, what happened, and which version of the
list you have.

## Credits

Every author whose work is in this list - see the mod list for each one. Mantella by art-from-the-machine and
contributors; the original FO4VR branch by slavkovsky77. The list's build of it is AGPL-3.0, with its
[source](https://github.com/mandatoryfun-games/mantella-living-wasteland) on GitHub, and so are the demo's pages in `docs`. The
character backgrounds they show are from the [Fallout wiki](https://fallout.fandom.com/wiki/Fallout_Wiki) (CC BY-SA). The small patches, fixes and Mantella additions were made
for this list.
