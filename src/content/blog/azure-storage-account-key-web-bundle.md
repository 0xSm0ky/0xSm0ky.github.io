---
title: "One Key in a Web Bundle: How a POS Dashboard Exposed Its Whole Azure Storage Account"
description: A public JavaScript bundle carried an Azure Storage account key, and a too-wide SAS scope turned it into access to the whole account, database backups included.
date: 2026-12-27
lang: en
draft: false
tags: ["secrets", "disclosure"]
---

A Saudi point-of-sale platform serves its dashboard as a single-page app. The main JavaScript bundle (about 8 MB, public, no login needed) carried the Azure Storage account key for the account that holds the company's database backups. An account key is the master credential for a storage account, and the bundle used it to sign SAS tokens in the browser:

```js
// main.<hash>.js
const su_key = "REDACTED_BASE64_ACCOUNT_KEY";
```

## Security culture

The company was already known for a security incident in the past. None of what follows is a one-off slip either. Each part is a choice that a security review before launch would have caught, and rotating the key fixes this account but not the process that put the key in the bundle.

## The SAS scope

A SAS (shared access signature) is a signed token that grants narrow access: this container, read-only, until this date. Done right, it is the safe way to hand a browser limited reach. The bundle's signing code was aiming at one staging upload container, but it set:

```text
sp=rwdlac
ss=b
srt=sco
sv={old-date}
```

Read that as permissions plus scope. `rwdlac` gives read, write, delete, list, add and create. `srt=sco` means service, container and object. The container name in the code was a red herring: with an account-level key and `srt=sco`, the signature covers the entire account.

A token granting only list (`sp=l`, `srt=sco`) was also accepted, which is what the proof used.

## What a read-only listing returned

The first request asked the account to enumerate its containers. It answered with HTTP 200 and 34 containers, including:

- `db-backup`, full database backups and SQL dumps
- `azure-webjobs-secrets`, Function app secret files including `host.json` and tax-authority order ID files
- `sqldbauditlogs`, SQL audit logs in `.xel` format
- `crm-invoices`, invoice exports
- `uploads`, dashboard image uploads

The same response showed public access flags on nine containers, including the invoice, report-export and two staging containers, and on three containers at the blob level.

Listing `db-backup` without a size limit returned 11 objects. Two backups were about 4.96 GB each, two were about 2.36 GB each, and two were SQL dumps. The rest were 4-byte placeholders.

The key did not stop at Blob Storage. Signed for the table service, it listed 12 tables, including `Sessions`, `ActiveInstances` and Function app diagnostic tables. Signed for the file service, it listed 8 Azure Files shares belonging to the backend Function apps. Every share root listed `site` and `LogFiles`. One serverless share also listed an `.ssh` directory.

## The fix

- **Rotate both account keys.** Anyone who fetched the bundle still has the old one.
- **Sign on the server.** Use a small backend, a user-delegation SAS or a managed identity, so the account key never reaches the browser.
- **Disable Shared Key access** if the app can use Entra ID instead.
- **Review the public containers.**
