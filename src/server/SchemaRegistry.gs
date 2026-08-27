/**
 * Central schema registry.
 * Each key is the exact sheet name.
 * Each value is { columns: [...] }
 * Columns: { name, type, required, example, immutable, sensitive, searchable, scope, allowedRoles, protection }
 */
var SCHEMAS = {
  // ---------- Platform ----------
  Tenants: {
    columns: [
      { name: 'tenant_id', type: 'string', required: true, example: 'TEN001', immutable: true, sensitive: false, searchable: true, scope: 'platform', allowedRoles: ['PLATFORM_OWNER','PLATFORM_ADMIN'], protection: 'high' },
      { name: 'name', type: 'string', required: true, example: 'Hyderabad Spice', immutable: false, sensitive: false, searchable: true, scope: 'tenant', allowedRoles: ['TENANT_ADMIN'], protection: 'normal' },
      { name: 'contact_email', type: 'string', required: true, example: 'owner@spice.com', immutable: false, sensitive: false, searchable: true, scope: 'tenant', allowedRoles: ['TENANT_ADMIN'], protection: 'normal' },
      { name: 'contact_phone', type: 'string', required: false, example: '9876543210', immutable: false, sensitive: true, searchable: false, scope: 'tenant', allowedRoles: ['TENANT_ADMIN'], protection: 'sensitive' },
      { name: 'status', type: 'string', required: true, example: 'ACTIVE', immutable: false, sensitive: false, searchable: true, scope: 'platform', allowedRoles: ['PLATFORM_OWNER'], protection: 'high' },
      { name: 'created_at', type: 'date', required: true, example: '2026-01-01T00:00:00.000+05:30', immutable: true, sensitive: false, searchable: false, scope: 'platform', allowedRoles: ['PLATFORM_OWNER'], protection: 'high' },
      { name: 'updated_at', type: 'date', required: true, example: '2026-01-01T00:00:00.000+05:30', immutable: false, sensitive: false, searchable: false, scope: 'platform', allowedRoles: ['PLATFORM_OWNER'], protection: 'high' },
      { name: 'created_by', type: 'string', required: true, example: 'admin@platform.com', immutable: true, sensitive: false, searchable: true, scope: 'platform', allowedRoles: ['PLATFORM_OWNER'], protection: 'high' },
      { name: 'updated_by', type: 'string', required: true, example: 'admin@platform.com', immutable: false, sensitive: false, searchable: true, scope: 'platform', allowedRoles: ['PLATFORM_OWNER'], protection: 'high' }
    ]
  },
  Outlets: {
    columns: [
      { name: 'outlet_id', type: 'string', required: true, example: 'OUT001', immutable: true, sensitive: false, searchable: true },
      { name: 'tenant_id', type: 'string', required: true, example: 'TEN001', immutable: true, sensitive: false, searchable: true },
      { name: 'name', type: 'string', required: true, example: 'Banjara Hills Branch', immutable: false, sensitive: false, searchable: true },
      { name: 'address', type: 'string', required: true, example: '12-2-826/B, Banjara Hills', immutable: false, sensitive: false, searchable: false },
      { name: 'contact_phone', type: 'string', required: true, example: '9123456780', immutable: false, sensitive: true, searchable: false },
      { name: 'status', type: 'string', required: true, example: 'ACTIVE', immutable: false, sensitive: false, searchable: true },
      { name: 'created_at', type: 'date', required: true, example: '', immutable: true },
      { name: 'updated_at', type: 'date', required: true, example: '', immutable: false },
      { name: 'created_by', type: 'string', required: true, example: '', immutable: true },
      { name: 'updated_by', type: 'string', required: true, example: '', immutable: false }
    ]
  },
  Users: {
    columns: [
      { name: 'user_id', type: 'string', required: true, example: 'USER001', immutable: true },
      { name: 'email', type: 'string', required: true, example: 'user@example.com', immutable: false },
      { name: 'display_name', type: 'string', required: true, example: 'Ravi Kumar', immutable: false },
      { name: 'phone', type: 'string', required: false, example: '9999999999', immutable: false, sensitive: true },
      { name: 'status', type: 'string', required: true, example: 'ACTIVE', immutable: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'created_by', type: 'string', required: true },
      { name: 'updated_by', type: 'string', required: true }
    ]
  },
  UserOutletAssignments: {
    columns: [
      { name: 'assignment_id', type: 'string', required: true, example: 'ASG001', immutable: true },
      { name: 'user_id', type: 'string', required: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'role', type: 'string', required: true, example: 'OUTLET_MANAGER' },
      { name: 'status', type: 'string', required: true, example: 'ACTIVE' },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'created_by', type: 'string', required: true },
      { name: 'updated_by', type: 'string', required: true }
    ]
  },
  Roles: {
    columns: [
      { name: 'role_id', type: 'string', required: true, example: 'ROLE001', immutable: true },
      { name: 'role_name', type: 'string', required: true, example: 'PLATFORM_OWNER', immutable: true },
      { name: 'permissions', type: 'string', required: true, example: '["*"]', immutable: false },
      { name: 'description', type: 'string', required: false }
    ]
  },
  Permissions: {
    columns: [
      { name: 'permission_code', type: 'string', required: true, example: 'CREATE_ORDER', immutable: true },
      { name: 'description', type: 'string', required: false }
    ]
  },
  AuditLog: {
    columns: [
      { name: 'audit_id', type: 'string', required: true, immutable: true },
      { name: 'timestamp', type: 'date', required: true },
      { name: 'actor', type: 'string', required: true },
      { name: 'action', type: 'string', required: true },
      { name: 'tenant_id', type: 'string', required: false },
      { name: 'outlet_id', type: 'string', required: false },
      { name: 'entity_type', type: 'string', required: true },
      { name: 'entity_id', type: 'string', required: false },
      { name: 'details', type: 'string', required: false, sensitive: true },
      { name: 'request_id', type: 'string', required: false }
    ]
  },

  // ---------- Restaurant ----------
  MenuCategories: {
    columns: [
      { name: 'category_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true, immutable: true },
      { name: 'outlet_id', type: 'string', required: true, immutable: true },
      { name: 'name', type: 'string', required: true },
      { name: 'display_order', type: 'integer', required: false },
      { name: 'status', type: 'string', required: true },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'created_by', type: 'string', required: true },
      { name: 'updated_by', type: 'string', required: true }
    ]
  },
  MenuItems: {
    columns: [
      { name: 'item_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'category_id', type: 'string', required: true },
      { name: 'name', type: 'string', required: true },
      { name: 'description', type: 'string', required: false },
      { name: 'price_paise', type: 'integer', required: true, example: '12550' },
      { name: 'tax_category', type: 'string', required: false },
      { name: 'kitchen_station_id', type: 'string', required: false },
      { name: 'is_available', type: 'boolean', required: true },
      { name: 'display_order', type: 'integer', required: false },
      { name: 'status', type: 'string', required: true },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'created_by', type: 'string', required: true },
      { name: 'updated_by', type: 'string', required: true }
    ]
  },
  Settings: {
    columns: [
      { name: 'setting_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: false },
      { name: 'key', type: 'string', required: true },
      { name: 'value', type: 'string', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'updated_by', type: 'string', required: true }
    ]
  },

  // ---------- Orders ----------
  Orders: {
    columns: [
      { name: 'order_id', type: 'string', required: true, immutable: true },
      { name: 'order_uuid', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'order_channel', type: 'string', required: true, example: 'PHONE' },
      { name: 'order_type', type: 'string', required: true, example: 'DELIVERY' },
      { name: 'customer_name', type: 'string', required: false },
      { name: 'customer_phone', type: 'string', required: false },
      { name: 'delivery_address', type: 'string', required: false },
      { name: 'landmark', type: 'string', required: false },
      { name: 'latitude', type: 'number', required: false },
      { name: 'longitude', type: 'number', required: false },
      { name: 'payment_method', type: 'string', required: false },
      { name: 'payment_status', type: 'string', required: true, example: 'PENDING' },
      { name: 'amount_collected_paise', type: 'integer', required: false },
      { name: 'subtotal_paise', type: 'integer', required: true },
      { name: 'discount_paise', type: 'integer', required: true },
      { name: 'tax_paise', type: 'integer', required: true },
      { name: 'packaging_fee_paise', type: 'integer', required: true },
      { name: 'delivery_fee_paise', type: 'integer', required: true },
      { name: 'grand_total_paise', type: 'integer', required: true },
      { name: 'order_status', type: 'string', required: true, example: 'RECEIVED' },
      { name: 'delivery_status', type: 'string', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'created_by', type: 'string', required: true },
      { name: 'updated_by', type: 'string', required: true }
    ]
  },
  OrderItems: {
    columns: [
      { name: 'order_item_id', type: 'string', required: true, immutable: true },
      { name: 'order_id', type: 'string', required: true },
      { name: 'item_id', type: 'string', required: true },
      { name: 'item_name_snapshot', type: 'string', required: true },
      { name: 'quantity', type: 'integer', required: true },
      { name: 'unit_price_paise', type: 'integer', required: true },
      { name: 'total_price_paise', type: 'integer', required: true },
      { name: 'modifiers_json', type: 'string', required: false },
      { name: 'notes', type: 'string', required: false },
      { name: 'kitchen_station_id', type: 'string', required: false },
      { name: 'status', type: 'string', required: true, example: 'PENDING' }
    ]
  },
  OrderStatusHistory: {
    columns: [
      { name: 'history_id', type: 'string', required: true, immutable: true },
      { name: 'order_id', type: 'string', required: true },
      { name: 'previous_status', type: 'string', required: true },
      { name: 'new_status', type: 'string', required: true },
      { name: 'actor', type: 'string', required: true },
      { name: 'timestamp', type: 'date', required: true },
      { name: 'reason', type: 'string', required: false },
      { name: 'source', type: 'string', required: false }
    ]
  },
  OrderChannels: {
    columns: [
      { name: 'channel_code', type: 'string', required: true, example: 'PHONE' },
      { name: 'description', type: 'string', required: false }
    ]
  },
  OrderTypes: {
    columns: [
      { name: 'type_code', type: 'string', required: true, example: 'DELIVERY' },
      { name: 'description', type: 'string', required: false }
    ]
  },

  // ---------- Kitchen ----------
  KOTs: {
    columns: [
      { name: 'kot_id', type: 'string', required: true, immutable: true },
      { name: 'kot_number', type: 'string', required: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'order_id', type: 'string', required: true },
      { name: 'station_id', type: 'string', required: true },
      { name: 'kot_type', type: 'string', required: true },
      { name: 'status', type: 'string', required: true },
      { name: 'priority', type: 'integer', required: false },
      { name: 'is_reprint', type: 'boolean', required: true },
      { name: 'original_kot_id', type: 'string', required: false },
      { name: 'print_job_id', type: 'string', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'printed_at', type: 'date', required: false },
      { name: 'acknowledged_at', type: 'date', required: false },
      { name: 'completed_at', type: 'date', required: false },
      { name: 'cancelled_at', type: 'date', required: false },
      { name: 'created_by', type: 'string', required: true }
    ]
  },
  KOTItems: {
    columns: [
      { name: 'kot_item_id', type: 'string', required: true, immutable: true },
      { name: 'kot_id', type: 'string', required: true },
      { name: 'order_item_id', type: 'string', required: true },
      { name: 'item_name_snapshot', type: 'string', required: true },
      { name: 'quantity', type: 'integer', required: true },
      { name: 'modifiers_snapshot', type: 'string', required: false },
      { name: 'notes', type: 'string', required: false },
      { name: 'status', type: 'string', required: true },
      { name: 'completed_at', type: 'date', required: false }
    ]
  },
  KitchenStations: {
    columns: [
      { name: 'station_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'station_name', type: 'string', required: true },
      { name: 'station_type', type: 'string', required: true },
      { name: 'active', type: 'boolean', required: true },
      { name: 'priority', type: 'integer', required: false },
      { name: 'printer_id', type: 'string', required: false },
      { name: 'kds_device_id', type: 'string', required: false },
      { name: 'display_order', type: 'integer', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true }
    ]
  },
  KitchenDisplayEvents: {
    columns: [
      { name: 'event_id', type: 'string', required: true, immutable: true },
      { name: 'kot_id', type: 'string', required: true },
      { name: 'station_id', type: 'string', required: true },
      { name: 'event_type', type: 'string', required: true },
      { name: 'actor', type: 'string', required: true },
      { name: 'timestamp', type: 'date', required: true },
      { name: 'details', type: 'string', required: false }
    ]
  },
  KitchenStatusHistory: {
    columns: [
      { name: 'history_id', type: 'string', required: true, immutable: true },
      { name: 'kot_id', type: 'string', required: true },
      { name: 'previous_status', type: 'string', required: true },
      { name: 'new_status', type: 'string', required: true },
      { name: 'actor', type: 'string', required: true },
      { name: 'timestamp', type: 'date', required: true }
    ]
  },

  // ---------- Billing ----------
  Bills: {
    columns: [
      { name: 'bill_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'order_id', type: 'string', required: true },
      { name: 'bill_number', type: 'string', required: true },
      { name: 'status', type: 'string', required: true },
      { name: 'subtotal_paise', type: 'integer', required: true },
      { name: 'discount_paise', type: 'integer', required: true },
      { name: 'tax_paise', type: 'integer', required: true },
      { name: 'packaging_fee_paise', type: 'integer', required: true },
      { name: 'delivery_fee_paise', type: 'integer', required: true },
      { name: 'grand_total_paise', type: 'integer', required: true },
      { name: 'amount_paid_paise', type: 'integer', required: true },
      { name: 'amount_due_paise', type: 'integer', required: true },
      { name: 'payment_status', type: 'string', required: true },
      { name: 'billing_provider', type: 'string', required: false },
      { name: 'external_bill_id', type: 'string', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'paid_at', type: 'date', required: false },
      { name: 'voided_at', type: 'date', required: false },
      { name: 'created_by', type: 'string', required: true },
      { name: 'approved_by', type: 'string', required: false }
    ]
  },
  BillItems: {
    columns: [
      { name: 'bill_item_id', type: 'string', required: true, immutable: true },
      { name: 'bill_id', type: 'string', required: true },
      { name: 'order_item_id', type: 'string', required: true },
      { name: 'item_description', type: 'string', required: true },
      { name: 'quantity', type: 'integer', required: true },
      { name: 'unit_price_paise', type: 'integer', required: true },
      { name: 'total_price_paise', type: 'integer', required: true }
    ]
  },
  Payments: {
    columns: [
      { name: 'payment_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'order_id', type: 'string', required: true },
      { name: 'bill_id', type: 'string', required: true },
      { name: 'payment_method', type: 'string', required: true },
      { name: 'amount_paise', type: 'integer', required: true },
      { name: 'currency', type: 'string', required: true, example: 'INR' },
      { name: 'provider', type: 'string', required: false },
      { name: 'provider_payment_id', type: 'string', required: false },
      { name: 'payment_status', type: 'string', required: true },
      { name: 'payment_reference', type: 'string', required: false },
      { name: 'initiated_at', type: 'date', required: true },
      { name: 'confirmed_at', type: 'date', required: false },
      { name: 'failed_at', type: 'date', required: false },
      { name: 'created_by', type: 'string', required: true }
    ]
  },
  CashSessions: {
    columns: [
      { name: 'session_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'opened_by', type: 'string', required: true },
      { name: 'opened_at', type: 'date', required: true },
      { name: 'closed_by', type: 'string', required: false },
      { name: 'closed_at', type: 'date', required: false },
      { name: 'opening_balance_paise', type: 'integer', required: false },
      { name: 'closing_balance_paise', type: 'integer', required: false },
      { name: 'status', type: 'string', required: true }
    ]
  },
  CashMovements: {
    columns: [
      { name: 'movement_id', type: 'string', required: true, immutable: true },
      { name: 'session_id', type: 'string', required: true },
      { name: 'type', type: 'string', required: true, example: 'CASH_IN' },
      { name: 'amount_paise', type: 'integer', required: true },
      { name: 'reason', type: 'string', required: false },
      { name: 'reference_id', type: 'string', required: false },
      { name: 'created_by', type: 'string', required: true },
      { name: 'created_at', type: 'date', required: true }
    ]
  },
  BillingEvents: {
    columns: [
      { name: 'event_id', type: 'string', required: true, immutable: true },
      { name: 'bill_id', type: 'string', required: true },
      { name: 'event_type', type: 'string', required: true },
      { name: 'actor', type: 'string', required: true },
      { name: 'timestamp', type: 'date', required: true },
      { name: 'details', type: 'string', required: false }
    ]
  },

  // ---------- Delivery ----------
  DeliveryRequests: {
    columns: [
      { name: 'delivery_request_id', type: 'string', required: true, immutable: true },
      { name: 'order_id', type: 'string', required: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'provider', type: 'string', required: true },
      { name: 'provider_delivery_id', type: 'string', required: false },
      { name: 'status', type: 'string', required: true },
      { name: 'pickup_address', type: 'string', required: false },
      { name: 'drop_address', type: 'string', required: false },
      { name: 'partner_name', type: 'string', required: false },
      { name: 'partner_phone', type: 'string', required: false },
      { name: 'tracking_url', type: 'string', required: false },
      { name: 'estimated_pickup_at', type: 'date', required: false },
      { name: 'estimated_delivery_at', type: 'date', required: false },
      { name: 'actual_pickup_at', type: 'date', required: false },
      { name: 'actual_delivery_at', type: 'date', required: false },
      { name: 'fee_paise', type: 'integer', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true },
      { name: 'idempotency_key', type: 'string', required: true }
    ]
  },
  DeliveryEvents: {
    columns: [
      { name: 'event_id', type: 'string', required: true, immutable: true },
      { name: 'delivery_request_id', type: 'string', required: true },
      { name: 'event_type', type: 'string', required: true },
      { name: 'provider_status', type: 'string', required: false },
      { name: 'normalized_status', type: 'string', required: false },
      { name: 'timestamp', type: 'date', required: true },
      { name: 'payload_json', type: 'string', required: false, sensitive: true }
    ]
  },

  // ---------- Infrastructure ----------
  IdempotencyKeys: {
    columns: [
      { name: 'key', type: 'string', required: true, immutable: true },
      { name: 'entity_type', type: 'string', required: true },
      { name: 'entity_id', type: 'string', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'expires_at', type: 'date', required: false }
    ]
  },
  ApiLogs: {
    columns: [
      { name: 'request_id', type: 'string', required: true },
      { name: 'level', type: 'string', required: true },
      { name: 'message', type: 'string', required: true },
      { name: 'actor', type: 'string', required: false },
      { name: 'tenant_id', type: 'string', required: false },
      { name: 'outlet_id', type: 'string', required: false },
      { name: 'timestamp', type: 'date', required: true },
      { name: 'duration_ms', type: 'integer', required: false },
      { name: 'error_code', type: 'string', required: false },
      { name: 'safe_data', type: 'string', required: false }
    ]
  },
  OutboxEvents: {
    columns: [
      { name: 'event_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: false },
      { name: 'outlet_id', type: 'string', required: false },
      { name: 'aggregate_type', type: 'string', required: true },
      { name: 'aggregate_id', type: 'string', required: true },
      { name: 'event_type', type: 'string', required: true },
      { name: 'payload_json', type: 'string', required: true },
      { name: 'status', type: 'string', required: true },
      { name: 'attempts', type: 'integer', required: true },
      { name: 'next_attempt_at', type: 'date', required: false },
      { name: 'last_error', type: 'string', required: false },
      { name: 'created_at', type: 'date', required: true },
      { name: 'processed_at', type: 'date', required: false }
    ]
  },
  PrintJobs: {
    columns: [
      { name: 'print_job_id', type: 'string', required: true, immutable: true },
      { name: 'document_type', type: 'string', required: true },
      { name: 'reference_id', type: 'string', required: true },
      { name: 'printer_id', type: 'string', required: false },
      { name: 'status', type: 'string', required: true },
      { name: 'attempts', type: 'integer', required: true },
      { name: 'created_at', type: 'date', required: true },
      { name: 'completed_at', type: 'date', required: false },
      { name: 'error_details', type: 'string', required: false }
    ]
  },
  Printers: {
    columns: [
      { name: 'printer_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'name', type: 'string', required: true },
      { name: 'type', type: 'string', required: true, example: 'THERMAL_58MM' },
      { name: 'connection_type', type: 'string', required: true },
      { name: 'config_json', type: 'string', required: false, sensitive: true },
      { name: 'active', type: 'boolean', required: true },
      { name: 'created_at', type: 'date', required: true },
      { name: 'updated_at', type: 'date', required: true }
    ]
  },
  DeviceRegistrations: {
    columns: [
      { name: 'device_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: true },
      { name: 'device_type', type: 'string', required: true },
      { name: 'registration_token', type: 'string', required: false, sensitive: true },
      { name: 'status', type: 'string', required: true }
    ]
  },
  Notifications: {
    columns: [
      { name: 'notification_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'outlet_id', type: 'string', required: false },
      { name: 'recipient', type: 'string', required: true },
      { name: 'channel', type: 'string', required: true },
      { name: 'message', type: 'string', required: true },
      { name: 'status', type: 'string', required: true },
      { name: 'created_at', type: 'date', required: true },
      { name: 'sent_at', type: 'date', required: false }
    ]
  },

  // ---------- Future Financial ----------
  PricingPlans: {
    columns: [
      { name: 'plan_id', type: 'string', required: true, immutable: true },
      { name: 'name', type: 'string', required: true },
      { name: 'type', type: 'string', required: true },
      { name: 'details_json', type: 'string', required: true },
      { name: 'status', type: 'string', required: true }
    ]
  },
  TenantContracts: {
    columns: [
      { name: 'contract_id', type: 'string', required: true, immutable: true },
      { name: 'tenant_id', type: 'string', required: true },
      { name: 'plan_id', type: 'string', required: true },
      { name: 'start_date', type: 'date', required: true },
      { name: 'end_date', type: 'date', required: false },
      { name: 'terms_json', type: 'string', required: true },
      { name: 'status', type: 'string', required: true }
    ]
  },
  CommissionRules: {
    columns: [
      { name: 'rule_id', type: 'string', required: true, immutable: true },
      { name: 'contract_id', type: 'string', required: true },
      { name: 'basis', type: 'string', required: true },
      { name: 'percentage', type: 'number', required: false },
      { name: 'fixed_amount_paise', type: 'integer', required: false },
      { name: 'min_fee_paise', type: 'integer', required: false },
      { name: 'max_fee_paise', type: 'integer', required: false },
      { name: 'effective_from', type: 'date', required: true },
      { name: 'effective_to', type: 'date', required: false }
    ]
  },
  // ... (more financial sheets can be defined similarly in full implementation)
  // For brevity, I'll include a placeholder for the remaining financial sheets.
  // In the actual source file, we will define all, but not all need to be created in Phase 0.
  // The setup function will create only those sheets required for foundational data (marked with 'create: true' perhaps).
};

/**
 * List of sheet names that should be created in Phase 0 (foundational only).
 */
var PHASE0_SHEET_NAMES = [
  'Tenants',
  'Outlets',
  'Users',
  'UserOutletAssignments',
  'Roles',
  'Permissions',
  'AuditLog',
  'ApiLogs',
  'IdempotencyKeys',
  '_SchemaVersion'
];