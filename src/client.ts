import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { A2A } from "./resources/a2-a.js";
import { AgentAuth } from "./resources/agent-auth.js";
import { AlgoVoiAuditVerifier } from "./resources/algo-voi-audit-verifier.js";
import { AlgoVoiVerifiableCommsAgent } from "./resources/algo-voi-verifiable-comms-agent.js";
import { Ap2 } from "./resources/ap2.js";
import { AtbLicense } from "./resources/atb-license.js";
import { Bazaar } from "./resources/bazaar.js";
import { Checkout } from "./resources/checkout.js";
import { Compliance } from "./resources/compliance.js";
import { Customers } from "./resources/customers.js";
import { Discovery } from "./resources/discovery.js";
import { Health } from "./resources/health.js";
import { MandatePortal } from "./resources/mandate-portal.js";
import { Mandate } from "./resources/mandate.js";
import { MeshFederation } from "./resources/mesh-federation.js";
import { Meta } from "./resources/meta.js";
import { Mpp } from "./resources/mpp.js";
import { PayableA2A } from "./resources/payable-a2-a.js";
import { PayableIdentity } from "./resources/payable-identity.js";
import { Payable } from "./resources/payable.js";
import { PaymentLinks } from "./resources/payment-links.js";
import { Payouts } from "./resources/payouts.js";
import { Profiles } from "./resources/profiles.js";
import { PublicResource } from "./resources/public-resource.js";
import { Public } from "./resources/public.js";
import { RecurrPublic } from "./resources/recurr-public.js";
import { Recurr } from "./resources/recurr.js";
import { RecurringContracts } from "./resources/recurring-contracts.js";
import { RecurringHostedAuth } from "./resources/recurring-hosted-auth.js";
import { Recurring } from "./resources/recurring.js";
import { Resources } from "./resources/resources.js";
import { Signup } from "./resources/signup.js";
import { Subscriptions } from "./resources/subscriptions.js";
import { SuiteStore } from "./resources/suite-store.js";
import { Verify } from "./resources/verify.js";
import { WellKnown } from "./resources/well-known.js";
import { X402Protected } from "./resources/x402-protected.js";
import { X402 } from "./resources/x402.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Operations tagged A2a across 2 of this provider's published API definitions:
 * algovoi-co-uk-clinic-openapi.json, algovoi-co-uk-gateway-openapi.json. Each path carries the
 * servers of the definition it was published in.
 */
