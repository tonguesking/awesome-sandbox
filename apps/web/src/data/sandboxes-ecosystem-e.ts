import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entries verified from issue #138 (2026-12-30), the last daily
 * discovery pass of the year.
 *
 * Kept in a separate module so the catalog files stay under Biome's
 * 1 MiB lint limit; spread into ECOSYSTEM_SANDBOXES from
 * sandboxes-ecosystem.ts like the other parts.
 *
 * Every populated field comes from a first-party source: the vendor's site or
 * docs, or the project's own repository. Discovery posts were used only to find
 * candidates. Each entry records the source it was checked against; the shared
 * discovery evidence, the candidates that were left out and the reasons are in
 * the pull request for issue #138.
 */
export const ECOSYSTEM_SANDBOXES_E: Sandbox[] = [
  {
    id: "glassbox",
    slug: "glassbox",
    name: "ByteHooks GlassBox",
    description:
      "Hardware-isolated microVM sandboxes for AI agents booted from any public OCI image, with egress rules, read-only and hidden paths enforced outside the guest, an optional record of processes, files, connections and LLM calls, and pause, resume and live fork, billed per second from prepaid credit.",
    logo: "GB",
    logoBg: "#030712",
    logoTextColor: "#38BDF8",
    website: "https://www.bytehooks.com/glassbox",
    documentation: "https://docs.bytehooks.com",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "MicroVM", "Code Execution"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: false,
      other: [
        "Each sandbox is a microVM with its own kernel that boots an OCI image from Docker Hub, GitHub Container Registry or Google's registries; the vendor does not name the hypervisor",
        "Controls are enforced outside the guest, so code inside cannot turn them off",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: true,
    },
    capabilities: {
      persistent: true,
      snapshot: false,
      fork: true,
      gpu: false,
      desktop: false,
      mobile: false,
      browser: false,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: null,
      mcp: false,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      sessionLimit:
        "60 to 86,400 seconds by default, 3,600 if unset, or always-on until removed; a paused sandbox keeps its lifetime clock stopped and can stay paused for up to 7 days in total",
    },
    sdkLanguages: ["TypeScript", "Rust", "Go"],
    pricing: {
      model: ["Free Tier", "Pay as you go", "Enterprise"],
      freeTier: true,
      pricingUrl: "https://docs.bytehooks.com/concepts/billing/",
      verifiedAt: "2026-12-30",
      costSummary:
        "Every UTC day includes 10 hours of running time for one free-size sandbox of up to 1 vCPU and 512 MiB. Past that, and for every larger size, a running sandbox costs $0.030 per vCPU-hour plus $0.008 per GiB-hour, so 2 vCPU with 4 GiB is $0.092 an hour, billed per second from prepaid credit with a $5 minimum top-up and no subscription. A paused sandbox is billed for memory only, and a fork is billed as a new sandbox. Console sizes are Free (1 vCPU, 512 MiB), Small (1, 2 GiB), Medium (2, 4 GiB), Large (4, 8 GiB) and X-Large (8, 16 GiB); the API accepts 1 to 8 vCPUs and 128 to 16,384 MiB. Invoiced and self-hosted enterprise deployment is quoted on contact.",
      billingUnit: "per second of running time, vCPU-hours plus GiB-hours",
      transparency: "official_verified",
    },
    techSpecs: {
      maxRam: "16,384 MiB",
      maxVcpu: "8 vCPUs",
      storageLimit: "Not published; files can be written up to 16 MiB per upload",
      bootTime: "About 2 seconds from request to a running sandbox (vendor-claimed)",
      networkIsolation:
        "Every sandbox is a microVM with its own kernel and cannot reach the host or other sandboxes, even as root. Egress is public internet with private ranges and cloud metadata endpoints always blocked, a strict allowlist of host names, wildcards, IP addresses or CIDRs, or no network at all; rules can change while the sandbox runs and open connections they no longer allow are closed. Read-only and hidden paths are fixed at create time and enforced outside the VM.",
      operatingSystems: ["Linux guest from any public OCI image"],
    },
    overview:
      "GlassBox is the sandbox product of ByteHooks, a vendor that also sells agent and model benchmarks. A sandbox is a microVM booted from an OCI image, with its own kernel, 1 to 8 vCPUs and 128 to 16,384 MiB of memory, created from a console at platform.bytehooks.com, a JSON HTTP API at glassbox-api.bytehooks.com/glassbox or the TypeScript, Rust and Go SDKs, with a bearer API key. Commands run through exec and streamed exec as an unprivileged user unless the sandbox was created as root; files can be listed, read and written up to 16 MiB per upload; and the network policy can be replaced while the sandbox runs, with a list of the connections it blocked. Three controls sit outside the guest: egress rules, read-only paths and hidden paths removed from the image before boot, so code inside cannot disable them. Activity capture is optional and records the process tree with exit codes and peak memory, file reads and writes, outbound and listening connections, HTTPS requests and LLM calls with model and token counts, retrievable as JSON or as OTLP traces sent to an OpenTelemetry endpoint. Pause suspends the VM with its memory and running processes kept and bills memory only, and a sandbox created as forkable can be forked into an exact copy that starts from the same memory and files on the same host. Limits: a sandbox cannot be restarted once removed; there is no published snapshot beyond pause and fork; GPU, desktop and browser workloads are sold as separate ByteHooks products, AIDex and Webnomads, rather than GlassBox options; and the vendor names neither the hypervisor nor a storage limit.",
    keyFeatures: [
      "A microVM with its own kernel per sandbox, booted from any public Docker Hub, GHCR or Google registry image",
      "Egress modes public, allowlist or none, with private ranges and metadata endpoints always blocked",
      "Network rules can be changed while the sandbox runs, and blocked connections are listed",
      "Read-only and hidden paths enforced outside the VM and fixed for the sandbox's life",
      "Optional activity record of processes, files, connections, HTTPS calls and LLM tokens, exportable as OTLP",
      "Pause keeps memory and processes and bills memory only; forkable sandboxes can be forked live",
      "TypeScript, Rust and Go SDKs over a JSON HTTP API",
      "10 free sandbox-hours a day on 1 vCPU / 512 MiB, then $0.030 per vCPU-hour plus $0.008 per GiB-hour billed per second",
    ],
    sampleCode: {
      language: "bash",
      filename: "glassbox-quickstart.sh",
      code: `API=https://glassbox-api.bytehooks.com/glassbox
AUTH="Authorization: Bearer $GLASSBOX_API_KEY"

ID=$(curl -s -H "$AUTH" -H 'Content-Type: application/json' \\
  -d '{"image":"python:3.12-slim"}' $API/sandboxes | jq -r .sandbox.id)

# Poll until "running"
curl -s -H "$AUTH" $API/sandboxes/$ID | jq -r .sandbox.status

curl -s -H "$AUTH" -H 'Content-Type: application/json' \\
  -d '{"command":"python3","args":["-c","print(6 * 7)"]}' \\
  $API/sandboxes/$ID/exec | jq .outcome

curl -s -X DELETE -H "$AUTH" $API/sandboxes/$ID`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["e2b", "daytona", "modal"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "egress-and-credential-isolation",
      "idle-bill-guide",
    ],
    createdAt: "2026-12-30",
    updatedAt: "2026-12-30",
  },
];
