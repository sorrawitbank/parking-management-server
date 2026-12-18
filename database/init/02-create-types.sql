CREATE TYPE user_role AS ENUM ('STAFF', 'ADMIN');

CREATE TYPE assignment_action AS ENUM ('RENT', 'PAY', 'MOVE', 'SWAP', 'EDIT', 'CANCEL');

CREATE TYPE payment_method AS ENUM ('CASH', 'TRANSFER');