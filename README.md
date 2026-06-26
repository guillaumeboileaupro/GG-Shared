# personal-cloud-shared

Shared TypeScript DTOs and types for Personal Cloud services.

## Scope

This package is mostly type-only. The current test base therefore focuses on:

- the build output being loadable
- runtime constants exposed by the package root
- explicit confirmation that type-only modules stay empty at runtime

## Install

```bash
npm install personal-cloud-shared
```

## Build

```bash
npm run build
```

## Tests

```bash
npm test
npm run test:cov
```

Notes:

- tests run against the compiled `dist/` output
- coverage is limited to executable runtime code, not type-only declarations
- `coverage/` should not be committed

## Usage

```ts
import { UserDto, LoginRequestDto } from "personal-cloud-shared";

const login: LoginRequestDto = {
  email: "user@example.com",
  password: "secret"
};

const user: UserDto = {
  id: "user_1",
  email: "user@example.com",
  displayName: "User",
  role: "user"
};
```
