# ==========================================
# Etapa 1: Chef base (cargo-chef + Rust)
# ==========================================
FROM lukemathwalker/cargo-chef:latest-rust-1-bookworm AS chef
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends pkg-config libssl-dev && rm -rf /var/lib/apt/lists/*

# ==========================================
# Etapa 2: Planner (genera recipe.json)
# ==========================================
FROM chef AS planner
COPY Cargo.toml Cargo.lock ./
COPY src ./src
RUN cargo chef prepare --recipe-path recipe.json

# ==========================================
# Etapa 3: Builder (cachea dependencias + compila binario)
# ==========================================
FROM chef AS builder
COPY --from=planner /app/recipe.json recipe.json
# Capa cacheada de dependencias externas (solo recompila si cambia Cargo.toml / Cargo.lock)
RUN cargo chef cook --release --recipe-path recipe.json
# Compilación rápida del código propio
COPY Cargo.toml Cargo.lock ./
COPY src ./src
RUN cargo build --release --bin backend

# ==========================================
# Etapa 4: Runtime (Imagen mínima Debian slim, usuario non-root)
# ==========================================
FROM debian:bookworm-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends libssl3 ca-certificates && rm -rf /var/lib/apt/lists/* \
    && useradd -r -s /usr/sbin/nologin appuser
WORKDIR /app
COPY --from=builder /app/target/release/backend /usr/local/bin/backend
RUN chown -R appuser:appuser /app
USER appuser
EXPOSE 3001
CMD ["backend"]
