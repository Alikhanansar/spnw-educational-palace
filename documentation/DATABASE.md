# Database Configuration

The backend uses MongoDB Atlas through Mongoose. Database connection setup is in `backend/config/db.js`, environment configuration is loaded in `backend/config/env.js` from `backend/.env`, and database readiness is enforced on DB-dependent API routes by `backend/middleware/dbReady.middleware.js`.

## Local configuration

1. Use `backend/.env.example` as the template for a local `backend/.env`.
2. Set `MONGODB_URI` to your MongoDB Atlas cluster targeting `spnw_database`.
3. Optionally set `MONGODB_DB_NAME=spnw_database` (defaults to `spnw_database`).
4. Keep the populated `.env` file private; it is ignored by Git.
5. Start the API with `npm run dev` from the `backend/` directory.

Do not paste connection strings, usernames, passwords, or other credentials into documentation or commit them. Use a separate database and least-privilege credentials (`readWrite` scoped to `spnw_database`) for development, and configure production secrets in the deployment environment.

## Windows DNS Resolution & `MONGODB_DNS_SERVERS`

When using a `mongodb+srv://` URI, Node.js uses its built-in `c-ares` DNS resolver (`dns.resolveSrv()`). On some Windows networks (for example, when inactive adapters expose site-local IPv6 DNS `fec0:0:0:ffff::*` or VPN/tether adapters), `c-ares` can default to `127.0.0.1` and fail with `querySrv ECONNREFUSED`.

- **Preferred fix (OS-level)**: Configure an explicit IPv4 DNS server on your active Windows network adapter (or disable unused adapters with site-local IPv6 placeholders), or use Atlas's standard non-SRV `mongodb://` connection string.
- **Automatic OS DNS detection**: If `dns.getServers()` only contains loopback addresses (`127.0.0.1` / `::1`) on Windows, `backend/config/db.js` automatically reads your active Windows OS-configured IPv4 DNS server(s) via `netsh` rather than hardcoding third-party public DNS servers.
- **Configurable override (`MONGODB_DNS_SERVERS`)**: If needed, you can specify comma-separated resolver IPs in `backend/.env` (for example, your router/ISP/corporate DNS).
  - **Security & privacy implications**: Configuring third-party public DNS resolvers (such as `1.1.1.1` or `8.8.8.8`) routes unencrypted UDP/TCP port-53 DNS lookups for your MongoDB cluster hostname outside your local network/ISP to that provider. For stronger privacy, prefer your trusted local/OS DNS, DNS-over-HTTPS/TLS at the OS level, or a standard `mongodb://` connection string.

## Readiness & Error Behavior

- `bufferCommands` is disabled in Mongoose so disconnected requests fail immediately rather than stalling for 10 seconds.
- `GET /api/health` always responds with HTTP `200` and reports `database.status`, `database.ready`, and `database.name`.
- `GET /api/health/ready` returns HTTP `200` when MongoDB is connected and HTTP `503` when disconnected.
- Database-dependent `/api/*` endpoints return HTTP `503` while MongoDB is disconnected.

## Models

Mongoose models are kept in `backend/models/`. Each model defines its own schema and is used by the backend services. Database access and connection lifecycle belong to the backend; the frontend should communicate with the API rather than connect directly to MongoDB.
