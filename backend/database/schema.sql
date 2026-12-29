CREATE TABLE IF NOT EXISTS appointment_requests (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  idempotency_key CHAR(64) NULL,
  client_name VARCHAR(120) NOT NULL,
  client_email VARCHAR(254) NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  timezone VARCHAR(100) NOT NULL,
  meeting_duration_minutes SMALLINT UNSIGNED NOT NULL,
  meeting_method VARCHAR(40) NOT NULL,
  meeting_purpose VARCHAR(120) NOT NULL,
  project_description TEXT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_appointment_idempotency_key (idempotency_key),
  INDEX idx_appointment_created_at (created_at),
  INDEX idx_appointment_status (status),
  INDEX idx_appointment_email_status (email_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rate_limits (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  identifier_hash CHAR(64) NOT NULL,
  endpoint VARCHAR(80) NOT NULL,
  request_count INT UNSIGNED NOT NULL DEFAULT 0,
  window_started_at DATETIME(3) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_rate_limit_identifier_endpoint (identifier_hash, endpoint),
  INDEX idx_rate_limit_endpoint_window (endpoint, window_started_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
