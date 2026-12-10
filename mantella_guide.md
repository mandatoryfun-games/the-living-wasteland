# The Mantella guide

Mantella is what lets you talk to the people of the Commonwealth. It runs as a small server beside the game, and you
set everything up on its own web pages: http://localhost:4999, in any browser, while the server runs. This guide
follows those pages in the order of the menu at the top.

Installing it is in the [install guide](install_guide.md). In short: `setup.bat` once, then `start.bat` before the
game, every time you play.

## The basics

- Mantella starts once you are out of Vault 111.
- Walk up to someone, look at them and speak. Or aim at them and activate, and they greet you first. The microphone
  stays open for the whole conversation: no button to hold.
- Say "goodbye" to end it.
- People also talk among themselves. Walk up and speak, and you join in.
- Crouch while you speak and the conversation is whispered.

## Start

### Setup

A checklist of what Mantella needs. Put right every line marked "To do"; the page checks itself each time you open it.

- **Fallout 4 VR folder** - the `Stock Game` folder inside the list's install folder, not Steam's.
- **Mantella mod folder** - `mods\MantellaMod` inside the install folder.
- **Language model key** - the characters' replies come from a language model, paid for through OpenRouter. Make an
  account at https://openrouter.ai, add some credit, create a key at openrouter.ai/keys and paste it here. It is kept
  on your PC and never shown again.
- **Voice server** - the address of the PC that runs OmniVoice: `http://localhost:7860` if it is this one, or
  `http://<that PC's address>:7860`.
- **Voices** - press "Build voices from your game". It makes about 370 voices from your own copy of the game, so
  everyone sounds like themselves. About 10 minutes, once.
- **Microphone** - Windows must have one set as the default.

### Settings

Every setting, by tab, with a "?" that explains it. A change is saved as you make it. You do not need to change
anything here to play. Three you may want:

- **Linked Memory** (Prompts) - see [Memory Links](#memory-links). On from the start, and it costs money.
- **Vision** (Vision) - off from the start. Switched on, you can say "look at this" or "what do you see?" and they
  answer about what is in front of you. Each look costs a little.
- **Radio Check-in After** and **Radio Check-ins per Day** (Other, Advanced) - how often companions call you. 0 days
  turns their check-ins off.

### Models

Which language model answers which kind of talk: one-on-one, groups, combat, the pilot, summaries, memory. It comes
set and tested. Change it only if you know why; a blank box means "as the main model".

## People

### Characters

Give any named character another voice, or rewrite who they are. Type part of a name, change what you like and press
Save. "Undo changes" gives them back what they came with.

### Voices

Hear any voice, make a new one from a recording, and choose which voices unnamed settlers get.

To make a voice: 10 to 40 seconds of one person talking, with no music behind them. Give it a name, say whether it is
a woman's or a man's, and give it to a character or let new settlers have it. Use only a voice you have the right to
use.

### Settler Roster

Every unnamed settler you talk to becomes someone, with a name, a voice and a past of their own, and stays that person.
The roster lists them by settlement. Press a name to read or rewrite who they are, or pick another voice in their row.

### Radio Contacts

Everyone your Radio Handset can reach. You get the handset when you first step out into the world; it is in your Aid
items and is never used up. If you lose it, make another at a chemistry station.

- Use it, wait for the tone and say a name. They answer in your ear.
- It reaches companions and pilots you have talked to face to face.
- Ask a companion to come to you, and they set off and greet you when they arrive.
- They call you too: a settlement under attack, your pilot low on fuel, a companion you have not talked to for days.
  "Block" stops someone calling; you can still call them.

### Bar Singers

Put a settler on a Singing Settler microphone and they perform as an artist of your choice: that voice when they talk,
those songs when they sing. No songs or voices come with the list, so you make each singer here from your own
recordings.

First, once: press "Install the singer tools" at the top of the page, a download of up to 3 GB. Then, for each singer:

1. Give the stage name, and whether it is a woman or a man.
2. Add 10 to 40 seconds of them talking, with no music.
3. Add their songs. One clear singer over a quiet band works best; groups and duets do not.
4. Press "Make this singer". The songs are built in the background, a few minutes each.

The Mantella server must be running for them to be heard.

## In game

### Cheatsheet

Everything you can say, with the words that work. The ones to know:

| Say | What happens |
|---|---|
| "goodbye" | ends the conversation |
| "follow me", "wait here" | they come with you, or stay |
| "take a seat", "get in the power armor", "have a drink", "give me a stimpak" | companions do it |
| "what's the plan?" | a companion goes through your running missions |
| "give me a summary" | one-on-one, they recall your past conversations |
| "read this out" | they read the last note, book or terminal entry you opened |

### Vertibird Pilot

Your pilot takes spoken orders. Name the place, wait for it to be read back, then say go:

> **You:** Take us to Greentop Nursery.
> **Pilot:** Setting the location for Greentop Nursery - say when.
> **You:** Ready.
> **Pilot:** Lifting off.

In person or over the radio, the pilot can also pick you up, fly home, drop off the cargo, circle overhead, patrol and
land. Ask about the fuel or how far it is to a place, or say "you pick" and let a companion choose where to go. The
page has every phrase.

## Story

### Settlement Board

What the people you talk to have been up to, in their own words: diaries, what they remember of your talks, and how
their story has gone. Someone writes in their diary once you have talked to them three times and five days have passed
in the game. If they remember something wrong, correct or delete it here.

### Memory Links

Everyone remembers you from one conversation to the next. Linked Memory goes further: after each conversation it writes
down who did what, where and on which day, and later replies draw on it. This page shows it all - press a person, a
place or a mission to see who knows about it.

**What it costs:** it is on from the start and uses a stronger model, about $5-10 a month at heavy play, from your
OpenRouter credit.

**To switch it off:** Settings, Prompts, "Linked Memory (memory graph)", Off. Ordinary memory carries on as before.

**Loading an older save:** if people have memories from after that save, a box asks whether to keep or delete them.
Delete them and what they remember matches the save again; a copy is made first.

## If something goes wrong

- **Nobody answers** - is the server's window open? Then look at the Setup page: it says what is missing.
- **Beeps in the middle of a conversation** - usually your OpenRouter credit has run out.
- **Someone goes quiet** - say goodbye and speak to them again.
- **A voice warns that the game's scripts have stopped** - speak to someone who always answers. If they do not, do not
  save: quit and load an earlier save.
- **A different character or a new game** - close and restart the server first. It serves one playthrough at a time.
