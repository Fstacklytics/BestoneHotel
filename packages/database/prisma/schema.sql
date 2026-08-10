-- Bestone Hotel Operational PostgreSQL Schema
-- Phase 1: Operational schema for inquiries, admin access, routing, notifications, and security signals.

-- Enums
DO $$ BEGIN
    CREATE TYPE "InquiryStatus" AS ENUM ('submitted', 'acknowledged', 'under_review', 'responded', 'awaiting_guest', 'converted', 'lost', 'duplicate', 'spam');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "AdminRole" AS ENUM ('super_admin', 'property_manager', 'reservations_agent', 'content_editor');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "AuditActorType" AS ENUM ('system', 'admin', 'public_guest', 'webhook');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "EmailStatus" AS ENUM ('queued', 'sent', 'failed', 'bounced', 'suppressed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "RoutingRuleStatus" AS ENUM ('active', 'inactive');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Tables
CREATE TABLE IF NOT EXISTS "properties" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "sanity_id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "timezone" TEXT NOT NULL,
    "currency" CHAR(3) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "properties_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "properties_sanity_id_key" UNIQUE ("sanity_id"),
    CONSTRAINT "properties_slug_key" UNIQUE ("slug")
);

CREATE TABLE IF NOT EXISTS "inquiry_recipient_groups" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "property_id" UUID,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "inquiry_recipient_groups_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "inquiry_recipient_groups_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "property_operational_configs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "property_id" UUID NOT NULL,
    "inquiry_enabled" BOOLEAN NOT NULL DEFAULT true,
    "default_response_hours" INTEGER NOT NULL DEFAULT 24,
    "escalation_enabled" BOOLEAN NOT NULL DEFAULT false,
    "central_fallback_recipient_group_id" UUID,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "property_operational_configs_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "property_operational_configs_property_id_key" UNIQUE ("property_id"),
    CONSTRAINT "property_operational_configs_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "property_operational_configs_central_fallback_recipient_gro_fkey" FOREIGN KEY ("central_fallback_recipient_group_id") REFERENCES "inquiry_recipient_groups"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "admin_user_profiles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "supabase_user_id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "role" "AdminRole" NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "mfa_required" BOOLEAN NOT NULL DEFAULT true,
    "last_login_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "admin_user_profiles_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "admin_user_profiles_supabase_user_id_key" UNIQUE ("supabase_user_id"),
    CONSTRAINT "admin_user_profiles_email_key" UNIQUE ("email")
);

