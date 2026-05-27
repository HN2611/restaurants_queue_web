CREATE TABLE queues (
    id SERIAL PRIMARY KEY,

    queue_code VARCHAR(10) NOT NULL,

    people_count INTEGER NOT NULL,

    wait_time VARCHAR(20) DEFAULT '15 Mins',

    status VARCHAR(50) DEFAULT 'Waiting For Available Table',

    canceled BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE staffs (
    id SERIAL PRIMARY KEY,

    username VARCHAR(100) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    full_name VARCHAR(100) NOT NULL,

    position VARCHAR(100) NOT NULL
);
CREATE TABLE tables_management (

    id SERIAL PRIMARY KEY,

    table_code VARCHAR(10) NOT NULL,

    capacity INTEGER NOT NULL,

    status VARCHAR(20) DEFAULT 'Available'
);

/*Update Table Queues*/
ALTER TABLE queues
ADD COLUMN customer_status VARCHAR(50) DEFAULT 'Waiting';

ALTER TABLE queues
ADD COLUMN notification_status VARCHAR(20) DEFAULT 'Sent';

ALTER TABLE queues
ADD COLUMN notes TEXT;

ALTER TABLE queues
ADD COLUMN check_in_time TIMESTAMP;

ALTER TABLE queues
ADD COLUMN check_out_time TIMESTAMP;

ALTER TABLE queues
ADD COLUMN queue_result VARCHAR(20) DEFAULT 'Complete';

INSERT INTO tables_management
(table_code, capacity, status)

VALUES

('T01', 2, 'Occupied'),
('T02', 4, 'Available'),
('T03', 6, 'Occupied'),
('T04', 4, 'Available'),
('T05', 2, 'Available');