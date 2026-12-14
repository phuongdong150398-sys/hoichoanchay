# Database Schema & ERD — VEGAN FOOD FAIR 2027

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
  profiles ||--o{ user_roles : has
  profiles ||--o{ checkin_logs : performs
  profiles ||--o{ audit_logs : triggers
  profiles ||--o{ payment_transactions : verifies

  buffet_ticket_types ||--o{ buffet_order_items : included_in
  buffet_orders ||--|{ buffet_order_items : contains
  buffet_orders ||--o{ buffet_tickets : generates
  buffet_orders ||--o{ payment_transactions : paid_via

  buffet_tickets ||--o{ checkin_logs : recorded_in

  exhibitors ||--o| exhibitors_directory : publishes_to
  activities ||--o{ event_schedule : scheduled_in
  media_assets ||--o{ gallery : displayed_in

  profiles {
    uuid id PK
    text full_name
    text phone
    text email
    boolean is_active
    timestamptz created_at
    timestamptz updated_at
  }

  user_roles {
    uuid id PK
    uuid user_id FK
    text role "admin|content_editor|registration_manager|payment_manager|checkin_staff"
    timestamptz created_at
  }

  event_settings {
    uuid id PK
    text event_name
    text theme
    text slogan
    timestamptz start_at
    timestamptz end_at
    text venue_name
    text venue_address
    boolean is_venue_confirmed
    boolean exhibitor_reg_open
    boolean buffet_reg_open
    boolean runner_reg_open
    boolean show_buffet_prices
    jsonb contact_info
    jsonb payment_config
    timestamptz updated_at
  }

  activities {
    uuid id PK
    text slug UK
    text title
    text subtitle
    text summary
    text content
    text time_label
    text location_label
    boolean is_tentative
    text tentative_note
    integer sort_order
    uuid cover_media_id FK
    boolean is_published
    timestamptz created_at
    timestamptz updated_at
  }

  event_schedule {
    uuid id PK
    date event_date
    text day_theme
    text start_time
    text end_time
    text title
    text description
    text location
    uuid activity_id FK
    boolean is_tentative
    integer sort_order
    timestamptz created_at
    timestamptz updated_at
  }

  exhibitors {
    uuid id PK
    text business_name
    text representative_name
    text phone
    text email
    text product_category
    integer booth_count
    text support_requirements
    text notes
    boolean privacy_consent
    text status "submitted|under_review|need_info|approved|rejected"
    text admin_notes
    timestamptz created_at
    timestamptz updated_at
  }

  exhibitors_directory {
    uuid id PK
    uuid exhibitor_id FK
    text display_name
    text category
    text booth_number
    text description
    uuid logo_media_id FK
    boolean is_published
    integer sort_order
    timestamptz created_at
    timestamptz updated_at
  }

  buffet_ticket_types {
    uuid id PK
    text code UK
    text name
    text description
    integer price_vnd
    integer max_quantity
    boolean is_active
    boolean is_price_confirmed
    timestamptz created_at
    timestamptz updated_at
  }

  buffet_orders {
    uuid id PK
    text order_code UK
    text customer_name
    text customer_phone
    text customer_email
    integer total_amount_vnd
    text status "pending_payment|paid|cancelled|refunded"
    text payment_method "manual_bank|gateway"
    text notes
    boolean privacy_consent
    timestamptz created_at
    timestamptz updated_at
  }

  buffet_order_items {
    uuid id PK
    uuid order_id FK
    uuid ticket_type_id FK
    integer quantity
    integer unit_price_vnd
    integer subtotal_vnd
  }

  buffet_tickets {
    uuid id PK
    uuid order_id FK
    uuid ticket_type_id FK
    text ticket_code UK
    text qr_token UK
    text holder_name
    text status "pending_payment|paid|issued|checked_in|cancelled|refunded"
    timestamptz issued_at
    timestamptz checked_in_at
    timestamptz created_at
    timestamptz updated_at
  }

  payment_transactions {
    uuid id PK
    uuid order_id FK
    text provider
    text provider_tx_id UK
    integer amount_vnd
    text status "pending|verified|failed|refunded"
    uuid verified_by FK
    timestamptz verified_at
    jsonb raw_payload
    timestamptz created_at
  }

  runners {
    uuid id PK
    text full_name
    integer birth_year
    text phone
    text organization
    text distance
    text shirt_size
    text emergency_contact_name
    text emergency_contact_phone
    boolean accepted_rules
    boolean guardian_consent
    boolean privacy_consent
    text status "registered|confirmed|cancelled"
    timestamptz created_at
    timestamptz updated_at
  }

  partners {
    uuid id PK
    text name
    text tier "organizer|co_organizer|sponsor|media_partner"
    text website_url
    uuid logo_media_id FK
    boolean is_confirmed
    boolean is_published
    integer sort_order
    timestamptz created_at
    timestamptz updated_at
  }

  news {
    uuid id PK
    text slug UK
    text title
    text excerpt
    text content
    uuid cover_media_id FK
    boolean is_published
    timestamptz published_at
    timestamptz created_at
    timestamptz updated_at
  }

  gallery {
    uuid id PK
    uuid media_id FK
    text title
    text caption
    text category
    boolean is_real_event_photo
    boolean is_published
    integer sort_order
    timestamptz created_at
  }

  media_assets {
    uuid id PK
    text storage_path UK
    text public_url
    text alt_text
    text mime_type
    integer size_bytes
    integer width
    integer height
    uuid uploaded_by FK
    timestamptz created_at
  }

  checkin_logs {
    uuid id PK
    uuid ticket_id FK
    uuid staff_id FK
    text result "success|duplicate|invalid_status|not_found"
    text notes
    timestamptz scanned_at
  }

  audit_logs {
    uuid id PK
    uuid actor_id FK
    text action
    text entity_type
    uuid entity_id
    jsonb old_data
    jsonb new_data
    timestamptz created_at
  }
```

## 2. Database Design Standards
- **Primary Keys**: All tables use `uuid DEFAULT gen_random_uuid() PRIMARY KEY`.
- **Monetary Values**: Stored strictly as `integer` in VND (e.g., `price_vnd`, `total_amount_vnd`, `amount_vnd`) with `CHECK (>= 0)`.
- **Timestamps**: `timestamptz DEFAULT now() NOT NULL` for `created_at` and `updated_at`.
- **Unique Constraints**: `order_code`, `ticket_code`, `qr_token`, `provider_tx_id`, `slug` (activities, news).
- **Indexes**: Indexed on `exhibitors(status)`, `buffet_orders(order_code, status)`, `buffet_tickets(ticket_code, qr_token, status)`, `runners(distance, phone)`, `event_schedule(event_date)`, and `audit_logs(entity_type, entity_id)`.
- **RLS**: Enabled on all 19 tables. Public `anon` can only `SELECT` published content (`activities`, `event_schedule`, `exhibitors_directory`, `partners` where `is_confirmed AND is_published`, `news`, `gallery`, `event_settings` non-sensitive fields) and `INSERT` into registration tables via validated server routes.