CREATE TABLE IF NOT EXISTS "property_admin_access" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "admin_user_id" UUID NOT NULL,
    "property_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "property_admin_access_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "property_admin_access_admin_user_id_property_id_key" UNIQUE ("admin_user_id", "property_id"),
    CONSTRAINT "property_admin_access_admin_user_id_fkey" FOREIGN KEY ("admin_user_id") REFERENCES "admin_user_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "property_admin_access_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "reservation_inquiries" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "reference_number" TEXT NOT NULL,
    "property_id" UUID NOT NULL,
    "target_room_sanity_id" TEXT,
    "target_room_name" TEXT,
    "status" "InquiryStatus" NOT NULL DEFAULT 'submitted',
    "channel" TEXT NOT NULL DEFAULT 'web_form',
    "guest_first_name_encrypted" JSONB NOT NULL,
    "guest_last_name_encrypted" JSONB NOT NULL,
    "guest_email_encrypted" JSONB NOT NULL,
    "guest_phone_encrypted" JSONB,
    "guest_email_hmac" TEXT NOT NULL,
    "guest_last_name_hmac" TEXT,
    "guest_country" CHAR(2) NOT NULL,
    "preferred_contact" TEXT NOT NULL,
    "preferred_contact_time_encrypted" JSONB,
    "check_in_date" DATE NOT NULL,
    "check_out_date" DATE NOT NULL,
    "nights" INTEGER NOT NULL,
    "adults" INTEGER NOT NULL,
    "children" INTEGER NOT NULL DEFAULT 0,
    "children_ages" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "special_occasion" TEXT,
    "special_requests_encrypted" JSONB,
    "budget_indicator" TEXT,
    "package_interest" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "utm_source" TEXT,
    "utm_medium" TEXT,
    "utm_campaign" TEXT,
    "referrer" TEXT,
    "user_agent_hash" TEXT,
    "ip_address_hash" TEXT NOT NULL,
    "session_hash" TEXT NOT NULL,
    "gdpr_consent" BOOLEAN NOT NULL,
    "gdpr_consent_at" TIMESTAMPTZ(6) NOT NULL,
    "marketing_opt_in" BOOLEAN NOT NULL DEFAULT false,
    "data_retention_expires_at" TIMESTAMPTZ(6) NOT NULL,
    "assigned_to_admin_user_id" UUID,
    "follow_up_at" TIMESTAMPTZ(6),
    "responded_at" TIMESTAMPTZ(6),
    "submitted_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "reservation_inquiries_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "reservation_inquiries_reference_number_key" UNIQUE ("reference_number"),
    CONSTRAINT "reservation_inquiries_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reservation_inquiries_assigned_to_admin_user_id_fkey" FOREIGN KEY ("assigned_to_admin_user_id") REFERENCES "admin_user_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "inquiry_status_history" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "inquiry_id" UUID NOT NULL,
    "previous_status" "InquiryStatus",
    "next_status" "InquiryStatus" NOT NULL,
    "actor_admin_user_id" UUID,
    "actor_type" "AuditActorType" NOT NULL,
    "reason" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "inquiry_status_history_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "inquiry_status_history_inquiry_id_fkey" FOREIGN KEY ("inquiry_id") REFERENCES "reservation_inquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "inquiry_status_history_actor_admin_user_id_fkey" FOREIGN KEY ("actor_admin_user_id") REFERENCES "admin_user_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "inquiry_internal_notes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "inquiry_id" UUID NOT NULL,
    "author_admin_user_id" UUID NOT NULL,
    "note_encrypted" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "inquiry_internal_notes_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "inquiry_internal_notes_inquiry_id_fkey" FOREIGN KEY ("inquiry_id") REFERENCES "reservation_inquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "inquiry_internal_notes_author_admin_user_id_fkey" FOREIGN KEY ("author_admin_user_id") REFERENCES "admin_user_profiles"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "inquiry_recipients" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "group_id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "display_name" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "receives_escalations" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "inquiry_recipients_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "inquiry_recipients_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "inquiry_recipient_groups"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "inquiry_routing_rules" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "property_id" UUID,
    "name" TEXT NOT NULL,
    "priority" INTEGER NOT NULL,
    "status" "RoutingRuleStatus" NOT NULL DEFAULT 'active',
    "inquiry_type" TEXT,
    "room_category" TEXT,
    "special_occasion" TEXT,
    "budget_indicator" TEXT,
    "guest_country" CHAR(2),
    "recipient_group_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "inquiry_routing_rules_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "inquiry_routing_rules_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "inquiry_routing_rules_recipient_group_id_fkey" FOREIGN KEY ("recipient_group_id") REFERENCES "inquiry_recipient_groups"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "inquiry_routing_evaluations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "inquiry_id" UUID NOT NULL,
    "matched_rule_id" UUID,
    "recipient_group_id" UUID NOT NULL,
    "evaluation_summary" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "inquiry_routing_evaluations_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "inquiry_routing_evaluations_inquiry_id_fkey" FOREIGN KEY ("inquiry_id") REFERENCES "reservation_inquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "inquiry_routing_evaluations_matched_rule_id_fkey" FOREIGN KEY ("matched_rule_id") REFERENCES "inquiry_routing_rules"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "inquiry_routing_evaluations_recipient_group_id_fkey" FOREIGN KEY ("recipient_group_id") REFERENCES "inquiry_recipient_groups"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "email_notifications" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "inquiry_id" UUID,
    "recipient_type" TEXT NOT NULL,
    "recipient_email" TEXT NOT NULL,
    "template_key" TEXT NOT NULL,
    "provider_message_id" TEXT,
    "status" "EmailStatus" NOT NULL DEFAULT 'queued',
    "error_message" TEXT,
    "sent_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "email_notifications_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "email_notifications_inquiry_id_fkey" FOREIGN KEY ("inquiry_id") REFERENCES "reservation_inquiries"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "form_intents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nonce" TEXT NOT NULL,
    "route_context" TEXT NOT NULL,
    "property_slug" TEXT,
    "room_slug" TEXT,
    "issued_at" TIMESTAMPTZ(6) NOT NULL,
    "expires_at" TIMESTAMPTZ(6) NOT NULL,
    "consumed_at" TIMESTAMPTZ(6),
    "session_hash" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "form_intents_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "form_intents_nonce_key" UNIQUE ("nonce")
);

