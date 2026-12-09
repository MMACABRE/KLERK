# KLERK Owner Dashboard 0.1.1 (O.D.B)

Standalone English dashboard for live server readings, operational history, threshold events, and registered-site activity and storage. This release was made by OpenAI Codex. Version 0.1.1 adds compact live metric cards, improves history and threshold event feedback, and preserves long site disclosures during automatic refresh.

## Offline installation

Requires Linux x86_64, glibc 2.28 or newer, CPython 3.14, and systemd for service deployment. Download the archive and SHA-256 sidecar from the [release assets](https://github.com/MMACABRE/KLERK/releases/tag/owner-dashboard-v0.1.1).

```sh
sha256sum -c klerk-owner-dashboard-0.1.1-linux-x86_64-gnu228-py314.tar.gz.sha256
mkdir -m 0750 unpacked
tar -xzf klerk-owner-dashboard-0.1.1-linux-x86_64-gnu228-py314.tar.gz -C unpacked
cd unpacked/klerk-owner-dashboard-0.1.1-linux-x86_64-gnu228-py314
sudo install -d -o root -g root -m 0755 /opt/klerk-owner-dashboard/releases
sudo python3 install_offline.py --destination /opt/klerk-owner-dashboard/releases/0.1.1
```

The installer verifies the payload and installs from the bundled wheelhouse. Follow `app/deploy/README.md` in the extracted archive to set up the service accounts, provision the owner, register approved site sources, and configure the dashboard's HTTPS hostname.
