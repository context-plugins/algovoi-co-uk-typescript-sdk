import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipientKybStatusSchema, type RecipientKybStatus } from "./recipient-kyb-status.js";
import { riskTierSchema, type RiskTier } from "./risk-tier.js";
import { actionRefSchema, type ActionRef } from "./unions/action-ref.js";
import {
  complianceBasisBindingRefSchema,
  type ComplianceBasisBindingRef,
} from "./unions/compliance-basis-binding-ref.js";
import {
  complianceBasisEvidenceSchema,
  type ComplianceBasisEvidence,
} from "./unions/compliance-basis-evidence.js";
import { complianceBasisRefSchema, type ComplianceBasisRef } from "./unions/compliance-basis-ref.js";
import { complianceReceiptJwsSchema, type ComplianceReceiptJws } from "./unions/compliance-receipt-jws.js";
import { complianceReceiptPefSchema, type ComplianceReceiptPef } from "./unions/compliance-receipt-pef.js";
import { complianceReceiptSchema, type ComplianceReceipt } from "./unions/compliance-receipt.js";
import { requestSignatureKeyidSchema, type RequestSignatureKeyid } from "./unions/request-signature-keyid.js";
import {
  requestSignatureVerifiedSchema,
  type RequestSignatureVerified,
} from "./unions/request-signature-verified.js";
import {
  requestSignerIdentityAnchoredSchema,
  type RequestSignerIdentityAnchored,
} from "./unions/request-signer-identity-anchored.js";
import { verdictSchema, type Verdict } from "./verdict.js";

export type ScreenResponse = {
  verdict: Verdict;
  sanctionsClear: boolean;
  recipientKybStatus: RecipientKybStatus;
  riskTier: RiskTier;
  reasons: string[];
  screenedAt: string;
  verdictId: string;
  networkNormalised: string;
  /**
   * @default "Reasons are intentionally generic. We do not disclose which sanctions list (if any)
   * matched — SAMLA 2018 s.20."
   */
  tippingOffNotice?: string;
  actionRef?: ActionRef;
  complianceReceipt?: ComplianceReceipt;
  complianceReceiptJws?: ComplianceReceiptJws;
  complianceReceiptPef?: ComplianceReceiptPef;
  complianceBasisRef?: ComplianceBasisRef;
  complianceBasisBindingRef?: ComplianceBasisBindingRef;
  complianceBasisEvidence?: ComplianceBasisEvidence;
  requestSignatureVerified?: RequestSignatureVerified;
  requestSignatureKeyid?: RequestSignatureKeyid;
  requestSignerIdentityAnchored?: RequestSignerIdentityAnchored;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const screenResponseSchema: Schema<ScreenResponse> = s.object<ScreenResponse>(
  {
    verdict: verdictSchema,
    sanctionsClear: s.boolean(),
    recipientKybStatus: recipientKybStatusSchema,
    riskTier: riskTierSchema,
    reasons: s.array(s.string()),
    screenedAt: s.string(),
    verdictId: s.string(),
    networkNormalised: s.string(),
    tippingOffNotice: s.defaulted(
      s.string(),
      "Reasons are intentionally generic. We do not disclose which sanctions list (if any) matched — SAMLA 2018 s.20.",
    ),
    actionRef: s.optional(s.lazy(() => actionRefSchema)),
    complianceReceipt: s.optional(s.lazy(() => complianceReceiptSchema)),
    complianceReceiptJws: s.optional(s.lazy(() => complianceReceiptJwsSchema)),
    complianceReceiptPef: s.optional(s.lazy(() => complianceReceiptPefSchema)),
    complianceBasisRef: s.optional(s.lazy(() => complianceBasisRefSchema)),
    complianceBasisBindingRef: s.optional(s.lazy(() => complianceBasisBindingRefSchema)),
    complianceBasisEvidence: s.optional(s.lazy(() => complianceBasisEvidenceSchema)),
    requestSignatureVerified: s.optional(s.lazy(() => requestSignatureVerifiedSchema)),
    requestSignatureKeyid: s.optional(s.lazy(() => requestSignatureKeyidSchema)),
    requestSignerIdentityAnchored: s.optional(s.lazy(() => requestSignerIdentityAnchoredSchema)),
    _keysMap: {
      sanctionsClear: "sanctions_clear",
      recipientKybStatus: "recipient_kyb_status",
      riskTier: "risk_tier",
      screenedAt: "screened_at",
      verdictId: "verdict_id",
      networkNormalised: "network_normalised",
      tippingOffNotice: "tipping_off_notice",
      actionRef: "action_ref",
      complianceReceipt: "compliance_receipt",
      complianceReceiptJws: "compliance_receipt_jws",
      complianceReceiptPef: "compliance_receipt_pef",
      complianceBasisRef: "compliance_basis_ref",
      complianceBasisBindingRef: "compliance_basis_binding_ref",
      complianceBasisEvidence: "compliance_basis_evidence",
      requestSignatureVerified: "request_signature_verified",
      requestSignatureKeyid: "request_signature_keyid",
      requestSignerIdentityAnchored: "request_signer_identity_anchored",
    },
  },
  { additionalProperties: s.json() },
);
