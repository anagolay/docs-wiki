---
title: Proof of Existence
description: Anagolay Proof is the set of Workflow output.
tags:
  - proof
  - poe
---

| Name       | Value                                                            |
| ---------- | ---------------------------------------------------------------- |
| Repository | https://github.com/anagolay/anagolay-chain/tree/main/pallets/poe |
| Pallet     | Yes                                                              |

# Proof of Existence

:::tip

The proof is sufficient evidence or a sufficient argument for the truth of a proposition.

:::

## Overview

Is a structured final output of the Workflow. Each proof is different in a few aspects and similar in others.

Proof params is the collection of the operation outputs mapped via operation name. A `proofId` will always be different for different data, but not the proof params. That's because the proof params are controlled completely by the rule definition and its operations.

## Invalidations / Replacing / Updates

We can invalidate the proof by generating a new one and setting the `prev` field to the previous `proofId` we want to invalidate. In order to get the last proof which is also the valid one we must look for the proof that is not linked to any other proof, in other words where `current.proofId` does not exist in the `anyProof.prev` field.

Generic structure:

```ts
// Single item from the Workflow output
interface ProofParams {
  k: string; // a key that identifies `v`
  v: string; // output value of Workflow()
}

// Generic Proof
interface Proof {
  id: GenericId;
  data: {
    workflowId: GenericId;
    prev: GenericId;
    creator: CreatorId;
    forWhat: ForWhat;
    params: ProofParams[];
  };
}
```
