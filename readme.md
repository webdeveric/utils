# @webdeveric/utils

[![NodeJS](https://github.com/webdeveric/utils/actions/workflows/node.js.yml/badge.svg)](https://github.com/webdeveric/utils/actions/workflows/node.js.yml) [![Release](https://github.com/webdeveric/utils/actions/workflows/release.yml/badge.svg)](https://github.com/webdeveric/utils/actions/workflows/release.yml)

## Install

### `pnpm`

```shell
pnpm add @webdeveric/utils
```

### `npm`

```shell
npm i @webdeveric/utils --save
```

### `yarn`

```shell
yarn add @webdeveric/utils
```

## Usage

This package is ESM only and has no root entry point.

Import each utility from its own subpath:

```ts
import { chunk } from '@webdeveric/utils/chunk';
import { assertIsString } from '@webdeveric/utils/assertion/assertIsString';
import { isString } from '@webdeveric/utils/predicate/isString';
import { shape } from '@webdeveric/utils/predicate/factory/shape';

import type { Primitive } from '@webdeveric/utils/types/common';
```
