# Installing The Living Wasteland

Most of the time goes into downloading 184 GB, so how long it takes depends on your connection.

## Before you start

1. Own Fallout 4 VR and Fallout 4 on Steam. Install both and start each once from Steam, so Steam finishes their
   setup. Fallout 4 needs all six DLC installed.
2. Let Steam update both games. The list needs Fallout 4 VR 1.2.72 and Fallout 4 1.11.240, both in **English**
   (in Steam: right-click the game > Properties > Language). The installer takes the English voice files.
3. Have 385 GB free on one SSD.
4. Make an account at https://openrouter.ai, add credit, and make a key at https://openrouter.ai/keys. Keep the
   key private - it spends your credit.

## Install the list

1. Download Wabbajack from https://www.wabbajack.org and put it in its own folder, for example `C:\Wabbajack`.
2. On this list's [Nexus page](https://www.nexusmods.com/fallout4/mods/112415), open Files and choose **Manual download**, then unzip it.
   You get one file, `The Living Wasteland.wabbajack` (about 1.8 GB). The same file is also on
   [GitHub](https://github.com/mandatoryfun-games/the-living-wasteland/releases/latest), without the zip. Put it anywhere; it is not a
   mod, so do not add it to a mod manager.
3. Start Wabbajack, log in to Nexus Mods when it asks, choose to install from a file on your PC ("Install From
   Disk" or "Install from file", depending on the version) and pick that file.
4. Install location: a new, empty folder such as `D:\Games\LivingWasteland`. Not inside Program Files, not in
   either game's folder, not on the desktop. Downloads: anywhere with the space.
5. Start the install. Without Nexus Premium, a browser opens for each download: click the slow download each
   time.
6. When it says it is done, open the install folder and start `ModOrganizer.exe` once. It opens with the
   profile "The Living Wasteland" and the game set to the copy in `Stock Game` inside the install folder.
   Close it again.

The list plays from its own copy of the game (`Stock Game`). Your Steam installs are only read; you can keep
playing them unchanged.

## Set up Mantella

Do this before you start the game for the first time: the server also puts the list's own settings in place
(your body and hands, the flashlight), and the game reads them as it starts.

1. Run `mods\MantellaServer\setup.bat` in the install folder. The first time it installs its own Python and
   packages (about 1 GB, several minutes), then opens the Setup page at http://localhost:4999/setup.
2. Work through every line marked "To do": the game folder, the Mantella mod folder, your OpenRouter key and
   the voice server's address. "Build voices from your game" makes the characters' voices from your copy of
   the game (about 10 minutes); wait for it to finish before you play.
3. When the page says "Ready", you are set.

### The voice server

The characters speak through OmniVoice, a voice server that needs an NVIDIA graphics card. Run it on a second
PC on your network if you have one: the game then keeps the whole graphics card, and that is how the list was
played and tested. On the PC you play on, it needs about 4-5 GB of graphics memory free while you play. The
steps below are done on whichever PC runs it.

1. Install Python 3.12.10 from https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe and tick **Add
   python.exe to PATH** on its first page. Not the newest Python: the voice server does not install on 3.14 or later.
   (Mantella's server brings its own Python; this one is only for the voice server.)
2. Download https://github.com/mandatoryfun-games/OmniSkyrim (Code > Download ZIP) and unpack it to a folder of its own.
3. Run `start.bat` there once. It sets itself up and downloads its model (2-3 GB); wait for
   `Server starting on http://0.0.0.0:7860`, then close the window.
4. On Mantella's Setup page, the voice server's address is `http://localhost:7860` on the same PC, or
   `http://<that PC's address>:7860` on another one.

If `start.bat` says it finds no matching version of torch, it used another Python on that PC. Open a new command
window, type `python --version`, and when it says 3.12, delete the `venv` folder in the voice server's folder and run
`start.bat` again.

Before you play, start it with `start_omnivoice.bat`, like the Mantella server. If it ever stops, it starts
again by itself within seconds. To stop it for good, run `stop_omnivoice.bat`.

## Play

1. Start the Mantella server first, every time: `start.bat` in `mods\MantellaServer`. Leave its window open while
   you play.
2. Start `ModOrganizer.exe`, pick **F4SE VR** in the drop-down at the top right, and press Run. Always start the
   game this way, never from Steam.
3. At the main menu, wait about 10 seconds before clicking New.

### A new game

- Mantella starts when you are out of Vault 111: before that, people only say the game's own lines. There is
  no tutorial: walk up to someone and speak.
- After the mirror in the bathroom, wait about a minute, until the messages in the corner of your view stop.
  Then save, quit to the main menu (not the desktop) and load that save. FRIK, the full-body mod, only picks
  up your character properly after a load: until then you may have the wrong body or be unable to move.
- The last-chance character menu at the Vault 111 lift is gone and the first lift ride looks odd; both come
  with the fix that stops a crash there.
- Once out of the vault, if your Pip-Boy is invisible: save, quit to the main menu (not the desktop) and load
  that save.

### Fit the body to you

The list comes with FRIK's standard body size. If your arms are too short or too long, or the body sits too high
or too low, hold both controllers' sticks in to open FRIK's menu and adjust it there. It is kept between games.

### Talking to people

Walk up to someone and speak. What you can say, and how to start and end a conversation, is on the Cheatsheet
page (http://localhost:4999). Mantella serves one playthrough until you restart it: to play a different
character or start a new game, close and restart the Mantella server first.

## If something goes wrong

- Beeps in the middle of a conversation usually mean your OpenRouter account is out of credit.
- The Mantella server's window and its Setup page say what is wrong in plain words; its log is in
  `Documents\My Games\Mantella`.
- A crash: Buffout 4 writes a crash log to `Documents\My Games\Fallout4VR\F4SE`. Include it when you ask for
  help, and say whether you changed anything in the list.

## Updating

Download the new version's file from the [Nexus page](https://www.nexusmods.com/fallout4/mods/112415) and install it with Wabbajack into the same folders as before: it
updates the list in place. Your saves, your Mantella settings, key, memories and conversation
histories are in `Documents\My Games` and stay as they are. Mantella's own Python (in
`AppData\Local\Mantella`) stays too: you do not run `setup.bat` again. When an update changes what the server
needs, `start.bat` installs it before the server starts.