CREATE TABLE IF NOT EXISTS "spam_signals" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "inquiry_id" UUID,
    "form_intent_id" UUID,
    "ip_address_hash" TEXT NOT NULL,
    "session_hash" TEXT,
    "honeypot_triggered" BOOLEAN NOT NULL DEFAULT false,
    "time_on_page_ms" INTEGER,
    "turnstile_success" BOOLEAN,
    "turnstile_action" TEXT,
    "rate_limit_triggered" BOOLEAN NOT NULL DEFAULT false,
    "risk_score" DECIMAL(5,2),
    "classification" TEXT NOT NULL,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "spam_signals_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "spam_signals_inquiry_id_fkey" FOREIGN KEY ("inquiry_id") REFERENCES "reservation_inquiries"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "spam_signals_form_intent_id_fkey" FOREIGN KEY ("form_intent_id") REFERENCES "form_intents"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "audit_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "actor_type" "AuditActorType" NOT NULL,
    "actor_admin_user_id" UUID,
    "action" TEXT NOT NULL,
    "resource_type" TEXT NOT NULL,
    "resource_id" UUID,
    "property_id" UUID,
    "inquiry_id" UUID,
    "ip_address_hash" TEXT,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "audit_logs_actor_admin_user_id_fkey" FOREIGN KEY ("actor_admin_user_id") REFERENCES "admin_user_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "audit_logs_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "audit_logs_inquiry_id_fkey" FOREIGN KEY ("inquiry_id") REFERENCES "reservation_inquiries"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "admin_session_audits" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "admin_user_id" UUID,
    "event_type" TEXT NOT NULL,
    "ip_address_hash" TEXT,
    "user_agent_hash" TEXT,
    "success" BOOLEAN NOT NULL,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "admin_session_audits_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "admin_session_audits_admin_user_id_fkey" FOREIGN KEY ("admin_user_id") REFERENCES "admin_user_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- Indexes
