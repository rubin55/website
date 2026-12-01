---
tags: [note, config, operations]
title: Mail server setup notes
description: Notes about how to set up a self-hosted mail server with Postfix, Dovecot, Rspamd and the necessary DNS records such as SPF, DKIM, DMARC, DANE and MTA-STS. It also gives important do's and don'ts and explains spam and ham training.
created: 2026-07-09T16:19:34+02:00
---

- **Postfix**
  - `smtpd_tls_security_level = may` for inbound MX.
  - Don’t over-restrict TLS ciphers
  - `postscreen` on port 25/465/587.
  - `smtpd_milters` or `smtpd_proxy_filter` integration with Rspamd.
  - Dovecot SASL for ports 465/587.
  - DANE for outbound: `smtp_tls_security_level = dane`, with local validating DNS resolver.

- **Dovecot**
  - Mail storage: `mdbox` or `maildir`; I’d pick `maildir` for simplicity unless you want Dovecot-native features.
  - LMTP delivery from Postfix to Dovecot.
  - Sieve via Pigeonhole.
  - Disable plaintext auth except over TLS.

- **Rspamd**
  - DKIM signing.
  - SPF, DKIM, DMARC validation.
  - ARC if forwarding/list behavior matters.
  - Redis-backed Bayes/reputation/rate limits.
  - ClamAV integration.
  - Greylisting cautiously; don’t make your server annoying.

- **DNS**
  - SPF record.
  - DKIM selector records.
  - DMARC record, initially `p=none`, then move to `quarantine`/`reject`.
  - MX, A/AAAA, PTR/rDNS, HELO name all aligned.
  - DNSSEC signed zone.
  - TLSA records for DANE.
  - MTA-STS TXT + HTTPS policy.
  - TLS-RPT reporting.

## Important do's and don'ts

For a serious self-hosted MTA:

  - Keep full Postfix logs.
  - Log queue ID, remote MX, SMTP response, TLS used.
  - Implement SPF/DKIM/DMARC perfectly.
  - Align HELO, PTR, MX, A/AAAA.
  - Sign with DKIM consistently.
  - Avoid shared/bad-reputation IP ranges.
  - Warm up volume slowly.
  - Monitor Google Postmaster Tools.
  - Use Microsoft SNDS/JMRP if applicable.
  - Monitor DMARC aggregate reports.
  - Publish `postmaster@` and `abuse@`.
  - Avoid sending bulk/marketing from the same IP as human/transactional mail.

## How spam / ham training would work

E-mail client moves message to Junk
        ↓
Dovecot IMAP sees the move
        ↓
IMAPSieve triggers script/rule
        ↓
script calls rspamc learn_spam

