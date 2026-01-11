-- 1. USERS TABLE (MUST HAVE for auth)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('CUSTOMER','ADMIN') DEFAULT 'CUSTOMER',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. MOVIES TABLE (your existing, keep it)
CREATE TABLE IF NOT EXISTS movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    duration INT,  -- in minutes
    language VARCHAR(50),
    genre VARCHAR(100),
    poster_url VARCHAR(500)
);

-- 3. SHOWS TABLE (Connects movies to showtimes)
CREATE TABLE IF NOT EXISTS shows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    show_time DATETIME NOT NULL,
    theatre_name VARCHAR(100),
    screen_number INT,
    total_seats INT DEFAULT 80,
    FOREIGN KEY (movie_id) REFERENCES movies(id)
);

-- 4. SEATS TABLE (Modified)
CREATE TABLE IF NOT EXISTS seats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    show_id INT NOT NULL,  -- Changed from movie_id to show_id
    seat_number VARCHAR(10) NOT NULL,
    status ENUM('AVAILABLE','HELD','BOOKED') DEFAULT 'AVAILABLE',
    held_by_user_id INT NULL,  -- Who is holding this seat
    hold_expires_at DATETIME NULL,
    booked_by_user_id INT NULL,  -- Who booked this seat
    booked_at DATETIME NULL,
    FOREIGN KEY (show_id) REFERENCES shows(id),
    FOREIGN KEY (held_by_user_id) REFERENCES users(id),
    FOREIGN KEY (booked_by_user_id) REFERENCES users(id),
    UNIQUE KEY unique_show_seat (show_id, seat_number)
);

-- 5. BOOKINGS TABLE (Modified)
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_reference VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NOT NULL,
    show_id INT NOT NULL,
    total_amount DECIMAL(10,2),
    status ENUM('HELD','CONFIRMED','CANCELLED') DEFAULT 'HELD',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (show_id) REFERENCES shows(id)
);

-- 6. BOOKING_SEATS TABLE (Many-to-many relationship)
CREATE TABLE IF NOT EXISTS booking_seats (
    booking_id INT NOT NULL,
    seat_id INT NOT NULL,
    PRIMARY KEY (booking_id, seat_id),
    FOREIGN KEY (booking_id) REFERENCES bookings(id),
    FOREIGN KEY (seat_id) REFERENCES seats(id)
);