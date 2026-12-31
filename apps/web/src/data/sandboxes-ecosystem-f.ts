import type { Sandbox } from "../types/sandbox";

/**
 * Catalog entry verified from issue #140 (2026-12-31).
 *
 * Kept in a separate module so the catalog files stay under Biome's
 * 1 MiB lint limit; spread into ECOSYSTEM_SANDBOXES from
 * sandboxes-ecosystem.ts like the other parts.
 *
 * Every populated field comes from a first-party source: phron.net and its
 * documentation and pricing pages, or the vendor's own GitHub organization.
 * The submission form and its checked boxes were used only to find the
 * product; claims that the vendor's own pages do not state (mobile sandbox,
 * GPU, webhooks, self-hosting, BYOC) are left out or marked unknown, and the
 * pull request for issue #140 records the evidence for each field.
 */
export const ECOSYSTEM_SANDBOXES_F: Sandbox[] = [
  {
    id: "phron-sandbox",
    slug: "phron-sandbox",
    name: "Phron Sandbox",
    description:
      "Hosted Linux sandboxes for AI agents, isolated with gVisor or, as a Devbox, a whole machine with its own kernel and desktop, that pause with memory, processes and files kept and are billed by the second from a prepaid balance.",
    logo: "PH",
    logoBg: "#0B1220",
    logoTextColor: "#34D399",
    website: "https://phron.net",
    documentation: "https://phron.net/docs/sandboxes/",
    github: "https://github.com/phron-net",
    productType: "commercial_saas",
    categories: ["AI Agent Sandbox", "Code Sandbox", "Cloud Computer"],
    runtime: {
      firecracker: null,
      docker: null,
      gvisor: true,
      other: [
        "A standard Sandbox is isolated with gVisor: its system calls are answered by gVisor's Linux-compatible kernel, not the host kernel",
        "A Devbox is a Linux virtual machine with its own kernel, Docker with Buildx and Compose, systemd and a desktop; the vendor names neither the hypervisor nor a microVM runtime",
        "A Sandbox starts from a ready template (Debian 13 `base`, Wolfi `code` and `agent`, Ubuntu 26.04 `computer`) or an OCI image published from a registry, a Dockerfile or a bucket file",
      ],
    },
    deployment: {
      cloud: true,
      selfHosted: false,
      byoc: false,
    },
    capabilities: {
      persistent: true,
      snapshot: true,
      fork: true,
      gpu: null,
      desktop: true,
      mobile: false,
      browser: true,
      egressControl: true,
      autoSleep: true,
      api: true,
      sdk: true,
      cli: true,
      mcp: true,
      webhook: null,
    },
    lifecycle: {
      idleBilling: "usage_metered",
      pauseRetains: "memory",
      resumeTime:
        "Seconds (the vendor says a resume usually takes seconds and can take far longer with much data on the disk)",
      sessionLimit:
        "Idle timeout 1 to 1,440 minutes, 10 minutes by default; an optional maximum lifetime of 1 minute to 365 days; a paused Sandbox is kept for 1 hour to 365 days, 30 days by default, or until deleted",
    },
    sdkLanguages: ["Python", "JavaScript", "Go"],
    pricing: {
      model: ["Pay as you go"],
      freeTier: false,
      pricingUrl: "https://phron.net/pricing/sandboxes/",
      verifiedAt: "2026-12-31",
      costSummary:
        "A standard Sandbox costs $0.001 per vCPU-hour, $0.00095 per GiB of memory an hour and $0.000096 per GiB of disk an hour, billed by the second while it runs, so 2 vCPU with 4 GiB and a 4 GiB disk is $0.0062 an hour and about $0.75 a month when awake 2 hours a day and paused otherwise. A paused Sandbox is billed only for the state it keeps, at the same $0.000096 per GiB an hour, with no vCPU charge, and a paused Sandbox is kept 30 days by default. Template storage is $0.000096 per GiB an hour in whole hours per published version. Devboxes cost $0.0011 per vCPU-hour plus $0.0022 per GiB-hour on the Standard tier and $0.0014 plus $0.0031 on the Performance tier, with 10 GiB of disk free for each vCPU; inbound and outbound traffic are free. Sizes run from 1 to 24 vCPUs and 2 to 96 GiB of memory, with a disk of 2 to 40 GiB per vCPU up to 640 GiB. Usage is drawn from a prepaid Wallet balance with no subscription; no free tier is published, and the site's one-time US$50 setup credit is a time-limited promotion rather than a standing free allowance.",
      billingUnit: "per second while running, plus per GiB-hour for kept paused state",
      transparency: "official_verified",
    },
    techSpecs: {
      maxVcpu: "24 vCPUs",
      maxRam: "96 GiB",
      storageLimit:
        "640 GiB for a standard Sandbox (2 to 40 GiB per vCPU); a Devbox has 10 GiB of free disk per vCPU and a maximum of 240 GiB, reached at 24 vCPUs on the Performance tier",
      bootTime: "Not published; a create that is not running within 3 seconds answers 503",
      networkIsolation:
        "A standard Sandbox runs on gVisor, so its system calls are answered by gVisor's kernel rather than the host's. Outgoing connections follow a Workspace egress policy of up to 100 allow or deny rules by domain, wildcard, CIDR or any destination, with the most specific rule deciding; a floor above every policy always blocks private and reserved ranges except attached Private Networks, Phron's own networks and outgoing mail on ports 25 and 465, and ICMP is not carried. Ports are private until made public, and the documented desktop is reachable at port 6080 by anyone with the address and password. Workspace Secrets are added to HTTPS requests to named domains outside the Sandbox and are never held in its environment, files or memory.",
      operatingSystems: [
        "Linux: Debian 13 (`base`), Wolfi Linux (`code`, `agent`) and Ubuntu 26.04 LTS (the `computer` Devbox)",
        "Any linux/amd64 OCI image published as a template",
      ],
    },
    overview:
      "Phron Sandbox is the sandbox product of Phron, the cloud brand of ZonHoren Corp., which sells Servers, Object Storage, Shared File Systems, load balancing, image processing and LLM inference beside it. The product has two shapes. A standard Sandbox is a gVisor-isolated Linux environment started from a ready template or your own OCI image, with 1 to 24 vCPUs, up to 96 GiB of memory and a disk of up to 640 GiB, driven by the HTTP API at api.phron.net, the `phron sandbox` command line, the E2B Python and JavaScript libraries pointed at phronsandbox.com, a Go client library or Terraform. A Devbox is a whole Linux virtual machine with its own kernel, Docker and Compose, systemd and a browser desktop, for work a code sandbox cannot hold. The feature that shapes the price is the pause: a paused Sandbox normally keeps its memory, processes and files, costs only its kept state while paused, and resumes on a request to one of its preview URLs. Forks copy a running Sandbox into up to 20 copies that continue from the same memory and files, and a Devbox disk can be saved as a template. Network control is a first-class part of the product: an egress policy of up to 100 rules, a floor that always blocks private ranges and outgoing mail, preview URLs per port that are private until opened, and Secrets injected outside the machine. Limits: the vendor publishes no GPU option, no mobile sandbox holds, no self-hosted or BYOC deployment, no compliance attestation and no hypervisor for the Devbox, and a fork copies keys, tokens and the machine ID, which the docs warn about. The catalog therefore omits those claims even though the submission checked several of them.",
    keyFeatures: [
      "Standard Sandboxes isolated with gVisor; Devboxes are full Linux virtual machines with Docker and a desktop",
      "Pause keeps memory, processes and files, and is billed only for the kept state",
      "Fork a Sandbox into 1 to 20 copies that continue from its memory, processes and files",
      "Egress policy of up to 100 allow and deny rules by domain, wildcard or CIDR, enforced with a mandatory floor",
      "Workspace Secrets injected into HTTPS requests to named domains, never held inside the Sandbox",
      "Per-port preview URLs on phronsandbox.com, private by default, plus stable agent-server names",
      "HTTP API, `phron sandbox` CLI, E2B Python and JavaScript libraries, Go client library and Terraform",
      "Remote MCP server at mcp.phron.net that can run commands and read and write files inside a Sandbox",
    ],
    sampleCode: {
      language: "python",
      filename: "phron_sandbox.py",
      code: `# The E2B Python library, pointed at Phron by two environment variables:
#   export E2B_DOMAIN=phronsandbox.com
#   export E2B_API_KEY=<your Phron API key>
from e2b import Sandbox

sandbox = Sandbox.create(timeout=600)  # a standard Sandbox
print(sandbox.commands.run("echo hello").stdout)
sandbox.files.write("notes.txt", "kept")

sandbox.pause()
sandbox = Sandbox.connect(sandbox.sandbox_id)  # resumes it
print(sandbox.files.read("notes.txt"))

sandbox.kill()`,
    },
    openSource: false,
    featured: false,
    status: "active",
    alternatives: ["e2b", "daytona", "vercel-sandbox"],
    builtOn: ["gVisor"],
    relatedGuideIds: [
      "ai-agent-sandbox-guide",
      "idle-bill-guide",
      "egress-and-credential-isolation",
    ],
    createdAt: "2026-12-31",
    updatedAt: "2026-12-31",
  },
];
