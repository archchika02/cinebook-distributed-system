export async function holdSeat(seatId, userId, conn) {
  const [rows] = await conn.execute(
    "SELECT status FROM seats WHERE id = ? FOR UPDATE",
    [seatId]
  );

  if (rows.length === 0 || rows[0].status !== "AVAILABLE") {
    throw new Error("Seat not available");
  }

  await conn.execute(
    `UPDATE seats 
     SET status='HELD', hold_expires_at=DATE_ADD(NOW(), INTERVAL 5 MINUTE)
     WHERE id=?`,
    [seatId]
  );

  await conn.execute(
    "INSERT INTO bookings (seat_id, user_id, status) VALUES (?, ?, 'HELD')",
    [seatId, userId]
  );
}
