SET @appointment_has_idempotency = (
  SELECT COUNT(*)
  FROM information_schema.columns
  WHERE table_schema = DATABASE()
    AND table_name = 'appointment_requests'
    AND column_name = 'idempotency_key'
);
SET @appointment_add_idempotency_sql = IF(
  @appointment_has_idempotency = 0,
  'ALTER TABLE appointment_requests ADD COLUMN idempotency_key CHAR(64) NULL AFTER id',
  'SELECT 1'
);
PREPARE appointment_add_idempotency FROM @appointment_add_idempotency_sql;
EXECUTE appointment_add_idempotency;
DEALLOCATE PREPARE appointment_add_idempotency;

SET @appointment_has_idempotency_index = (
  SELECT COUNT(*)
  FROM information_schema.statistics
  WHERE table_schema = DATABASE()
    AND table_name = 'appointment_requests'
    AND index_name = 'uq_appointment_idempotency_key'
);
SET @appointment_add_idempotency_index_sql = IF(
  @appointment_has_idempotency_index = 0,
  'CREATE UNIQUE INDEX uq_appointment_idempotency_key ON appointment_requests (idempotency_key)',
  'SELECT 1'
);
PREPARE appointment_add_idempotency_index FROM @appointment_add_idempotency_index_sql;
EXECUTE appointment_add_idempotency_index;
DEALLOCATE PREPARE appointment_add_idempotency_index;
