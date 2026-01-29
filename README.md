# personal-cloud-shared

Shared TypeScript DTOs and types for Personal Cloud services.

## Install

```bash
npm install personal-cloud-shared
```

## Build

```bash
npm run build
```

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
