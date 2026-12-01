---
tags: [post, howto]
title: Disable game detection in GeForce Experience
description: A guide that stops GeForce Experience from detecting games and adding them to the GameStream library. It removes fingerprint.db and the scan locations, so only your own shortcuts show in Moonlight.
created: 2022-01-03T13:23:52+02:00
updated: 2026-06-25T18:09:02+02:00
---

So I've been using GeForce Experience GameStream for the last couple of months. I was using Parsec before, but I've recently obtained a Surface Pro X and Parsec has no native Windows on ARM64 client, whilst Moonlight does.. that combined with that shiny new RTX 3090, well there you go.

One of the (many) things that bugged the hell out of me with NVIDIA's GeForce Experience is that half-assed "let us try and fail to detect all of your games and shit them into your GameStream library". Just give me a shortcut to my Steam and Launchbox or any other shortcut *I* feel like and get off my lawn already! It's super annoying to see a random subselection of your installed games, whilst my Steam and Launchbox libraries contain everything nice + tidy + most importantly, completely.

Anyways, I was reading about how other people go about disabling the game detection stuff and none of them seem to work permanently and satisfactorily. I started playing around with the data in `%USERPROFILE%\AppData\Local\NVIDIA\NvBackend` and  discovered that the root culprit of that half-assed game detection feature is a thing called `fingerprint.db` which is actually an XML file with hashes of game executables so GeForce Experience can "detect" an installed instance of a game they know about. It then adds such a detected game to the GameStream library. If you hate this as deeply as I do, follow these steps to forever have GameStream STFU and only have your own shortcuts + Steam (I'm assuming here you don't care about any data in GeForce Experience GameStream - if you do, make backups first and/or be careful, stuff will get detroyed):

1. First, start a `cmd.exe` as Administrator
2. Stop the relevant container services first so we can fuck around with the data: `sc stop NvContainerLocalSystem`
3. Open the NvBackend folder: `explorer %USERPROFILE%\AppData\Local\NVIDIA\NvBackend`
4. Delete everything except the `ApplicationOntology` folder there
5. Edit the file `ApplicationOntology\data\fingerprint.db`, make it look like this:

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <FingerprintDB></FingerprintDB>
   ```

6. Ok, deep breath. Since GeForce Experience will update this file at will, and we don't want that, let's make that file very much read-only. Right-click on the `fingerprint.db` file and select "Properties". Go to the "Security" tab. Click on the "Advanced" button and in the dialog that pops up, click on "Disable inheritance". It will warn you and after you accept, you will see a completely empty permissions list. Click on the "Add" button to add a new permission and in the resulting dialog, click on the "Select a principal" link (the blue underlined text near the top of the dialog). in the field named "Enter the object name to select", fill in: `Everyone` and click "Ok". Now, leave the "Type" field as `Allow` and make sure "Basic permissions" only has `Read` and `Read & execute`. Click the "Ok" button. You should now see the previously empty permissions list, with only one entry in it, i.e., for "Everyone", with only `Read- & execute` permissions. Click on "Apply" and then "Ok". The `fingerprint.db` file is now unwritable.

7. We're ready to start the backend service again. So go to your administratively privileged `cmd.exe` you used before and do: `sc start NvContainerLocalSystem`. If you are still watching the `NvBackend` folder with Explorer, you'll notice a bunch of files being created.

8. Go to GeForce Experience, log-in if you have to and click on the "Settings" icon (the gear icon). On the left-hand side, you'll see a bunch of tabs. Select "Games  & apps". In the "Scan Location" field you'll see a bunch of directories. Remove them all. The field should be empty.

9. Still in the "Settings section of GeForce Experience, now click on the last tab, called "Shield". Make sure you enable the "GameStream" switch there. Finally, use the "Add" button to add a program of your liking. Steam seems to be hardcoded, so you don't need to add that, but here you can essentially add any application you'd like.

10. Go to a GeForce Experience client, like [Moonlight](https://moonlight-stream.org/), connect to the GameStream server you've just so diligently set-up and marvel at the peace + quiet of only your own apps there.

Pfew! You don't have to worry about GeForce Experience and NVIDIA driver updates. Just know that if you do a complete fresh install of the driver, with wiping of old settings, then you'd have to do the above again. If you do any regular express upgrades though, and/or if GeForce Experience fetches an updated `fingerprint.db`, you have nothing to worry, the read-only bits prevent the file from being updated.

I've ran with this setup for about 4 months now and am very happy with it (don't get me started on NVIDIA's driver though.. NvContainers.. NvTelemetry.. grumble). Hope this helps someone!

Edit: for those curious as to why this works: without `fingerprint.db`, Geforce Experience cannot recognize any game automatically and thus it can't add anything. We empty the "Scan locations" list so it doesn't uselessly scan directories for stuff it can't recognize anyway.
