import alchemy from "alchemy";
import { EmailSender, RateLimit, SvelteKit, Worker } from "alchemy/cloudflare";
import { config } from "dotenv";

config({ path: "./.env" });
config({ path: "./apps/web/.env" });
config({ path: "./apps/server/.env" });

const app = await alchemy("Personal-website", {
  password: alchemy.env.SECRET_PASSPHRASE!,
});

const email = EmailSender({
  destinationAddress: "abdelilah4dev@gmail.com",
  allowedSenderAddresses: ["contact@ar7al.dev"],
});

const contactRateLimit = RateLimit({
  namespace_id: 1001,
  simple: {
    limit: 5,
    period: 60,
  },
});

export const server = await Worker("server", {
  cwd: "apps/server",
  name: "api-portfolio",
  adopt: true,
  url: false,
  entrypoint: "src/index.ts",
  compatibility: "node",
  bindings: {
    GH_TOKEN: alchemy.secret(process.env.GH_TOKEN!),
    EMAIL: email,
    CONTACT_RATE_LIMIT: contactRateLimit,
  },
  dev: {
    port: 3000,
  },
});

export const web = await SvelteKit("web", {
  cwd: "apps/web",
  name: "portfolio",
  adopt: true,
  spa: false,
  assets: {
    not_found_handling: "404-page",
    html_handling: "drop-trailing-slash",
    run_worker_first: ["/", "/__data.json", "/api/*"],
  },
  bindings: {
    API: server,
  },
});

console.log(`Web    -> ${web.url}`);
console.log("Server -> private (service binding)");

await app.finalize();
