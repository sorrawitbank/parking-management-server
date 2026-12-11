CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS
$$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$
LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION touch_parking_assignment_updated_at()
RETURNS TRIGGER AS
$$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE parking_assignments
        SET updated_at = CURRENT_TIMESTAMP
        WHERE assignment_id = NEW.assignment_id;
        RETURN NEW;

    ELSIF TG_OP = 'UPDATE' THEN
        UPDATE parking_assignments
        SET updated_at = CURRENT_TIMESTAMP
        WHERE assignment_id IN (OLD.assignment_id, NEW.assignment_id);
        RETURN NEW;

    ELSE
        UPDATE parking_assignments
        SET updated_at = CURRENT_TIMESTAMP
        WHERE assignment_id = OLD.assignment_id;
        RETURN OLD;
    END IF;
END;
$$
LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION ensure_user_is_admin()
RETURNS TRIGGER AS
$$
DECLARE
    checked_user_id UUID;
BEGIN
    IF TG_ARGV[0] = 'reviewed_by' THEN
        checked_user_id := NEW.reviewed_by;
    ELSIF TG_ARGV[0] = 'revised_by' THEN
        checked_user_id := NEW.revised_by;
    ELSE
        RAISE EXCEPTION 'ensure_user_is_admin() expects reviewed_by or revised_by';
    END IF;

    IF checked_user_id IS NOT NULL AND NOT EXISTS (
        SELECT 1
        FROM users
        WHERE users.user_id = checked_user_id
          AND users.role = 'ADMIN'
    ) THEN
        RAISE EXCEPTION '% must be a user with role ADMIN', TG_ARGV[0];
    END IF;

    RETURN NEW;
END;
$$
LANGUAGE plpgsql;