export class AlgovoiCoUkClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  #a2A?: A2A;
  #agentAuth?: AgentAuth;
  #algoVoiAuditVerifier?: AlgoVoiAuditVerifier;
  #algoVoiVerifiableCommsAgent?: AlgoVoiVerifiableCommsAgent;
  #ap2?: Ap2;
  #atbLicense?: AtbLicense;
  #bazaar?: Bazaar;
  #checkout?: Checkout;
  #compliance?: Compliance;
  #customers?: Customers;
  #discovery?: Discovery;
  #health?: Health;
  #mandate?: Mandate;
  #mandatePortal?: MandatePortal;
  #meshFederation?: MeshFederation;
  #meta?: Meta;
  #mpp?: Mpp;
  #payableA2A?: PayableA2A;
  #payable?: Payable;
  #payableIdentity?: PayableIdentity;
  #paymentLinks?: PaymentLinks;
  #payouts?: Payouts;
  #profiles?: Profiles;
  #public?: Public;
  #publicResource?: PublicResource;
  #recurr?: Recurr;
  #recurrPublic?: RecurrPublic;
  #recurring?: Recurring;
  #recurringContracts?: RecurringContracts;
  #recurringHostedAuth?: RecurringHostedAuth;
  #resources?: Resources;
  #signup?: Signup;
  #subscriptions?: Subscriptions;
  #suiteStore?: SuiteStore;
  #verify?: Verify;
  #wellKnown?: WellKnown;
  #x402?: X402;
  #x402Protected?: X402Protected;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ALGOVOI_CO_UK_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AlgovoiCoUkClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);
  }

  get a2A(): A2A {
    return (this.#a2A ??= new A2A(this.#rawClient, this.#servers));
  }

  get agentAuth(): AgentAuth {
    return (this.#agentAuth ??= new AgentAuth(this.#rawClient, this.#servers));
  }

  get algoVoiAuditVerifier(): AlgoVoiAuditVerifier {
    return (this.#algoVoiAuditVerifier ??= new AlgoVoiAuditVerifier(this.#rawClient, this.#servers));
  }

  get algoVoiVerifiableCommsAgent(): AlgoVoiVerifiableCommsAgent {
    return (this.#algoVoiVerifiableCommsAgent ??= new AlgoVoiVerifiableCommsAgent(
      this.#rawClient,
      this.#servers,
    ));
  }

  get ap2(): Ap2 {
    return (this.#ap2 ??= new Ap2(this.#rawClient, this.#servers));
  }

  get atbLicense(): AtbLicense {
    return (this.#atbLicense ??= new AtbLicense(this.#rawClient, this.#servers));
  }

  get bazaar(): Bazaar {
    return (this.#bazaar ??= new Bazaar(this.#rawClient, this.#servers));
  }

  get checkout(): Checkout {
    return (this.#checkout ??= new Checkout(this.#rawClient, this.#servers));
  }

  get compliance(): Compliance {
    return (this.#compliance ??= new Compliance(this.#rawClient, this.#servers));
  }

  get customers(): Customers {
    return (this.#customers ??= new Customers(this.#rawClient, this.#servers));
  }

  /**
   * Resource discovery and manifest endpoints
   */
  get discovery(): Discovery {
    return (this.#discovery ??= new Discovery(this.#rawClient, this.#servers));
  }

  get health(): Health {
    return (this.#health ??= new Health(this.#rawClient, this.#servers));
  }

  get mandate(): Mandate {
    return (this.#mandate ??= new Mandate(this.#rawClient, this.#servers));
  }

  get mandatePortal(): MandatePortal {
    return (this.#mandatePortal ??= new MandatePortal(this.#rawClient, this.#servers));
  }

  get meshFederation(): MeshFederation {
    return (this.#meshFederation ??= new MeshFederation(this.#rawClient, this.#servers));
  }

  /**
   * Service metadata and health
   */
  get meta(): Meta {
    return (this.#meta ??= new Meta(this.#rawClient, this.#servers));
  }

  get mpp(): Mpp {
    return (this.#mpp ??= new Mpp(this.#rawClient, this.#servers));
  }

  get payableA2A(): PayableA2A {
    return (this.#payableA2A ??= new PayableA2A(this.#rawClient, this.#servers));
  }

  get payable(): Payable {
    return (this.#payable ??= new Payable(this.#rawClient, this.#servers));
  }

  get payableIdentity(): PayableIdentity {
    return (this.#payableIdentity ??= new PayableIdentity(this.#rawClient, this.#servers));
  }

  get paymentLinks(): PaymentLinks {
    return (this.#paymentLinks ??= new PaymentLinks(this.#rawClient, this.#servers));
  }

  get payouts(): Payouts {
    return (this.#payouts ??= new Payouts(this.#rawClient, this.#servers));
  }

  /**
   * Payable and free bench profiles
   */
  get profiles(): Profiles {
    return (this.#profiles ??= new Profiles(this.#rawClient, this.#servers));
  }

  get public(): Public {
    return (this.#public ??= new Public(this.#rawClient, this.#servers));
  }

  get publicResource(): PublicResource {
    return (this.#publicResource ??= new PublicResource(this.#rawClient, this.#servers));
  }

  get recurr(): Recurr {
    return (this.#recurr ??= new Recurr(this.#rawClient, this.#servers));
  }

  get recurrPublic(): RecurrPublic {
    return (this.#recurrPublic ??= new RecurrPublic(this.#rawClient, this.#servers));
  }

  get recurring(): Recurring {
    return (this.#recurring ??= new Recurring(this.#rawClient, this.#servers));
  }

  get recurringContracts(): RecurringContracts {
    return (this.#recurringContracts ??= new RecurringContracts(this.#rawClient, this.#servers));
  }

  get recurringHostedAuth(): RecurringHostedAuth {
    return (this.#recurringHostedAuth ??= new RecurringHostedAuth(this.#rawClient, this.#servers));
  }

  get resources(): Resources {
    return (this.#resources ??= new Resources(this.#rawClient, this.#servers));
  }

  get signup(): Signup {
    return (this.#signup ??= new Signup(this.#rawClient, this.#servers));
  }

  get subscriptions(): Subscriptions {
    return (this.#subscriptions ??= new Subscriptions(this.#rawClient, this.#servers));
  }

  get suiteStore(): SuiteStore {
    return (this.#suiteStore ??= new SuiteStore(this.#rawClient, this.#servers));
  }

  get verify(): Verify {
    return (this.#verify ??= new Verify(this.#rawClient, this.#servers));
  }

  get wellKnown(): WellKnown {
    return (this.#wellKnown ??= new WellKnown(this.#rawClient, this.#servers));
  }

  get x402(): X402 {
    return (this.#x402 ??= new X402(this.#rawClient, this.#servers));
  }

  get x402Protected(): X402Protected {
    return (this.#x402Protected ??= new X402Protected(this.#rawClient, this.#servers));
  }
}
