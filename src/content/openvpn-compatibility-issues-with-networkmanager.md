---
tags: [note, scribble, fix, operations, dutch]
title: OpenVPN compatibility issues with NetworkManager
description: "Two problems when you import a new OpenVPN configuration into NetworkManager: the proto tcp4 keyword and P12 certificates. Written in Dutch."
created: 2022-01-03T13:23:52+02:00
updated: 2026-12-01T15:36:00+01:00
---

Nieuwe OpenVPN config is niet compatible met importer van Networkmanager, door een nieuw keyword: 'proto tcp4'

Waarschijnlijk is proto iets nieuwers wat door nieuwere OpenVPN clients ondersteund wordt

P12 certificaten worden alleen door latest+greatest NetworkManager ondersteund, Op mijn desktop moest ik de .crt en .key extraheren (`openssl pkcs12 -info -in client.p12`) en de resulterende .pem files gebruiken om de verbinding op te zetten