CREATE INDEX IF NOT EXISTS "property_admin_access_property_id_idx" ON "property_admin_access"("property_id");
CREATE INDEX IF NOT EXISTS "reservation_inquiries_property_id_idx" ON "reservation_inquiries"("property_id");
CREATE INDEX IF NOT EXISTS "reservation_inquiries_status_idx" ON "reservation_inquiries"("status");
CREATE INDEX IF NOT EXISTS "reservation_inquiries_submitted_at_idx" ON "reservation_inquiries"("submitted_at");
CREATE INDEX IF NOT EXISTS "reservation_inquiries_guest_email_hmac_idx" ON "reservation_inquiries"("guest_email_hmac");
CREATE INDEX IF NOT EXISTS "reservation_inquiries_property_id_status_submitted_at_idx" ON "reservation_inquiries"("property_id", "status", "submitted_at");
CREATE INDEX IF NOT EXISTS "reservation_inquiries_check_in_date_check_out_date_idx" ON "reservation_inquiries"("check_in_date", "check_out_date");
CREATE INDEX IF NOT EXISTS "inquiry_status_history_inquiry_id_idx" ON "inquiry_status_history"("inquiry_id");
CREATE INDEX IF NOT EXISTS "inquiry_status_history_created_at_idx" ON "inquiry_status_history"("created_at");
CREATE INDEX IF NOT EXISTS "inquiry_internal_notes_inquiry_id_idx" ON "inquiry_internal_notes"("inquiry_id");
CREATE INDEX IF NOT EXISTS "inquiry_internal_notes_author_admin_user_id_idx" ON "inquiry_internal_notes"("author_admin_user_id");
CREATE INDEX IF NOT EXISTS "inquiry_recipient_groups_property_id_idx" ON "inquiry_recipient_groups"("property_id");
CREATE INDEX IF NOT EXISTS "inquiry_recipients_group_id_idx" ON "inquiry_recipients"("group_id");
CREATE INDEX IF NOT EXISTS "inquiry_routing_rules_property_id_idx" ON "inquiry_routing_rules"("property_id");
CREATE INDEX IF NOT EXISTS "inquiry_routing_rules_priority_idx" ON "inquiry_routing_rules"("priority");
CREATE INDEX IF NOT EXISTS "inquiry_routing_rules_status_idx" ON "inquiry_routing_rules"("status");
CREATE INDEX IF NOT EXISTS "inquiry_routing_evaluations_inquiry_id_idx" ON "inquiry_routing_evaluations"("inquiry_id");
CREATE INDEX IF NOT EXISTS "inquiry_routing_evaluations_matched_rule_id_idx" ON "inquiry_routing_evaluations"("matched_rule_id");
CREATE INDEX IF NOT EXISTS "email_notifications_inquiry_id_idx" ON "email_notifications"("inquiry_id");
CREATE INDEX IF NOT EXISTS "email_notifications_status_idx" ON "email_notifications"("status");
CREATE INDEX IF NOT EXISTS "email_notifications_created_at_idx" ON "email_notifications"("created_at");
CREATE INDEX IF NOT EXISTS "form_intents_nonce_idx" ON "form_intents"("nonce");
CREATE INDEX IF NOT EXISTS "form_intents_expires_at_idx" ON "form_intents"("expires_at");
CREATE INDEX IF NOT EXISTS "form_intents_session_hash_idx" ON "form_intents"("session_hash");
CREATE INDEX IF NOT EXISTS "spam_signals_ip_address_hash_idx" ON "spam_signals"("ip_address_hash");
CREATE INDEX IF NOT EXISTS "spam_signals_classification_idx" ON "spam_signals"("classification");
CREATE INDEX IF NOT EXISTS "spam_signals_created_at_idx" ON "spam_signals"("created_at");
CREATE INDEX IF NOT EXISTS "audit_logs_actor_admin_user_id_idx" ON "audit_logs"("actor_admin_user_id");
CREATE INDEX IF NOT EXISTS "audit_logs_action_idx" ON "audit_logs"("action");
CREATE INDEX IF NOT EXISTS "audit_logs_resource_type_idx" ON "audit_logs"("resource_type");
CREATE INDEX IF NOT EXISTS "audit_logs_property_id_idx" ON "audit_logs"("property_id");
CREATE INDEX IF NOT EXISTS "audit_logs_inquiry_id_idx" ON "audit_logs"("inquiry_id");
CREATE INDEX IF NOT EXISTS "audit_logs_created_at_idx" ON "audit_logs"("created_at");
CREATE INDEX IF NOT EXISTS "admin_session_audits_admin_user_id_idx" ON "admin_session_audits"("admin_user_id");
CREATE INDEX IF NOT EXISTS "admin_session_audits_event_type_idx" ON "admin_session_audits"("event_type");
CREATE INDEX IF NOT EXISTS "admin_session_audits_created_at_idx" ON "admin_session_audits"("created_at");
