# GCP Compute Engine Deployment Guide

This folder configures the unified GCP VM deployment for **Pashupati Corp**:
- **Caddy** (`:80`, `:443`): Automatic Let's Encrypt HTTPS TLS + security headers for `pashupaticorp.com`.
- **Next.js (`web`)**: Standalone Node.js server built from `deploy/Dockerfile`.
- **PostgreSQL (`postgres`)**: Private internal Docker network only (never exposed to the public internet).

---

## 1. One-Time GCP VM Preparation

1. Create an Ubuntu 22.04/24.04 LTS VM in Google Cloud Compute Engine (`e2-small` or `e2-medium`).
2. Allow **HTTP (80)** and **HTTPS (443)** in the GCP VPC Firewall rules; restrict **SSH (22)** to trusted IPs / GitHub deploy access.
3. Point `pashupaticorp.com` and `www.pashupaticorp.com` DNS `A` records to the GCP VM external IP.
4. Install Docker & Docker Compose plugin on the VM, then clone the repository:
   ```bash
   sudo mkdir -p /opt/pashupati-corp
   sudo chown $USER:$USER /opt/pashupati-corp
   git clone https://github.com/aravworks/pashupati-corp-website.git /opt/pashupati-corp
   cd /opt/pashupati-corp
   cp .env.example .env
   # Edit .env with strong POSTGRES_PASSWORD, EMAIL_PROVIDER, and API keys
   docker compose --env-file .env -f deploy/docker-compose.yml up -d --build
   ```

## 2. GitHub Actions Deployment Configuration

To enable automated deployment from `.github/workflows/deploy-gcp.yml` on every push to `main`:

### GitHub Repository Secrets (`Settings -> Secrets and variables -> Actions -> Secrets`)
| Secret Name | Value |
| :--- | :--- |
| `GCP_VM_HOST` | Public IP or hostname of your GCP Compute Engine VM |
| `GCP_VM_USER` | SSH username on the GCP VM |
| `GCP_VM_SSH_KEY` | Private SSH key authorized in `~/.ssh/authorized_keys` on the VM |
| `GCP_VM_PORT` | *(Optional)* SSH port, defaults to `22` |
| `GCP_DEPLOY_PATH` | *(Optional)* App path on the VM, defaults to `/opt/pashupati-corp` |

### GitHub Repository Variable (`Settings -> Secrets and variables -> Actions -> Variables`)
| Variable Name | Value |
| :--- | :--- |
| `GCP_DEPLOY_ENABLED` | Set to `true` once the GCP VM and secrets above are ready |
